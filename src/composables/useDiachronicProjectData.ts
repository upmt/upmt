/**
 * Reactive composable wiring μPMT's Pinia ORM `useProjectStore` to the pure
 * diachronic analysis utilities.
 *
 * Extracts interviews, ordered moment hierarchies, descriptems (verbatims),
 * Generic Diachronic Categories (GDC), and the merged Generic Synchronic
 * Category tree directly from live store state (zero hardcoded data).
 */

import { computed, ref, watch, type Ref } from 'vue'
import { useProjectStore, type GenericCategory } from 'stores/projectStore'
import { useHistory } from 'stores/plugins/piniaHistory'
import type Moment from 'stores/models/moment'
import type SpecificSynchronicCategory from 'stores/models/specificsynchroniccategory'
import type Descriptem from 'stores/models/descriptem'
import { buildGdcTree, getGdcVisualMeta, type RawGdcInput } from 'src/utils/diachronic/gdcTree'
import type {
  GdcNode,
  GdcVisualMeta,
  GenericSynchronicTreeNode,
  MiniSyncBranch,
  ParsedDescriptem,
  ParsedInterview,
  ParsedInterviewSummary,
  ParsedMacroMoment,
  ParsedMoment,
  ParsedSynchronicCategory
} from 'src/utils/diachronic/types'

/**
 * Extract verbatim descriptems from a justification's descriptem list using
 * the parent interview's transcript text.
 */
function extractDescriptems (
  descriptems: Descriptem[] | undefined,
  interviewText: string
): ParsedDescriptem[] {
  if (!descriptems || !descriptems.length) return []
  return descriptems.map((d) => {
    const sliced = interviewText
      ? interviewText.slice(d.startIndex, d.endIndex).trim()
      : ''
    const resolvedText = sliced || (d.text && !/^\[\d+-\d+\]$/.test(d.text) ? d.text.trim() : '')
    return {
      id: d.id,
      startIndex: d.startIndex,
      endIndex: d.endIndex,
      text: resolvedText || interviewText.slice(d.startIndex, d.endIndex).trim() || d.text
    }
  })
}

/**
 * Convert `store.getGenericSynchronicGraphs(projectId).categories` into a
 * cycle-safe `GenericSynchronicTreeNode[]` hierarchy for the matrix view.
 */
function buildGenericSynchronicTree (
  rootCategories: GenericCategory[]
): GenericSynchronicTreeNode[] {
  function convert (
    gc: GenericCategory,
    ancestors: Set<string>
  ): GenericSynchronicTreeNode {
    const nextAncestors = new Set(ancestors)
    nextAncestors.add(gc.name)
    const children: GenericSynchronicTreeNode[] = []
    for (const ch of gc.children || []) {
      if (!nextAncestors.has(ch.name)) {
        children.push(convert(ch, nextAncestors))
      }
    }
    return {
      name: gc.name,
      abstractionType: gc.abstractionType || '',
      color: gc.color || '',
      children
    }
  }

  return rootCategories.map((root) => convert(root, new Set<string>()))
}

/**
 * Build a compact short tag (e.g. `I1`, `I2`) for an interview used inside
 * tight graph nodes and matrix badges.
 */
function makeInterviewShortLabel (name: string, index: number): string {
  const numMatch = name.match(/(\d+)\s*$/)
  if (numMatch && numMatch[1]) {
    return `I${numMatch[1]}`
  }
  return `I${index + 1}`
}

/**
 * Collect all Generic Diachronic Categories belonging to `projectId` by
 * traversing `project.modelfolder` (matching μPMT's `ModelFolderRepresentation`
 * hierarchy, which includes categories added via `store.addGenericDiachronicCategory`
 * that do not populate `projectId`) and merging with any direct `projectId` records.
 */
export function collectProjectGdcRecords (
  store: ReturnType<typeof useProjectStore>,
  projectId: string
): RawGdcInput[] {
  if (!projectId) return []
  const repo = store.getRepo()
  const byId = new Map<string, RawGdcInput>()

  // Load all folders and GDCs via query().get() so Pinia ORM always reflects
  // restored piniaHistory snapshots (Undo/Redo) immediately.
  const allFolders = repo.ModelFolder.get()
  const allGdcs = repo.GenericDiachronicCategory.get()

  const subFoldersByParent = new Map<string, string[]>()
  for (const f of allFolders) {
    if (f.parentId) {
      const list = subFoldersByParent.get(f.parentId)
      if (list) list.push(f.id)
      else subFoldersByParent.set(f.parentId, [f.id])
    }
  }

  const gdcsByFolder = new Map<string, typeof allGdcs>()
  const gdcsByParent = new Map<string, typeof allGdcs>()
  for (const g of allGdcs) {
    if (g.modelfolderId) {
      const list = gdcsByFolder.get(g.modelfolderId)
      if (list) list.push(g)
      else gdcsByFolder.set(g.modelfolderId, [g])
    }
    if (g.parentId) {
      const list = gdcsByParent.get(g.parentId)
      if (list) list.push(g)
      else gdcsByParent.set(g.parentId, [g])
    }
  }

  const visitedFolders = new Set<string>()
  const visitedGdcs = new Set<string>()

  function visitGdc (g: (typeof allGdcs)[number]): void {
    if (!g.id || visitedGdcs.has(g.id)) return
    visitedGdcs.add(g.id)
    const live = store.getGenericDiachronicCategory(g.id)
    byId.set(g.id, {
      id: g.id,
      name: live?.name ?? g.name,
      color: live?.color ?? g.color,
      parentId: (live?.parentId ?? g.parentId) || null
    })
    for (const child of gdcsByParent.get(g.id) ?? []) {
      visitGdc(child)
    }
  }

  function visitFolder (folderId: string): void {
    if (!folderId || visitedFolders.has(folderId)) return
    visitedFolders.add(folderId)
    for (const gdc of gdcsByFolder.get(folderId) ?? []) {
      visitGdc(gdc)
    }
    for (const subId of subFoldersByParent.get(folderId) ?? []) {
      visitFolder(subId)
    }
  }

  const project = store.getProject(projectId)
  if (project?.modelfolder?.id) {
    visitFolder(project.modelfolder.id)
  }

  // Also include any records linked directly by projectId (deduplicated)
  for (const g of allGdcs) {
    if (g.projectId === projectId && !byId.has(g.id)) {
      const live = store.getGenericDiachronicCategory(g.id)
      byId.set(g.id, {
        id: g.id,
        name: live?.name ?? g.name,
        color: live?.color ?? g.color,
        parentId: (live?.parentId ?? g.parentId) || null
      })
    }
  }

  return Array.from(byId.values())
}

/**
 * Reactive data provider shared by all three generic diachronic views.
 */
export function useDiachronicProjectData (projectId: Ref<string>) {
  const store = useProjectStore()
  const history = useHistory()
  const historyRevision = ref(0)

  watch(
    () => [history.undoStack.length, history.redoStack.length],
    () => {
      historyRevision.value += 1
    },
    { flush: 'post' }
  )

  const project = computed(() => {
    if (!projectId.value) return null
    store.activateProject(projectId.value)
    return store.getProject(projectId.value)
  })

  const rootFolderName = computed(() => project.value?.modelfolder?.name || 'Model')

  // 1. Generic Diachronic Categories hierarchy (read-only via modelfolder + store.getRepo())
  const gdcHierarchy = computed(() => {
    void historyRevision.value
    if (!projectId.value) {
      return buildGdcTree([])
    }
    return buildGdcTree(collectProjectGdcRecords(store, projectId.value))
  })

  const gdcMap = computed(() => gdcHierarchy.value.map)
  const gdcRoots = computed(() => gdcHierarchy.value.roots)
  const gdcPreOrderIndex = computed(() => gdcHierarchy.value.preOrderIndex)
  const gdcMaxDepth = computed(() => Math.max(1, gdcHierarchy.value.maxDepth))

  function getGdcMeta (gdcId: string | null | undefined): GdcVisualMeta {
    return getGdcVisualMeta(gdcId, gdcMap.value)
  }

  // 2. Merged Generic Synchronic Category tree (from store.getGenericSynchronicGraphs)
  const genericSynchronicTree = computed<GenericSynchronicTreeNode[]>(() => {
    if (!projectId.value) return []
    const graphInfo = store.getGenericSynchronicGraphs(projectId.value)
    return buildGenericSynchronicTree(graphInfo.categories || [])
  })

  // 3. Parsed interviews with ordered moment sequences, descriptems, GDCs, and synchronic trees
  const parsedInterviews = computed<ParsedInterview[]>(() => {
    void historyRevision.value
    if (!projectId.value) return []
    const repo = store.getRepo()
    const interviews = store.getInterviewsByProject(projectId.value)
    const allMoments = repo.Moment
      .where('projectId', projectId.value)
      .with('genericdiachroniccategories')
      .with('justification', (qj) =>
        qj.with('descriptems', (qd) => qd.orderBy('startIndex'))
      )
      .with('specificsynchronicmodel')
      .orderBy('childIndex')
      .get()
    const allSscs = repo.SpecificSynchronicCategory
      .where('projectId', projectId.value)
      .with('parent')
      .with('justification', (qj) =>
        qj.with('descriptems', (qd) => qd.orderBy('startIndex'))
      )
      .get()

    // Index moments by parentId and by analysisId for O(1) tree assembly
    const momentsByParent: Record<string, Moment[]> = {}
    const rootMomentByAnalysis: Record<string, Moment> = {}
    for (const m of allMoments) {
      if (m.parentId) {
        if (!momentsByParent[m.parentId]) momentsByParent[m.parentId] = []
        momentsByParent[m.parentId]!.push(m)
      } else if (m.analysisId) {
        rootMomentByAnalysis[m.analysisId] = m
      }
    }
    for (const list of Object.values(momentsByParent)) {
      list.sort((a, b) => (a.childIndex ?? 0) - (b.childIndex ?? 0))
    }

    // Index SSCs by parentId and by specificsynchronicmodelId for O(1) tree assembly
    const sscByParent: Record<string, SpecificSynchronicCategory[]> = {}
    const rootSscByModel: Record<string, SpecificSynchronicCategory[]> = {}
    for (const ssc of allSscs) {
      if (ssc.parentId) {
        if (!sscByParent[ssc.parentId]) sscByParent[ssc.parentId] = []
        sscByParent[ssc.parentId]!.push(ssc)
      }
      if (ssc.specificsynchronicmodelId) {
        if (!rootSscByModel[ssc.specificsynchronicmodelId]) {
          rootSscByModel[ssc.specificsynchronicmodelId] = []
        }
        rootSscByModel[ssc.specificsynchronicmodelId]!.push(ssc)
      }
    }
    for (const list of Object.values(sscByParent)) {
      list.sort((a, b) => (a.childIndex ?? 0) - (b.childIndex ?? 0))
    }
    for (const list of Object.values(rootSscByModel)) {
      list.sort((a, b) => (a.childIndex ?? 0) - (b.childIndex ?? 0))
    }

    return interviews.map((interview, intIdx) => {
      const interviewText = interview.text || ''
      const shortLabel = makeInterviewShortLabel(interview.name || interview.label, intIdx)
      const summary: ParsedInterviewSummary = {
        id: interview.id,
        name: interview.name || interview.label,
        label: interview.label,
        shortLabel,
        participantName: interview.participantName || '',
        date: interview.date || '',
        color: interview.color || '',
        isActive: interview.isActive
      }

      function extractSynchronicFlat (
        roots: SpecificSynchronicCategory[],
        path: string[] = [],
        visited = new Set<string>()
      ): ParsedSynchronicCategory[] {
        const out: ParsedSynchronicCategory[] = []
        for (const ssc of roots) {
          if (visited.has(ssc.id)) continue
          visited.add(ssc.id)
          const qualifiedName = ssc.fullName || ssc.name
          const curPath = [...path, qualifiedName]
          out.push({
            id: ssc.id,
            name: qualifiedName,
            abstractionType: ssc.abstractionType || '',
            path: curPath,
            descriptems: extractDescriptems(ssc.justification?.descriptems, interviewText)
          })
          const kids = sscByParent[ssc.id] || []
          if (kids.length) {
            out.push(...extractSynchronicFlat(kids, curPath, visited))
          }
        }
        return out
      }

      function buildMiniSyncTree (roots: SpecificSynchronicCategory[]): MiniSyncBranch[] {
        const branches: MiniSyncBranch[] = []
        for (const rootCat of roots) {
          const dims = sscByParent[rootCat.id] || []
          if (!dims.length) {
            branches.push({
              root: rootCat.name,
              dimension: rootCat.name,
              leaves: [rootCat.name]
            })
            continue
          }
          for (const dimCat of dims) {
            const leafCats = sscByParent[dimCat.id] || []
            const leaves = leafCats.map((l) => l.name)
            branches.push({
              root: rootCat.name,
              dimension: dimCat.name,
              leaves: leaves.length ? leaves : [dimCat.name]
            })
          }
        }
        return branches
      }

      function parseMoment (
        m: Moment,
        parentGdc: GdcNode | null,
        visited = new Set<string>()
      ): ParsedMoment {
        visited.add(m.id)
        const rawGdc = m.genericdiachroniccategories?.[0] || null
        const resolvedGdc = rawGdc ? (gdcMap.value[rawGdc.id] ?? null) : null
        const ssmId = m.specificsynchronicmodel?.id || ''
        const rootSscs = ssmId ? (rootSscByModel[ssmId] || []) : []

        const synchronicFlat = extractSynchronicFlat(rootSscs)
        const synchronicTree = buildMiniSyncTree(rootSscs)
        const rawChildren = (momentsByParent[m.id] || []).filter((ch) => !visited.has(ch.id))
        const children = rawChildren.map((ch) =>
          parseMoment(ch, resolvedGdc || parentGdc, new Set(visited))
        )
        const synchronicLeaves = synchronicFlat
          .filter((s) => s.path.length >= 3)
          .map((s) => s.name)

        return {
          id: m.id,
          name: (m.name || '').trim(),
          color: m.color || '',
          isTransitional: Boolean(m.isTransitional),
          childIndex: m.childIndex ?? 0,
          interviewId: interview.id,
          interviewName: summary.name,
          interviewShort: shortLabel,
          participantName: summary.participantName,
          descriptems: extractDescriptems(m.justification?.descriptems, interviewText),
          gdc: resolvedGdc,
          inheritedGdc: resolvedGdc || parentGdc,
          synchronicTree,
          synchronicCategoriesFlat: synchronicFlat,
          synchronicLeaves,
          children
        }
      }

      const rootMoment = interview.analysis?.id
        ? rootMomentByAnalysis[interview.analysis.id]
        : undefined
      const rootChildren = rootMoment ? (momentsByParent[rootMoment.id] || []) : []

      // Standard μPMT convention: a single macro-moment under rootMoment wraps the episode sequence
      let macroRaw: Moment | undefined = rootMoment
      let sequenceRaw: Moment[] = rootChildren
      if (rootChildren.length === 1) {
        const singleChild = rootChildren[0]!
        const grandChildren = momentsByParent[singleChild.id] || []
        if (grandChildren.length > 0) {
          macroRaw = singleChild
          sequenceRaw = grandChildren
        }
      }

      const macroMoment: ParsedMacroMoment = macroRaw
        ? {
            id: macroRaw.id,
            name: macroRaw.name || summary.name,
            descriptems: extractDescriptems(macroRaw.justification?.descriptems, interviewText)
          }
        : { id: 'root', name: summary.name, descriptems: [] }

      const sequenceMoments = sequenceRaw.map((m) => parseMoment(m, null))

      const allMomentsFlat: ParsedMoment[] = []
      function collectFlat (m: ParsedMoment): void {
        allMomentsFlat.push(m)
        for (const ch of m.children) {
          collectFlat(ch)
        }
      }
      for (const sm of sequenceMoments) {
        collectFlat(sm)
      }

      return {
        interview: summary,
        macroMoment,
        sequenceMoments,
        allMomentsFlat
      }
    })
  })

  // 4. Active interview filter state (defaults to all interviews in the project)
  const activeInterviewIds = ref<string[]>([])

  watch(
    () => parsedInterviews.value.map((pi) => pi.interview.id),
    (ids) => {
      if (!activeInterviewIds.value.length) {
        activeInterviewIds.value = [...ids]
      } else {
        const valid = activeInterviewIds.value.filter((id) => ids.includes(id))
        activeInterviewIds.value = valid.length ? valid : [...ids]
      }
    },
    { immediate: true }
  )

  function toggleInterviewFilter (interviewId: string): void {
    const idx = activeInterviewIds.value.indexOf(interviewId)
    if (idx > -1) {
      if (activeInterviewIds.value.length > 1) {
        activeInterviewIds.value.splice(idx, 1)
      }
    } else {
      activeInterviewIds.value.push(interviewId)
    }
  }

  function resetInterviewFilters (): void {
    activeInterviewIds.value = parsedInterviews.value.map((pi) => pi.interview.id)
  }

  const activeParsedInterviews = computed(() =>
    parsedInterviews.value.filter((pi) => activeInterviewIds.value.includes(pi.interview.id))
  )

  return {
    project,
    rootFolderName,
    gdcMap,
    gdcRoots,
    gdcPreOrderIndex,
    gdcMaxDepth,
    getGdcMeta,
    genericSynchronicTree,
    parsedInterviews,
    activeInterviewIds,
    activeParsedInterviews,
    toggleInterviewFilter,
    resetInterviewFilters
  }
}
