import type SpecificSynchronicCategory from 'stores/models/specificsynchroniccategory'
import type SpecificSynchronicModel from 'stores/models/specificsynchronicmodel'
import { useProjectStore, type GenericCategory, type GraphInfo } from 'stores/projectStore'
import { useInterfaceStore } from 'stores/interface'
import { useHistory } from 'stores/plugins/piniaHistory'
import { useSynchronicCategoryFocus } from 'src/composables/useSynchronicCategoryFocus'

/**
 * Complete impact summary of recursively deleting a Generic Synchronic Category
 * and all of its descendant generic categories.
 */
export interface GenericSynchronicDeletionImpact {
  /** Distinct generic synchronic category names in the deleted subtree. */
  genericCategoryNames: string[]
  /** All SpecificSynchronicCategory instance IDs to be deleted. */
  specificCategoryIds: string[]
  /** Unique moment IDs impacted by the deletion. */
  momentIds: string[]
  /** Unique detached synchronic model IDs impacted by the deletion. */
  detachedModelIds: string[]
  /** Justification IDs attached to the deleted specific categories. */
  justificationIds: string[]
  /** Descriptem IDs attached to those justifications. */
  descriptemIds: string[]
}

/**
 * Recursively evaluates the full deletion impact of removing a generic
 * synchronic category together with all its child generic categories (and
 * every specific instance, justification, and descriptem beneath them).
 */
export function computeGenericSynchronicDeletionImpact (
  rootCategory: GenericCategory,
  genericGraphs: GraphInfo
): GenericSynchronicDeletionImpact {
  const store = useProjectStore()
  const repo = store.getRepo()

  const genericNames = new Set<string>()
  const sscIdSet = new Set<string>()

  function visitGeneric (cat: GenericCategory): void {
    if (!cat?.name || genericNames.has(cat.name)) return
    genericNames.add(cat.name)
    for (const ssc of cat.instances ?? []) {
      if (ssc?.id) sscIdSet.add(ssc.id)
    }
    for (const child of cat.children ?? []) {
      visitGeneric(child)
    }
  }
  visitGeneric(rootCategory)

  // Also include any descendant SpecificSynchronicCategories in Pinia ORM
  // whose parentId is inside sscIdSet so no orphaned SSC children remain.
  const allSscs: SpecificSynchronicCategory[] = repo.SpecificSynchronicCategory.get()
  let addedNested = true
  while (addedNested) {
    addedNested = false
    for (const ssc of allSscs) {
      if (ssc.parentId && sscIdSet.has(ssc.parentId) && !sscIdSet.has(ssc.id)) {
        sscIdSet.add(ssc.id)
        if (ssc.name) genericNames.add(ssc.name)
        addedNested = true
      }
    }
  }

  // Evaluate impacted moments and detached models
  const momentIdSet = new Set<string>()
  const detachedModelIdSet = new Set<string>()
  const allSsms: SpecificSynchronicModel[] = repo.SpecificSynchronicModel.get()
  const ssmById = new Map<string, SpecificSynchronicModel>(
    allSsms.map((ssm) => [ssm.id, ssm])
  )

  for (const sscId of sscIdSet) {
    const info = genericGraphs.instanceIdToContainerInfo[sscId]
    if (info?.momentId) {
      momentIdSet.add(info.momentId)
    }
    if (info?.detachedModelId) {
      detachedModelIdSet.add(info.detachedModelId)
    }
    if (!info) {
      const ssc = allSscs.find((c) => c.id === sscId)
      const ssm = ssc?.specificsynchronicmodelId
        ? ssmById.get(ssc.specificsynchronicmodelId)
        : undefined
      if (ssm?.momentId) momentIdSet.add(ssm.momentId)
      if (ssm?.detachedModelId) detachedModelIdSet.add(ssm.detachedModelId)
    }
  }

  // Evaluate impacted justifications and descriptems
  const justificationIdSet = new Set<string>()
  for (const j of repo.Justification.get()) {
    if (j.parentId && sscIdSet.has(j.parentId)) {
      justificationIdSet.add(j.id)
    }
  }

  const descriptemIdSet = new Set<string>()
  for (const d of repo.Descriptem.get()) {
    if (d.justificationId && justificationIdSet.has(d.justificationId)) {
      descriptemIdSet.add(d.id)
    }
  }

  return {
    genericCategoryNames: Array.from(genericNames),
    specificCategoryIds: Array.from(sscIdSet),
    momentIds: Array.from(momentIdSet),
    detachedModelIds: Array.from(detachedModelIdSet),
    justificationIds: Array.from(justificationIdSet),
    descriptemIds: Array.from(descriptemIdSet)
  }
}

/**
 * Atomically deletes all descriptems, justifications, and specific synchronic
 * category instances in `impact` inside a single `piniaHistory` transaction so
 * Undo/Redo restores the entire generic synchronic subtree in one step.
 */
export function deleteGenericSynchronicSubtreeAtomically (
  impact: GenericSynchronicDeletionImpact,
  rootLabel: string
): boolean {
  if (!impact.specificCategoryIds.length) return false

  const store = useProjectStore()
  const istore = useInterfaceStore()
  const history = useHistory()
  const repo = store.getRepo()
  const { focusedSscId, clearFocusedSynchronicCategory } = useSynchronicCategoryFocus()

  const deletedIdSet = new Set(impact.specificCategoryIds)
  const survivingParentIds = new Set<string>()
  for (const id of impact.specificCategoryIds) {
    const ssc = repo.SpecificSynchronicCategory.find(id)
    if (ssc?.parentId && !deletedIdSet.has(ssc.parentId)) {
      survivingParentIds.add(ssc.parentId)
    }
  }

  history.beginTransaction(`Delete generic synchronic subtree "${rootLabel}"`)
  try {
    for (const id of impact.descriptemIds) {
      repo.Descriptem.where('id', id).delete()
    }
    for (const id of impact.justificationIds) {
      repo.Justification.where('id', id).delete()
    }
    for (const id of impact.specificCategoryIds) {
      repo.SpecificSynchronicCategory.where('id', id).delete()
    }
    // Clear stale abstractionType/criterion on any surviving parent that became a leaf
    for (const parentId of survivingParentIds) {
      const remaining = repo.SpecificSynchronicCategory.where('parentId', parentId).get()
      if (remaining.length > 0) continue
      const parent = repo.SpecificSynchronicCategory.find(parentId)
      if (parent && (parent.abstractionType || parent.criterion)) {
        repo.SpecificSynchronicCategory.where('id', parentId).update({
          abstractionType: '',
          criterion: ''
        })
      }
    }
    history.commitTransaction()
    istore.setModified(true)
  } catch (err) {
    if (history.isTransactionOpen) {
      history.rollbackTransaction()
    }
    throw err
  }

  if (focusedSscId.value && impact.specificCategoryIds.includes(focusedSscId.value)) {
    clearFocusedSynchronicCategory()
  }
  if (
    istore.highlightedDescriptemId &&
    impact.descriptemIds.includes(istore.highlightedDescriptemId)
  ) {
    istore.highlightedDescriptemId = ''
  }

  return true
}
