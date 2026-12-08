/**
 * Pure audit & structural analysis engine for μPMT's merged Generic Synchronic
 * Model.
 *
 * Computes 3 severity levels of diagnostics from flat `RawSscRecord` entries
 * (extracted from active interviews' `SpecificSynchronicCategory` instances):
 * 1. `error`   — Strict inconsistencies (hierarchical cycles including isolated
 *                partial-root loops, `abstractionType` conflicts)
 * 2. `warning` — Structural ambiguities (multi-parent categories / candidates
 *                for `/` contextualization, partial roots, dual internal/leaf
 *                roles, color conflicts)
 * 3. `info`    — Convergence & cleanup opportunities (lexical near-duplicates,
 *                residual default names like `SSC57`, singletons)
 */

/** Diagnostic severity level displayed in the Synchronic Organizer. */
export type SynchronicIssueSeverity = 'error' | 'warning' | 'info'

/** Machine-readable diagnostic category identifier. */
export type SynchronicIssueType =
  | 'cycle'
  | 'abstraction_conflict'
  | 'multi_parent'
  | 'partial_root'
  | 'missing_descriptem'
  | 'dual_role'
  | 'color_conflict'
  | 'near_duplicate'
  | 'default_name'
  | 'no_parent'
  | 'singleton'

/** Filter mode supported by the reusable `SynchronicAuditSummaryBar`. */
export type SynchronicAuditFilter =
  | 'all'
  | 'error'
  | 'warning'
  | 'info'
  | 'multi_parent'
  | 'partial_root'
  | 'missing_descriptem'
  | 'near_duplicate'
  | 'no_parent'
  | 'singleton'
  | 'default_name'

/** Verbatim descriptem attached to a Specific Synchronic Category instance. */
export interface RawSscDescriptem {
  id: string
  startIndex: number
  endIndex: number
  text: string
}

/** Flat input record representing one `SpecificSynchronicCategory` instance. */
export interface RawSscRecord {
  id: string
  rawName: string
  /** Effective generic key (applying μPMT's trailing `/` parent qualification). */
  genericName: string
  /** Display label without parent suffix (preserving trailing `/` if present). */
  displayName: string
  /** Whether the raw name ends with μPMT's `/` context marker. */
  isContextualized: boolean
  parentId: string | null
  parentGenericName: string | null
  specificSynchronicModelId: string
  isRootInstance: boolean
  childIndex?: number
  abstractionType: string
  criterion: string
  color: string
  note: string
  childrenGenericNames: string[]
  interviewId: string
  interviewLabel: string
  momentId: string
  momentName: string
  momentDescriptems: RawSscDescriptem[]
  descriptems: RawSscDescriptem[]
}

/** Single diagnostic item attached to a generic synchronic category. */
export interface SynchronicIssue {
  id: string
  categoryKey: string
  severity: SynchronicIssueSeverity
  type: SynchronicIssueType
  /** Structured metadata consumed by the UI for i18n formatting and quick fixes. */
  details: {
    abstractionTypes?: string[]
    isOnlyEmptyMix?: boolean
    suggestedAbstractionType?: 'aggregation' | 'specialization' | ''
    cyclePath?: string[]
    parents?: string[]
    rootCount?: number
    totalCount?: number
    totalCategoryInstances?: number
    missingDescriptemCount?: number
    internalCount?: number
    leafCount?: number
    colors?: string[]
    nearDuplicatePeers?: string[]
  }
}

/** Aggregated parent reference with occurrence count. */
export interface GenericParentRef {
  name: string
  count: number
}

/** Enriched generic synchronic category node computed by `computeSynchronicAudit`. */
export interface GenericSynchronicAuditNode {
  key: string
  displayName: string
  isContextualized: boolean
  instances: RawSscRecord[]
  instanceCount: number
  interviewCount: number
  descriptemCount: number
  isStrictRoot: boolean
  isPartialRoot: boolean
  isUnreachable: boolean
  rootCount: number
  parents: GenericParentRef[]
  childrenNames: string[]
  abstractionTypes: Record<string, number>
  dominantAbstractionType: '' | 'aggregation' | 'specialization'
  color: string
  issues: SynchronicIssue[]
  maxSeverity: SynchronicIssueSeverity | null
}

/** Group of lexically close category names (potential duplicates to merge). */
export interface NearDuplicateGroup {
  normalizedKey: string
  categoryKeys: string[]
}

/** Aggregate counters for the audit summary bar. */
export interface SynchronicAuditCounts {
  totalCategories: number
  totalInstances: number
  error: number
  warning: number
  info: number
  multiParent: number
  partialRoot: number
  missingDescriptem: number
  nearDuplicate: number
  noParent: number
  singleton: number
  defaultName: number
}

/** Complete output of `computeSynchronicAudit`. */
export interface SynchronicAuditReport {
  nodesByName: Record<string, GenericSynchronicAuditNode>
  strictRoots: string[]
  partialRoots: string[]
  unreachableNames: string[]
  issues: SynchronicIssue[]
  nearDuplicateGroups: NearDuplicateGroup[]
  counts: SynchronicAuditCounts
}

const DEFAULT_NAME_REGEX = /^(ssc\s*\d*|category\s*\d*|new\s*category\s*\d*)$/i

/**
 * Normalize a category label for lexical near-duplicate detection
 * (trim, lowercase, strip diacritics, collapse whitespace, strip trailing `/`).
 */
export function normalizeCategoryLabel (label: string): string {
  const stripped = label.replace(/\/$/, '').trim().toLowerCase()
  const noAccents = stripped.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  return noAccents.replace(/\s+/g, ' ')
}

/**
 * Compute Levenshtein edit distance with an early cutoff for performance.
 */
function boundedLevenshtein (a: string, b: string, maxDist = 1): number {
  if (a === b) return 0
  const la = a.length
  const lb = b.length
  if (Math.abs(la - lb) > maxDist) return maxDist + 1

  let prev = new Array<number>(lb + 1)
  let curr = new Array<number>(lb + 1)
  for (let j = 0; j <= lb; j++) prev[j] = j

  for (let i = 1; i <= la; i++) {
    curr[0] = i
    let rowMin = i
    for (let j = 1; j <= lb; j++) {
      const cost = a.charCodeAt(i - 1) === b.charCodeAt(j - 1) ? 0 : 1
      const val = Math.min(
        prev[j]! + 1,
        curr[j - 1]! + 1,
        prev[j - 1]! + cost
      )
      curr[j] = val
      if (val < rowMin) rowMin = val
    }
    if (rowMin > maxDist) return maxDist + 1
    const tmp = prev
    prev = curr
    curr = tmp
  }
  return prev[lb]!
}

/**
 * Detect groups of lexically near-duplicate category keys:
 * - exact match after case/whitespace/accent normalization, OR
 * - edit distance <= 1 (e.g. typo `weigth`/`weight` or simple plural `s`)
 *   for labels of length >= 4.
 */
function detectNearDuplicateGroups (
  categoryKeys: string[],
  displayByKey: Record<string, string>
): NearDuplicateGroup[] {
  const byNorm = new Map<string, string[]>()
  for (const key of categoryKeys) {
    // Do not group contextualized attributes or default placeholder names (SSC13, SSC14...)
    const label = displayByKey[key] ?? key
    if (label.endsWith('/')) continue
    if (DEFAULT_NAME_REGEX.test(label.trim())) continue
    const norm = normalizeCategoryLabel(label)
    if (!norm) continue
    const bucket = byNorm.get(norm)
    if (bucket) {
      bucket.push(key)
    } else {
      byNorm.set(norm, [key])
    }
  }

  // Union-Find over normalized labels to also connect edit-distance-1 neighbors
  const norms = Array.from(byNorm.keys())
  const parent = new Map<string, string>()
  for (const n of norms) parent.set(n, n)

  function find (x: string): string {
    let cur = x
    while (parent.get(cur) !== cur) {
      cur = parent.get(cur)!
    }
    let node = x
    while (parent.get(node) !== cur) {
      const next = parent.get(node)!
      parent.set(node, cur)
      node = next
    }
    return cur
  }

  function union (a: string, b: string): void {
    const ra = find(a)
    const rb = find(b)
    if (ra !== rb) parent.set(rb, ra)
  }

  // Bucket normalized labels by length so we only compare lengths L with L and L+1
  if (norms.length <= 600) {
    const byLen = new Map<number, string[]>()
    for (const n of norms) {
      if (n.length < 4) continue
      const bucket = byLen.get(n.length)
      if (bucket) bucket.push(n)
      else byLen.set(n.length, [n])
    }

    for (const [len, sameLen] of byLen.entries()) {
      // Compare pairs of equal length
      for (let i = 0; i < sameLen.length; i++) {
        const a = sameLen[i]!
        const aNoDigits = a.replace(/\d/g, '')
        for (let j = i + 1; j < sameLen.length; j++) {
          const b = sameLen[j]!
          // Never treat labels that only differ by a digit (e.g. "phase 1" vs "phase 2") as typos
          if (aNoDigits === b.replace(/\d/g, '')) continue
          if (boundedLevenshtein(a, b, 1) <= 1) {
            union(a, b)
          }
        }
      }
      // Compare pairs of length len vs len + 1
      const nextLen = byLen.get(len + 1)
      if (nextLen) {
        for (const a of sameLen) {
          const aNoDigits = a.replace(/\d/g, '')
          for (const b of nextLen) {
            if (aNoDigits === b.replace(/\d/g, '')) continue
            if (boundedLevenshtein(a, b, 1) <= 1) {
              union(a, b)
            }
          }
        }
      }
    }
  }

  const merged = new Map<string, string[]>()
  for (const n of norms) {
    const root = find(n)
    const keys = byNorm.get(n) ?? []
    const existing = merged.get(root)
    if (existing) {
      existing.push(...keys)
    } else {
      merged.set(root, [...keys])
    }
  }

  const groups: NearDuplicateGroup[] = []
  for (const [normalizedKey, keys] of merged.entries()) {
    if (keys.length > 1) {
      groups.push({
        normalizedKey,
        categoryKeys: [...keys].sort((a, b) => a.localeCompare(b))
      })
    }
  }
  return groups.sort((a, b) => a.normalizedKey.localeCompare(b.normalizedKey))
}

/**
 * Find all categories participating in at least one directed cycle in `adj`,
 * returning one representative cycle path per cycle member.
 */
function detectCycles (
  allNames: string[],
  adj: Record<string, string[]>
): Map<string, string[]> {
  const cyclePathByNode = new Map<string, string[]>()
  const state = new Map<string, 0 | 1 | 2>() // 0=unvisited, 1=visiting, 2=done
  const stack: string[] = []

  function dfs (node: string): void {
    state.set(node, 1)
    stack.push(node)

    for (const next of adj[node] ?? []) {
      const st = state.get(next) ?? 0
      if (st === 1) {
        const idx = stack.indexOf(next)
        if (idx !== -1) {
          const cycle = [...stack.slice(idx), next]
          for (let i = idx; i < stack.length; i++) {
            const member = stack[i]!
            if (!cyclePathByNode.has(member)) {
              cyclePathByNode.set(member, cycle)
            }
          }
        }
      } else if (st === 0) {
        dfs(next)
      }
    }

    stack.pop()
    state.set(node, 2)
  }

  for (const name of allNames) {
    if ((state.get(name) ?? 0) === 0) {
      dfs(name)
    }
  }
  return cyclePathByNode
}

function severityRank (sev: SynchronicIssueSeverity | null): number {
  if (sev === 'error') return 3
  if (sev === 'warning') return 2
  if (sev === 'info') return 1
  return 0
}

/**
 * Compute the complete synchronic audit report from flat SSC records.
 */
export function computeSynchronicAudit (
  records: RawSscRecord[]
): SynchronicAuditReport {
  const grouped = new Map<string, RawSscRecord[]>()
  for (const rec of records) {
    const list = grouped.get(rec.genericName)
    if (list) {
      list.push(rec)
    } else {
      grouped.set(rec.genericName, [rec])
    }
  }

  const allKeys = Array.from(grouped.keys()).sort((a, b) => a.localeCompare(b))
  const adj: Record<string, string[]> = {}
  const displayByKey: Record<string, string> = {}

  for (const key of allKeys) {
    const insts = grouped.get(key)!
    displayByKey[key] = insts[0]?.displayName ?? key
    const childSet = new Set<string>()
    for (const inst of insts) {
      for (const ch of inst.childrenGenericNames) {
        childSet.add(ch)
      }
    }
    adj[key] = Array.from(childSet).sort((a, b) => a.localeCompare(b))
  }

  // Detect cycles across the entire graph (including isolated partial-root loops)
  const cyclePathByNode = detectCycles(allKeys, adj)

  // Detect lexical near-duplicate groups
  const nearDuplicateGroups = detectNearDuplicateGroups(allKeys, displayByKey)
  const nearDupPeersByKey = new Map<string, string[]>()
  for (const group of nearDuplicateGroups) {
    for (const key of group.categoryKeys) {
      nearDupPeersByKey.set(
        key,
        group.categoryKeys.filter((other) => other !== key)
      )
    }
  }

  // First pass: identify strict roots and compute reachability from strict roots
  const strictRoots: string[] = []
  const partialRoots: string[] = []
  for (const key of allKeys) {
    const insts = grouped.get(key)!
    const rootCount = insts.filter((i) => i.isRootInstance).length
    if (rootCount === insts.length) {
      strictRoots.push(key)
    } else if (rootCount > 0) {
      partialRoots.push(key)
    }
  }

  const reachable = new Set<string>()
  const queue = [...strictRoots]
  while (queue.length) {
    const cur = queue.pop()!
    if (reachable.has(cur)) continue
    reachable.add(cur)
    for (const next of adj[cur] ?? []) {
      if (!reachable.has(next)) {
        queue.push(next)
      }
    }
  }

  const unreachableNames = allKeys.filter((k) => !reachable.has(k))
  const nodesByName: Record<string, GenericSynchronicAuditNode> = {}
  const allIssues: SynchronicIssue[] = []

  const counts: SynchronicAuditCounts = {
    totalCategories: allKeys.length,
    totalInstances: records.length,
    error: 0,
    warning: 0,
    info: 0,
    multiParent: 0,
    partialRoot: 0,
    missingDescriptem: 0,
    nearDuplicate: 0,
    noParent: 0,
    singleton: 0,
    defaultName: 0
  }

  for (const key of allKeys) {
    const insts = grouped.get(key)!
    const first = insts[0]!
    const rootCount = insts.filter((i) => i.isRootInstance).length
    const isStrictRoot = rootCount === insts.length
    const isPartialRoot = rootCount > 0 && rootCount < insts.length
    const isUnreachable = !reachable.has(key)

    const interviewIds = new Set(insts.map((i) => i.interviewId).filter(Boolean))
    const descriptemCount = insts.reduce((acc, i) => acc + i.descriptems.length, 0)

    const parentCounts = new Map<string, number>()
    for (const inst of insts) {
      if (inst.parentGenericName) {
        parentCounts.set(
          inst.parentGenericName,
          (parentCounts.get(inst.parentGenericName) ?? 0) + 1
        )
      }
    }
    const parents: GenericParentRef[] = Array.from(parentCounts.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))

    // Abstraction types across internal instances (instances with children)
    const internalInsts = insts.filter((i) => i.childrenGenericNames.length > 0)
    const leafInsts = insts.filter((i) => i.childrenGenericNames.length === 0)
    const abstractionTypes: Record<string, number> = {}
    for (const inst of internalInsts) {
      const t = inst.abstractionType || 'generic'
      abstractionTypes[t] = (abstractionTypes[t] ?? 0) + 1
    }

    const explicitTypes = Object.keys(abstractionTypes).filter(
      (t) => t === 'aggregation' || t === 'specialization'
    )
    let dominantAbstractionType: '' | 'aggregation' | 'specialization' = ''
    if (explicitTypes.length === 1) {
      dominantAbstractionType = explicitTypes[0] as 'aggregation' | 'specialization'
    } else if (explicitTypes.length > 1) {
      const agg = abstractionTypes['aggregation'] ?? 0
      const spec = abstractionTypes['specialization'] ?? 0
      dominantAbstractionType = agg >= spec ? 'aggregation' : 'specialization'
    }

    const distinctColors = Array.from(new Set(insts.map((i) => i.color || '')))
    const firstColor = insts.find((i) => i.color)?.color ?? ''

    const issues: SynchronicIssue[] = []
    const pushIssue = (
      severity: SynchronicIssueSeverity,
      type: SynchronicIssueType,
      details: SynchronicIssue['details']
    ): void => {
      const issue: SynchronicIssue = {
        id: `${key}::${type}`,
        categoryKey: key,
        severity,
        type,
        details
      }
      issues.push(issue)
      allIssues.push(issue)
    }

    // 1. ERRORS
    const cyclePath = cyclePathByNode.get(key)
    if (cyclePath) {
      pushIssue('error', 'cycle', { cyclePath })
    }

    const absKeys = Object.keys(abstractionTypes)
    if (absKeys.length > 1) {
      const isOnlyEmptyMix = absKeys.includes('generic') && explicitTypes.length === 1
      pushIssue('error', 'abstraction_conflict', {
        abstractionTypes: absKeys.sort(),
        isOnlyEmptyMix,
        suggestedAbstractionType: dominantAbstractionType
      })
    }

    // 2. WARNINGS
    if (parents.length > 1) {
      pushIssue('warning', 'multi_parent', {
        parents: parents.map((p) => p.name)
      })
      counts.multiParent++
    }

    if (isPartialRoot) {
      pushIssue('warning', 'partial_root', {
        rootCount,
        totalCount: insts.length,
        parents: parents.map((p) => p.name)
      })
      counts.partialRoot++
    }

    const missingLeafDescCount = leafInsts.filter((i) => i.descriptems.length === 0).length
    if (missingLeafDescCount > 0) {
      pushIssue('warning', 'missing_descriptem', {
        missingDescriptemCount: missingLeafDescCount,
        totalCount: leafInsts.length,
        totalCategoryInstances: insts.length
      })
      counts.missingDescriptem++
    }

    if (internalInsts.length > 0 && leafInsts.length > 0) {
      pushIssue('warning', 'dual_role', {
        internalCount: internalInsts.length,
        leafCount: leafInsts.length
      })
    }

    if (distinctColors.length > 1) {
      pushIssue('warning', 'color_conflict', {
        colors: distinctColors
      })
    }

    // 3. INFO / CONVERGENCE
    const peers = nearDupPeersByKey.get(key)
    if (peers && peers.length > 0) {
      pushIssue('info', 'near_duplicate', {
        nearDuplicatePeers: peers
      })
      counts.nearDuplicate++
    }

    const trimmedRaw = first.rawName.trim()
    if (!trimmedRaw || DEFAULT_NAME_REGEX.test(trimmedRaw)) {
      pushIssue('info', 'default_name', {})
      counts.defaultName++
    }

    if (isStrictRoot && (adj[key]!.length === 0 || strictRoots.length > 1)) {
      pushIssue('info', 'no_parent', {})
      counts.noParent++
    }

    if (insts.length === 1) {
      pushIssue('info', 'singleton', {})
      counts.singleton++
    }

    let maxSeverity: SynchronicIssueSeverity | null = null
    for (const iss of issues) {
      if (severityRank(iss.severity) > severityRank(maxSeverity)) {
        maxSeverity = iss.severity
      }
    }

    if (issues.some((i) => i.severity === 'error')) counts.error++
    if (issues.some((i) => i.severity === 'warning')) counts.warning++
    if (issues.some((i) => i.severity === 'info')) counts.info++

    nodesByName[key] = {
      key,
      displayName: first.displayName,
      isContextualized: first.isContextualized,
      instances: insts,
      instanceCount: insts.length,
      interviewCount: interviewIds.size,
      descriptemCount,
      isStrictRoot,
      isPartialRoot,
      isUnreachable,
      rootCount,
      parents,
      childrenNames: adj[key] ?? [],
      abstractionTypes,
      dominantAbstractionType,
      color: firstColor,
      issues,
      maxSeverity
    }
  }

  return {
    nodesByName,
    strictRoots,
    partialRoots,
    unreachableNames,
    issues: allIssues,
    nearDuplicateGroups,
    counts
  }
}
