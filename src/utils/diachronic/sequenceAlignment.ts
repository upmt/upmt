/**
 * Pure computation engine for View 1: Sequence Alignment.
 *
 * Aligns specific moment sequences across interviews around an optional
 * Generic Diachronic Category (GDC) pivot (matching the pivot or any of its
 * descendants), supports user-inserted manual alignment shifts (gaps), sorts
 * pivot-matching interviews to the top, and computes the induced GDC hierarchy
 * for each Delta-t ruler column.
 */

import { getGdcAncestorChain, getGdcDescendantIds } from './gdcTree'
import type {
  AlignedColumn,
  AlignedInterviewTrack,
  AlignedSlot,
  GdcNode,
  ManualGapsByInterview,
  ParsedInterview,
  ParsedMoment,
  RulerHierarchyRow,
  SequenceAlignmentResult
} from './types'

/** Sentinel pivot ID meaning "no pivot — align every interview at t = 0". */
export const NO_PIVOT_ID = 'NONE'

/** Internal expanded sequence item combining real moments and manual gaps. */
type ExpandedItem =
  | { itemType: 'manual-gap'; gapId: string; insertAnchorKey: string }
  | { itemType: 'moment'; moment: ParsedMoment; insertBeforeKey: string }

/** Internal induced GDC tree node used when building a Delta-t ruler column. */
interface InducedNode {
  gdcId: string
  name: string
  fullName: string
  directCount: number
  children: InducedNode[]
}

/**
 * Check whether a moment matches the selected pivot GDC (directly or via any
 * descendant GDC in the project's hierarchy).
 */
export function momentMatchesPivot (
  moment: ParsedMoment | null,
  pivotId: string,
  gdcMap: Record<string, GdcNode>
): boolean {
  if (!moment || !moment.gdc || pivotId === NO_PIVOT_ID) return false
  const targetIds = getGdcDescendantIds(pivotId, gdcMap)
  return targetIds.includes(moment.gdc.id)
}

/**
 * Count the total number of manual alignment shifts across all interviews.
 */
export function countTotalManualGaps (manualGaps: ManualGapsByInterview): number {
  let sum = 0
  for (const mapForInt of Object.values(manualGaps)) {
    for (const arr of Object.values(mapForInt)) {
      sum += arr.length
    }
  }
  return sum
}

/**
 * Build the indented induced GDC hierarchy rows displayed inside a single
 * Delta-t ruler column, highlighting the exact pivot node and its descendants
 * when `isPivotCol` is true.
 */
export function buildRulerColumnHierarchy (
  momentsAtCol: ParsedMoment[],
  gdcRoots: GdcNode[],
  gdcMap: Record<string, GdcNode>,
  isPivotCol = false,
  pivotId = NO_PIVOT_ID
): RulerHierarchyRow[] {
  const directCounts: Record<string, number> = {}
  for (const m of momentsAtCol) {
    if (m.gdc) {
      directCounts[m.gdc.id] = (directCounts[m.gdc.id] || 0) + 1
    }
  }
  const presentIds = Object.keys(directCounts)
  if (!presentIds.length) return []

  const pivotDescendantIds =
    isPivotCol && pivotId !== NO_PIVOT_ID
      ? getGdcDescendantIds(pivotId, gdcMap)
      : []

  // Collect all ancestors of present GDCs to build the induced forest
  const includedSet = new Set<string>()
  for (const id of presentIds) {
    for (const anc of getGdcAncestorChain(id, gdcMap)) {
      includedSet.add(anc.id)
    }
  }

  function buildInduced (node: GdcNode): InducedNode | null {
    if (!includedSet.has(node.id)) return null
    const activeChildren = node.children
      .map(buildInduced)
      .filter((ch): ch is InducedNode => ch !== null)
    return {
      gdcId: node.id,
      name: node.name,
      fullName: node.fullName,
      directCount: directCounts[node.id] || 0,
      children: activeChildren
    }
  }

  let roots = gdcRoots
    .map(buildInduced)
    .filter((r): r is InducedNode => r !== null)

  // Compact a single-child unpopulated root UNLESS that root is the exact pivot
  roots = roots.map((r) => {
    const isRootExactPivot = isPivotCol && r.gdcId === pivotId
    const firstChild = r.children[0]
    if (
      !isRootExactPivot &&
      r.directCount === 0 &&
      r.children.length === 1 &&
      firstChild &&
      firstChild.children.length > 0
    ) {
      return firstChild
    }
    return r
  })

  const rows: RulerHierarchyRow[] = []

  function flattenTree (node: InducedNode, depth: number, isLast: boolean): void {
    const connector = depth > 0 ? (isLast ? '└─' : '├─') : ''
    const isExactPivot = isPivotCol && pivotId !== NO_PIVOT_ID && node.gdcId === pivotId
    const isPivotDescendant =
      isPivotCol &&
      pivotId !== NO_PIVOT_ID &&
      !isExactPivot &&
      pivotDescendantIds.includes(node.gdcId)

    rows.push({
      key: `${node.gdcId}_d${depth}`,
      gdcId: node.gdcId,
      name: node.name,
      fullName: node.fullName,
      depth,
      connector,
      directCount: node.directCount,
      isExactPivot,
      isPivotDescendant
    })

    node.children.forEach((ch, idx) => {
      flattenTree(ch, depth + 1, idx === node.children.length - 1)
    })
  }

  roots.forEach((r, idx) => flattenTree(r, 0, idx === roots.length - 1))
  return rows
}

/**
 * Compute the complete aligned grid (columns + sorted interview tracks) for
 * the selected interviews, pivot GDC, and manual alignment shifts.
 *
 * When a pivot is active, interviews containing the pivot are always sorted
 * above interviews without it (preserving relative order within each group).
 */
export function computeSequenceAlignment (
  activeInterviews: ParsedInterview[],
  pivotId: string,
  manualGapsByInterview: ManualGapsByInterview,
  gdcRoots: GdcNode[],
  gdcMap: Record<string, GdcNode>
): SequenceAlignmentResult {
  if (!activeInterviews.length) {
    return { columns: [], tracks: [] }
  }

  const trackInfos = activeInterviews.map((track, originalOrder) => {
    const intGaps = manualGapsByInterview[track.interview.id] || {}
    const expandedItems: ExpandedItem[] = []
    let manualGapsCount = 0

    for (const m of track.sequenceMoments) {
      const beforeArr = intGaps[m.id] || []
      for (const gapId of beforeArr) {
        expandedItems.push({
          itemType: 'manual-gap',
          gapId,
          insertAnchorKey: m.id
        })
        manualGapsCount++
      }
      expandedItems.push({
        itemType: 'moment',
        moment: m,
        insertBeforeKey: m.id
      })
    }

    const endArr = intGaps['END'] || []
    for (const gapId of endArr) {
      expandedItems.push({
        itemType: 'manual-gap',
        gapId,
        insertAnchorKey: 'END'
      })
      manualGapsCount++
    }

    let pivotIdx = 0
    let hasPivot = true
    if (pivotId !== NO_PIVOT_ID) {
      const found = expandedItems.findIndex(
        (it) => it.itemType === 'moment' && momentMatchesPivot(it.moment, pivotId, gdcMap)
      )
      hasPivot = found !== -1
      pivotIdx = hasPivot ? found : 0
    }

    return {
      ...track,
      originalOrder,
      expandedItems,
      manualGapsCount,
      hasPivot,
      pivotIdx
    }
  })

  // Prioritize interviews containing the selected pivot at the top
  if (pivotId !== NO_PIVOT_ID) {
    trackInfos.sort((a, b) => {
      if (a.hasPivot === b.hasPivot) return a.originalOrder - b.originalOrder
      return a.hasPivot ? -1 : 1
    })
  }

  const minRel = Math.min(0, ...trackInfos.map((t) => -t.pivotIdx))
  const maxRel = Math.max(
    0,
    ...trackInfos.map((t) => Math.max(0, t.expandedItems.length - 1 - t.pivotIdx))
  )

  const relIndices: number[] = []
  for (let r = minRel; r <= maxRel; r++) {
    relIndices.push(r)
  }

  const tracksWithSlots: AlignedInterviewTrack[] = trackInfos.map((t) => {
    const firstMomentId = t.sequenceMoments[0]?.id || 'END'

    const slots: AlignedSlot[] = relIndices.map((relIdx, colPos) => {
      const seqIdx = relIdx + t.pivotIdx
      const item =
        seqIdx >= 0 && seqIdx < t.expandedItems.length
          ? t.expandedItems[seqIdx] ?? null
          : null
      const nextItem =
        seqIdx + 1 >= 0 && seqIdx + 1 < t.expandedItems.length
          ? t.expandedItems[seqIdx + 1] ?? null
          : null

      let canInsertBefore: string | null = null
      if (colPos === 0 && seqIdx === 0) {
        canInsertBefore =
          item?.itemType === 'moment'
            ? item.moment.id
            : item?.insertAnchorKey || firstMomentId
      }

      let canInsertAfter: string | null = null
      if (seqIdx === -1) {
        const firstIt = t.expandedItems[0]
        canInsertAfter =
          firstIt?.itemType === 'moment'
            ? firstIt.moment.id
            : firstIt?.insertAnchorKey || firstMomentId
      } else if (seqIdx >= 0 && seqIdx < t.expandedItems.length) {
        if (nextItem) {
          canInsertAfter =
            nextItem.itemType === 'moment' ? nextItem.moment.id : nextItem.insertAnchorKey
        } else {
          canInsertAfter = 'END'
        }
      }

      if (!item) {
        return {
          key: `${t.interview.id}_rel_${relIdx}`,
          relIndex: relIdx,
          slotType: 'passive-empty',
          moment: null,
          isPivotMatch: false,
          canInsertBefore,
          canInsertAfter
        }
      }

      if (item.itemType === 'manual-gap') {
        return {
          key: `${t.interview.id}_gap_${item.gapId}`,
          relIndex: relIdx,
          slotType: 'manual-gap',
          gapId: item.gapId,
          insertAnchorKey: item.insertAnchorKey,
          moment: null,
          isPivotMatch: false,
          canInsertBefore,
          canInsertAfter
        }
      }

      return {
        key: `${t.interview.id}_mom_${item.moment.id}`,
        relIndex: relIdx,
        slotType: 'moment',
        moment: item.moment,
        isPivotMatch:
          pivotId !== NO_PIVOT_ID &&
          relIdx === 0 &&
          momentMatchesPivot(item.moment, pivotId, gdcMap),
        canInsertBefore,
        canInsertAfter
      }
    })

    return {
      interview: t.interview,
      macroMoment: t.macroMoment,
      sequenceMoments: t.sequenceMoments,
      allMomentsFlat: t.allMomentsFlat,
      originalOrder: t.originalOrder,
      manualGapsCount: t.manualGapsCount,
      hasPivot: t.hasPivot,
      pivotIdx: t.pivotIdx,
      slots
    }
  })

  const columns: AlignedColumn[] = relIndices.map((relIdx) => {
    const momentsAtCol = tracksWithSlots
      .map((t) => t.slots.find((s) => s.relIndex === relIdx)?.moment ?? null)
      .filter((m): m is ParsedMoment => m !== null)

    const isPivotCol = pivotId !== NO_PIVOT_ID && relIdx === 0
    const hierarchyRows = buildRulerColumnHierarchy(
      momentsAtCol,
      gdcRoots,
      gdcMap,
      isPivotCol,
      pivotId
    )
    const uncategorizedCount = momentsAtCol.filter((m) => !m.gdc).length

    return {
      relIndex: relIdx,
      isPivot: isPivotCol,
      momentsCount: momentsAtCol.length,
      hierarchyRows,
      uncategorizedCount
    }
  })

  return {
    columns,
    tracks: tracksWithSlots
  }
}
