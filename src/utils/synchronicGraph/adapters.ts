/**
 * Adapters converting uPMT Pinia store models (SpecificSynchronicModel or
 * Generic GraphInfo) into the neutral `SynchronicGraphData` format consumed
 * by the SVG layout and rendering engine.
 */

import type { GenericCategory, GraphInfo } from 'stores/projectStore'
import SpecificSynchronicCategory from 'stores/models/specificsynchroniccategory'
import SpecificSynchronicModel from 'stores/models/specificsynchronicmodel'
import type Descriptem from 'stores/models/descriptem'
import type {
  SynchronicAbstractionType,
  SynchronicDescriptemItem,
  SynchronicGraphData,
  SynchronicGraphEdge,
  SynchronicGraphNode
} from './types'

function normalizeAbstractionType(raw?: string | null): SynchronicAbstractionType {
  if (raw === 'aggregation' || raw === 'specialization') {
    return raw
  }
  if (raw === 'generic') {
    return 'generic'
  }
  return ''
}

/**
 * Strip the contextualization marker `/` (and any parent suffix after `/`)
 * for clean graph display, while leaving the underlying store name untouched
 * so `/` remains visible during editing.
 */
function stripContextMarker(name: string): string {
  const idx = name.indexOf(SpecificSynchronicCategory.CONTEXT_MARKER)
  if (idx > 0) {
    return name.slice(0, idx)
  }
  return name
}

function extractDescriptems(ssc: SpecificSynchronicCategory): SynchronicDescriptemItem[] {
  const rawList = ssc.justification?.descriptems ?? []
  return rawList
    .filter((d): d is Descriptem => Boolean(d))
    .map((d) => ({
      id: d.id,
      text: d.text || '',
      shortText: d.shorttext || d.text || '',
      interviewLabel: d.interview?.label || undefined
    }))
    .filter((d) => d.text.trim().length > 0)
}

/**
 * Convert a uPMT `SpecificSynchronicModel` (from a Moment or a Detached Model)
 * into a neutral `SynchronicGraphData` forest.
 *
 * Pass `categoriesById` (e.g. from `store.getSpecificSynchronicCategoriesByProject`)
 * so nested children and their `justification.descriptems` are resolved to arbitrary
 * depth (since `store.getSpecificSynchronicModel` only eager-loads 1 level).
 */
export function buildGraphFromSpecificModel(
  model: SpecificSynchronicModel,
  options?: {
    title?: string
    genericGraphs?: GraphInfo | null
    categoriesById?: Record<string, SpecificSynchronicCategory>
  }
): SynchronicGraphData {
  const nodes: SynchronicGraphNode[] = []
  const edges: SynchronicGraphEdge[] = []
  const rootIds: string[] = []
  const visited = new Set<string>()

  const genericByName = options?.genericGraphs?.byName ?? {}
  const categoriesById = options?.categoriesById ?? {}

  function resolveSsc(ssc: SpecificSynchronicCategory): SpecificSynchronicCategory {
    return categoriesById[ssc.id] ?? ssc
  }

  function visit(rawSsc: SpecificSynchronicCategory, isRoot: boolean): void {
    if (!rawSsc || visited.has(rawSsc.id)) {
      return
    }
    const ssc = resolveSsc(rawSsc)
    visited.add(ssc.id)

    const fullName = ssc.fullName || ssc.name
    const genericRef = genericByName[fullName]
    const abstractionType = normalizeAbstractionType(ssc.abstractionType)

    nodes.push({
      id: ssc.id,
      name: stripContextMarker(ssc.name || '(unnamed)'),
      fullName,
      color: ssc.color || undefined,
      note: ssc.note || undefined,
      abstractionType,
      criterion: ssc.criterion || undefined,
      descriptems: extractDescriptems(ssc),
      isRoot,
      isGeneric: false,
      errors: genericRef?.errors?.length ? [...genericRef.errors] : undefined,
      sourceId: ssc.id
    })

    if (isRoot) {
      rootIds.push(ssc.id)
    }

    const sortedChildren = [...(ssc.children ?? [])].sort(
      (a, b) => (a.childIndex ?? 0) - (b.childIndex ?? 0)
    )

    for (const child of sortedChildren) {
      edges.push({
        id: `${ssc.id}->${child.id}`,
        parentId: ssc.id,
        childId: child.id,
        abstractionType,
        hasConflict: Boolean(genericRef?.errors?.length)
      })
      visit(child, false)
    }
  }

  const rootCategories = [...(model.categories ?? [])].sort(
    (a, b) => (a.childIndex ?? 0) - (b.childIndex ?? 0)
  )

  for (const root of rootCategories) {
    visit(root, true)
  }

  return {
    title: options?.title ?? model.name ?? '',
    isGeneric: false,
    nodes,
    edges,
    rootIds
  }
}

/**
 * Convert uPMT's dynamically aggregated `GraphInfo` (from `store.getGenericSynchronicGraphs`)
 * into a neutral `SynchronicGraphData` DAG/forest.
 *
 * Handles multi-parent categories, partial roots, abstraction conflicts, cycles,
 * and optional filtering (e.g. hiding isolated singletons on huge corpora like STH-2S).
 */
export function buildGraphFromGenericGraphs(
  graphs: GraphInfo,
  options?: {
    title?: string
    descriptemsBySscId?: Record<string, Descriptem[]>
    hideSingletons?: boolean
    rootFilterName?: string | null
  }
): SynchronicGraphData {
  const byName = graphs?.byName ?? {}
  const allEntries = Object.values(byName)

  // Compute parent-child edge multiplicities across all active SSC instances
  const edgeCounts = new Map<string, number>()
  const parentNamesByChild = new Map<string, Set<string>>()
  const childNamesByParent = new Map<string, Set<string>>()

  // Build lookup of SSC id -> generic name
  const sscIdToName = new Map<string, string>()
  for (const gc of allEntries) {
    for (const ssc of gc.instances ?? []) {
      sscIdToName.set(ssc.id, gc.name)
    }
  }

  for (const gc of allEntries) {
    if (!childNamesByParent.has(gc.name)) {
      childNamesByParent.set(gc.name, new Set())
    }
    for (const childName of gc.childrenNames ?? []) {
      if (!byName[childName]) continue
      childNamesByParent.get(gc.name)!.add(childName)
      if (!parentNamesByChild.has(childName)) {
        parentNamesByChild.set(childName, new Set())
      }
      parentNamesByChild.get(childName)!.add(gc.name)
    }
    for (const ssc of gc.instances ?? []) {
      if (ssc.parentId) {
        const parentName = sscIdToName.get(ssc.parentId)
        if (parentName && byName[parentName]) {
          const key = `${parentName}::${gc.name}`
          edgeCounts.set(key, (edgeCounts.get(key) ?? 0) + 1)
        }
      }
    }
  }

  // Optional subtree filter around a chosen root category
  let includedNames: Set<string> | null = null
  if (options?.rootFilterName && byName[options.rootFilterName]) {
    includedNames = new Set<string>()
    const queue = [options.rootFilterName]
    while (queue.length > 0) {
      const curr = queue.shift()!
      if (includedNames.has(curr)) continue
      includedNames.add(curr)
      for (const ch of childNamesByParent.get(curr) ?? []) {
        if (!includedNames.has(ch)) {
          queue.push(ch)
        }
      }
    }
  }

  // Determine which nodes to include
  const selectedEntries: GenericCategory[] = allEntries.filter((gc) => {
    if (includedNames && !includedNames.has(gc.name)) {
      return false
    }
    if (options?.hideSingletons) {
      const hasChildren = (childNamesByParent.get(gc.name)?.size ?? 0) > 0
      const hasParents = (parentNamesByChild.get(gc.name)?.size ?? 0) > 0
      if (!hasChildren && !hasParents) {
        return false
      }
    }
    return true
  })

  const includedSet = new Set(selectedEntries.map((gc) => gc.name))

  // Identify roots: nodes with no included parent (or the explicit rootFilterName)
  const rootIds: string[] = []
  for (const gc of selectedEntries) {
    const parents = [...(parentNamesByChild.get(gc.name) ?? [])].filter((p) => includedSet.has(p))
    if (parents.length === 0 || gc.name === options?.rootFilterName) {
      rootIds.push(gc.name)
    }
  }
  // If a cycle component has no parentless root, pick its first member as entry root
  const reachable = new Set<string>()
  const markReachable = (name: string) => {
    if (reachable.has(name)) return
    reachable.add(name)
    for (const ch of childNamesByParent.get(name) ?? []) {
      if (includedSet.has(ch)) markReachable(ch)
    }
  }
  rootIds.forEach(markReachable)
  for (const gc of selectedEntries) {
    if (!reachable.has(gc.name)) {
      rootIds.push(gc.name)
      markReachable(gc.name)
    }
  }

  // Sort roots: larger subtrees first, then alphabetical
  rootIds.sort((a, b) => {
    const degA = childNamesByParent.get(a)?.size ?? 0
    const degB = childNamesByParent.get(b)?.size ?? 0
    if (degB !== degA) return degB - degA
    return a.localeCompare(b)
  })

  const nodes: SynchronicGraphNode[] = selectedEntries.map((gc) => {
    const descriptems: SynchronicDescriptemItem[] = []
    if (options?.descriptemsBySscId) {
      const seenTexts = new Set<string>()
      for (const ssc of gc.instances ?? []) {
        const list = options.descriptemsBySscId[ssc.id] ?? []
        for (const d of list) {
          const text = d.text?.trim()
          if (text && !seenTexts.has(text)) {
            seenTexts.add(text)
            descriptems.push({
              id: d.id,
              text,
              shortText: d.shorttext || text,
              interviewLabel: d.interview?.label || undefined
            })
          }
        }
      }
    }

    const firstCriterion = gc.instances?.find((i) => i.criterion?.trim())?.criterion

    return {
      id: gc.name,
      name: stripContextMarker(gc.name),
      fullName: gc.name,
      color: gc.color || undefined,
      abstractionType: normalizeAbstractionType(gc.abstractionType),
      criterion: firstCriterion || undefined,
      descriptems,
      isRoot: gc.isRoot || rootIds.includes(gc.name),
      isGeneric: true,
      instanceCount: gc.instances?.length ?? 0,
      errors: gc.errors?.length ? [...gc.errors] : undefined,
      sourceId: gc.name
    }
  })

  const edges: SynchronicGraphEdge[] = []
  for (const gc of selectedEntries) {
    const children = [...(childNamesByParent.get(gc.name) ?? [])]
      .filter((ch) => includedSet.has(ch))
      .sort((a, b) => a.localeCompare(b))
    const absType = normalizeAbstractionType(gc.abstractionType)
    const hasConflict = Boolean(gc.errors?.some((e) => e.toLowerCase().includes('abstraction')))

    for (const childName of children) {
      const count = edgeCounts.get(`${gc.name}::${childName}`) ?? 1
      edges.push({
        id: `${gc.name}->${childName}`,
        parentId: gc.name,
        childId: childName,
        abstractionType: absType,
        count,
        hasConflict
      })
    }
  }

  return {
    title: options?.title ?? '',
    isGeneric: true,
    nodes,
    edges,
    rootIds
  }
}
