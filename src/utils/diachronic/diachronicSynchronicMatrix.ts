/**
 * Pure computation engine for View 3: Diachronic × Synchronic Matrix.
 *
 * Cross-tabulates Generic Diachronic Categories (columns, in natural GDC tree
 * pre-order with optional manual reordering) against the Generic Synchronic
 * hierarchy (rows, foldable/expandable at any level), with explicit summaries
 * of masked descendant subcategories whenever a parent synchronic row is folded.
 */

import { getGdcDescendantIds, getGdcVisualMeta, truncateText } from './gdcTree'
import type {
  FoldedCellInfo,
  FoldedLeafBreakdown,
  GdcNode,
  GenericSynchronicTreeNode,
  MatrixCellData,
  MatrixColumn,
  MatrixHeaderGroup,
  MatrixMatchedItem,
  MatrixSyncRowMeta,
  ParsedInterview,
  ParsedMoment,
  SyncDescendantLeaf,
  VisibleMatrixRow
} from './types'

/** Sentinel column key for moments not assigned to any GDC. */
export const UNCATEGORIZED_COL_KEY = 'UNCATEGORIZED'

/** Empty cell singleton returned when no data exists at (row, col). */
export const EMPTY_MATRIX_CELL: MatrixCellData = {
  count: 0,
  interviews: [],
  sampleVerbatim: '',
  matchedItems: []
}

/**
 * Count direct moments assigned to a specific GDC across active interviews.
 */
function countDirectMomentsForGdc (
  gdcId: string,
  activeInterviews: ParsedInterview[]
): number {
  let count = 0
  for (const pi of activeInterviews) {
    for (const m of pi.allMomentsFlat) {
      if (m.gdc && m.gdc.id === gdcId) {
        count++
      }
    }
  }
  return count
}

/**
 * Build default matrix columns in natural pre-order of the project's GDC tree
 * for a given hierarchy level (1..maxDepth). Internal nodes shallower than the
 * target level that carry direct moments receive a dedicated `(direct)` column.
 */
export function buildDefaultMatrixColumns (
  gdcRoots: GdcNode[],
  gdcMap: Record<string, GdcNode>,
  activeInterviews: ParsedInterview[],
  level: number,
  rootFolderName: string,
  directSuffix: string
): MatrixColumn[] {
  const cols: MatrixColumn[] = []

  function walkTree (node: GdcNode): void {
    if (node.depth === level) {
      const parentObj = node.parentId ? gdcMap[node.parentId] : null
      cols.push({
        colKey: node.id,
        gdcId: node.id,
        label: node.name,
        directOnly: false,
        groupKey: parentObj ? parentObj.id : 'MODEL_ROOT',
        groupLabel: parentObj ? parentObj.name : rootFolderName,
        groupGdcId: parentObj ? parentObj.id : null
      })
      return
    }

    if (node.depth < level) {
      if (node.children.length === 0) {
        const parentObj = node.parentId ? gdcMap[node.parentId] : null
        cols.push({
          colKey: node.id,
          gdcId: node.id,
          label: node.name,
          directOnly: false,
          groupKey: parentObj ? parentObj.id : node.id,
          groupLabel: parentObj ? parentObj.name : node.name,
          groupGdcId: parentObj ? parentObj.id : node.id
        })
      } else {
        const directCount = countDirectMomentsForGdc(node.id, activeInterviews)
        if (directCount > 0) {
          cols.push({
            colKey: `${node.id}__direct`,
            gdcId: node.id,
            label: `${node.name} ${directSuffix}`,
            directOnly: true,
            groupKey: node.id,
            groupLabel: node.name,
            groupGdcId: node.id
          })
        }
        for (const ch of node.children) {
          walkTree(ch)
        }
      }
    }
  }

  for (const root of gdcRoots) {
    walkTree(root)
  }
  return cols
}

/**
 * Apply an optional user-defined column order (`customColKeys`) while keeping
 * any newly appearing columns appended in natural tree order.
 */
export function applyCustomColumnOrder (
  defaults: MatrixColumn[],
  customColKeys: string[]
): MatrixColumn[] {
  if (!customColKeys.length) return defaults
  const byKey: Record<string, MatrixColumn> = {}
  for (const c of defaults) byKey[c.colKey] = c
  const ordered = customColKeys
    .map((k) => byKey[k])
    .filter((c): c is MatrixColumn => Boolean(c))
  for (const c of defaults) {
    if (!ordered.some((o) => o.colKey === c.colKey)) {
      ordered.push(c)
    }
  }
  return ordered
}

/**
 * Group contiguous ordered columns by their parent `groupKey` to render
 * multi-column parent headers cleanly.
 */
export function buildMatrixHeaderGroups (
  orderedCols: MatrixColumn[],
  gdcMap: Record<string, GdcNode>
): MatrixHeaderGroup[] {
  const groups: MatrixHeaderGroup[] = []
  for (const col of orderedCols) {
    const last = groups[groups.length - 1]
    if (last && last.groupKey === col.groupKey) {
      last.colspan++
      last.colKeys.push(col.colKey)
    } else {
      groups.push({
        key: `${col.groupKey}__${groups.length}`,
        groupKey: col.groupKey,
        label: col.groupLabel,
        gdcId: col.groupGdcId,
        meta: col.groupGdcId
          ? getGdcVisualMeta(col.groupGdcId, gdcMap)
          : { bg: '#e9eef5', badgeBg: '#475569', momentBg: '#ffffff', text: '#1e293b', border: '#94a3b8' },
        colspan: 1,
        colKeys: [col.colKey]
      })
    }
  }
  return groups
}

/**
 * Check whether a moment matches a given diachronic matrix column,
 * optionally inheriting its parent moment's GDC when `inheritParentGdc` is true.
 */
export function momentMatchesMatrixColumn (
  moment: ParsedMoment,
  col: Pick<MatrixColumn, 'colKey' | 'gdcId' | 'directOnly'>,
  gdcMap: Record<string, GdcNode>,
  inheritParentGdc: boolean
): boolean {
  const effectiveGdc = inheritParentGdc ? (moment.gdc || moment.inheritedGdc) : moment.gdc
  if (col.colKey === UNCATEGORIZED_COL_KEY) {
    return !effectiveGdc
  }
  if (!effectiveGdc) return false
  if (col.directOnly) {
    return effectiveGdc.id === col.gdcId
  }
  const targetIds = getGdcDescendantIds(col.gdcId, gdcMap)
  return targetIds.includes(effectiveGdc.id)
}

/**
 * Count how many directly-categorized moments belong to a matrix column
 * (avoids double-counting sub-moments in the column header summary).
 */
export function getMatrixColumnMomentCount (
  col: MatrixColumn,
  activeInterviews: ParsedInterview[],
  gdcMap: Record<string, GdcNode>
): number {
  let count = 0
  const targetIds = col.directOnly ? [col.gdcId] : getGdcDescendantIds(col.gdcId, gdcMap)
  for (const pi of activeInterviews) {
    for (const m of pi.allMomentsFlat) {
      if (!m.gdc) continue
      if (targetIds.includes(m.gdc.id)) {
        count++
      }
    }
  }
  return count
}

/**
 * Flatten the merged generic synchronic tree into row metadata with each
 * node's descendant leaves precomputed for folded-cell aggregation.
 */
export function buildAllSyncRowMeta (
  syncRoots: GenericSynchronicTreeNode[]
): {
  rows: MatrixSyncRowMeta[]
  parentNames: string[]
  maxDepth: number
} {
  const rows: MatrixSyncRowMeta[] = []
  const parentNames: string[] = []
  let maxDepth = 0

  function collectDescendantLeaves (
    node: GenericSynchronicTreeNode,
    prefix = ''
  ): { leaves: SyncDescendantLeaf[]; totalNodes: number } {
    const leaves: SyncDescendantLeaf[] = []
    let totalNodes = 0
    for (const ch of node.children) {
      totalNodes++
      const chPath = prefix ? `${prefix} › ${ch.name}` : ch.name
      if (ch.children.length === 0) {
        leaves.push({ name: ch.name, pathLabel: chPath })
      } else {
        const sub = collectDescendantLeaves(ch, chPath)
        leaves.push(...sub.leaves)
        totalNodes += sub.totalNodes
      }
    }
    return { leaves, totalNodes }
  }

  function walkSync (node: GenericSynchronicTreeNode, depth = 0): void {
    const level = depth + 1
    if (level > maxDepth) maxDepth = level
    const hasChildren = node.children.length > 0
    if (hasChildren) parentNames.push(node.name)
    const { leaves, totalNodes } = collectDescendantLeaves(node)
    rows.push({
      name: node.name,
      abstractionType: node.abstractionType,
      depth,
      hasChildren,
      descendantLeafNodes: leaves,
      totalDescendantLeavesCount: leaves.length,
      totalDescendantNodesCount: totalNodes
    })
    for (const ch of node.children) {
      walkSync(ch, depth + 1)
    }
  }

  for (const root of syncRoots) {
    walkSync(root, 0)
  }
  return { rows, parentNames, maxDepth }
}

/**
 * Compute which synchronic rows are visible given the current `expandedRowNames`.
 */
export function computeVisibleMatrixRows (
  syncRoots: GenericSynchronicTreeNode[],
  allRows: MatrixSyncRowMeta[],
  expandedRowNames: string[]
): VisibleMatrixRow[] {
  const metaByName: Record<string, MatrixSyncRowMeta> = {}
  for (const r of allRows) metaByName[r.name] = r

  const out: VisibleMatrixRow[] = []

  function walkVisible (node: GenericSynchronicTreeNode, depth = 0): void {
    const meta = metaByName[node.name]
    if (!meta) return
    const hasChildren = node.children.length > 0
    const isExpanded = hasChildren && expandedRowNames.includes(node.name)
    out.push({
      ...meta,
      depth,
      hasChildren,
      isExpanded,
      isFoldedParent: hasChildren && !isExpanded
    })
    if (isExpanded) {
      for (const ch of node.children) {
        walkVisible(ch, depth + 1)
      }
    }
  }

  for (const root of syncRoots) {
    walkVisible(root, 0)
  }
  return out
}

/**
 * Compute the full lookup table `lookup[rowName][colKey]` across all synchronic
 * rows (even currently folded ones) and all diachronic columns + UNCATEGORIZED.
 */
export function computeMatrixLookup (
  allSyncRows: MatrixSyncRowMeta[],
  orderedCols: MatrixColumn[],
  activeInterviews: ParsedInterview[],
  gdcMap: Record<string, GdcNode>,
  inheritParentGdc: boolean
): Record<string, Record<string, MatrixCellData>> {
  const table: Record<string, Record<string, MatrixCellData>> = {}
  const allCols: Array<Pick<MatrixColumn, 'colKey' | 'gdcId' | 'directOnly'>> = [
    ...orderedCols,
    { colKey: UNCATEGORIZED_COL_KEY, gdcId: UNCATEGORIZED_COL_KEY, directOnly: false }
  ]

  for (const row of allSyncRows) {
    const rowBucket: Record<string, MatrixCellData> = {}
    for (const col of allCols) {
      let count = 0
      const interviewsSet = new Set<string>()
      let sampleVerbatim = ''
      const matchedItems: MatrixMatchedItem[] = []

      for (const pi of activeInterviews) {
        for (const m of pi.allMomentsFlat) {
          if (!momentMatchesMatrixColumn(m, col, gdcMap, inheritParentGdc)) continue
          const syncMatches = m.synchronicCategoriesFlat.filter((s) => s.name === row.name)
          if (syncMatches.length > 0) {
            count += syncMatches.length
            interviewsSet.add(m.interviewShort)
            const verbatims = syncMatches.flatMap((s) => s.descriptems.map((d) => d.text))
            const fallbackVerbatims = verbatims.length
              ? verbatims
              : m.descriptems.map((d) => d.text)
            if (!sampleVerbatim && fallbackVerbatims.length) {
              sampleVerbatim = truncateText(fallbackVerbatims[0] || '', 26)
            }
            matchedItems.push({
              momentName: m.name,
              subcatName: row.name,
              interviewId: m.interviewId,
              interviewLabel: m.participantName
                ? `${m.interviewName} (${m.participantName})`
                : m.interviewName,
              verbatims: fallbackVerbatims
            })
          }
        }
      }

      rowBucket[col.colKey] = {
        count,
        interviews: Array.from(interviewsSet),
        sampleVerbatim,
        matchedItems
      }
    }
    table[row.name] = rowBucket
  }

  return table
}

/**
 * Compute the explicit summary of masked descendant leaf occurrences for a
 * folded parent synchronic row at a given diachronic column.
 */
export function computeFoldedCellInfo (
  row: MatrixSyncRowMeta,
  colKey: string,
  lookup: Record<string, Record<string, MatrixCellData>>
): FoldedCellInfo {
  if (!row.descendantLeafNodes.length) {
    return {
      hiddenLeafOccurrences: 0,
      activeLeavesCount: 0,
      summaryNames: '',
      interviews: [],
      breakdown: [],
      absentNames: [],
      verbatimsList: []
    }
  }

  let hiddenLeafOccurrences = 0
  const interviewsSet = new Set<string>()
  const breakdown: FoldedLeafBreakdown[] = []
  const absentNames: string[] = []
  const verbatimsList: MatrixMatchedItem[] = []

  for (const leaf of row.descendantLeafNodes) {
    const leafCell = lookup[leaf.name]?.[colKey] ?? EMPTY_MATRIX_CELL
    if (leafCell.count > 0) {
      hiddenLeafOccurrences += leafCell.count
      for (const intLabel of leafCell.interviews) interviewsSet.add(intLabel)
      breakdown.push({
        name: leaf.name,
        pathLabel: leaf.pathLabel,
        count: leafCell.count,
        interviews: leafCell.interviews
      })
      for (const item of leafCell.matchedItems) {
        verbatimsList.push(item)
      }
    } else {
      absentNames.push(leaf.name)
    }
  }

  const summaryNames = breakdown.map((b) => `${b.name} (${b.count})`).join(', ')

  return {
    hiddenLeafOccurrences,
    activeLeavesCount: breakdown.length,
    summaryNames,
    interviews: Array.from(interviewsSet),
    breakdown,
    absentNames,
    verbatimsList
  }
}

/**
 * Compute the total occurrence count across all columns (including Unassigned)
 * for an expanded or leaf synchronic row.
 */
export function computeRowTotal (
  rowName: string,
  orderedCols: MatrixColumn[],
  lookup: Record<string, Record<string, MatrixCellData>>
): number {
  let total = lookup[rowName]?.[UNCATEGORIZED_COL_KEY]?.count ?? 0
  for (const col of orderedCols) {
    total += lookup[rowName]?.[col.colKey]?.count ?? 0
  }
  return total
}

/**
 * Compute the aggregated hidden leaf occurrence total across all columns for
 * a folded parent synchronic row.
 */
export function computeFoldedRowTotal (
  row: MatrixSyncRowMeta,
  orderedCols: MatrixColumn[],
  lookup: Record<string, Record<string, MatrixCellData>>
): number {
  let total = computeFoldedCellInfo(row, UNCATEGORIZED_COL_KEY, lookup).hiddenLeafOccurrences
  for (const col of orderedCols) {
    total += computeFoldedCellInfo(row, col.colKey, lookup).hiddenLeafOccurrences
  }
  return total
}
