/**
 * Atomic, undoable mutations on `SpecificSynchronicCategory` instances used to
 * organize and clean up the merged Generic Synchronic Model directly in the
 * underlying specific models (no detached models).
 *
 * Every operation wraps all Pinia ORM writes inside a single `piniaHistory`
 * transaction (`beginTransaction` / `commitTransaction`) so one Undo restores
 * the exact prior state across all affected interviews and moments.
 */

import { useProjectStore } from 'stores/projectStore'
import { useInterfaceStore } from 'stores/interface'
import { useHistory } from 'stores/plugins/piniaHistory'
import SpecificSynchronicCategory from 'stores/models/specificsynchroniccategory'

/**
 * Provides atomic, single-Undo reorganization operations on specific synchronic
 * categories.
 */
export function useSynchronicMutations () {
  const store = useProjectStore()
  const istore = useInterfaceStore()
  const history = useHistory()

  /**
   * Run `work` inside one atomic `piniaHistory` transaction and mark the
   * project as modified on success.
   */
  function runAtomic (label: string, work: () => void): void {
    history.beginTransaction(label)
    try {
      work()
      history.commitTransaction()
      istore.setModified(true)
    } catch (error) {
      if (history.isTransactionOpen) {
        history.rollbackTransaction()
      }
      throw error
    }
  }

  /**
   * Rename all specified SSC instances to `targetName` (which also merges two
   * generic categories when `targetName` matches an existing category).
   * When `targetColor` is provided (including `''` for default white), aligns
   * their color to prevent introducing a color conflict on merge.
   */
  function renameOrMergeInstances (
    instanceIds: string[],
    oldLabel: string,
    targetName: string,
    targetColor?: string
  ): boolean {
    const trimmed = targetName.trim()
    if (!trimmed || !instanceIds.length) return false

    const repo = store.getRepo()
    const normalizedColor =
      targetColor !== undefined
        ? (targetColor === '#ffffff' ? '' : targetColor)
        : undefined
    runAtomic(`Rename/merge "${oldLabel}" -> "${trimmed}"`, () => {
      for (const id of instanceIds) {
        const patch: Record<string, string> = { name: trimmed }
        if (normalizedColor !== undefined) {
          patch['color'] = normalizedColor
        }
        repo.SpecificSynchronicCategory.where('id', id).update(patch)
      }
    })
    return true
  }

  /**
   * Clear stale `abstractionType` and `criterion` on any parent SSCs that no
   * longer have children after a move or promotion.
   */
  function clearStaleLeafParents (parentIds: Iterable<string>): void {
    const repo = store.getRepo()
    for (const parentId of parentIds) {
      if (!parentId) continue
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
  }

  /**
   * Harmonize `abstractionType` (`''`, `'aggregation'`, or `'specialization'`)
   * across all specified internal SSC instances in one Undo step.
   * Any leaf instance (0 children) is defensively normalized to `''`.
   */
  function unifyAbstractionType (
    instanceIds: string[],
    categoryLabel: string,
    targetType: '' | 'aggregation' | 'specialization'
  ): boolean {
    if (!instanceIds.length) return false
    const repo = store.getRepo()
    const typeLabel = targetType || 'generic'
    runAtomic(`Unify abstraction type of "${categoryLabel}" to ${typeLabel}`, () => {
      for (const id of instanceIds) {
        const hasChildren = repo.SpecificSynchronicCategory.where('parentId', id).get().length > 0
        repo.SpecificSynchronicCategory.where('id', id).update({
          abstractionType: hasChildren ? targetType : ''
        })
      }
    })
    return true
  }

  /**
   * Toggle μPMT's trailing `/` context marker on all eligible SSC instances
   * (`valence` <-> `valence/`) in one Undo step.
   *
   * When enabling `/`, root instances (no parent) are intentionally skipped
   * because a root category has no parent to contextualize against (and adding
   * `/` on a root would make μPMT core's `qualifiedName` produce `name/null`).
   *
   * Returns `{ updatedCount, skippedRootCount }`.
   */
  function toggleContextualizeInstances (
    instances: Array<{ id: string; rawName: string; isRootInstance?: boolean }>,
    categoryLabel: string,
    enableSlash: boolean
  ): { updatedCount: number; skippedRootCount: number } {
    if (!instances.length) return { updatedCount: 0, skippedRootCount: 0 }
    const repo = store.getRepo()
    const marker = SpecificSynchronicCategory.CONTEXT_MARKER
    const actionLabel = enableSlash
      ? `Contextualize "${categoryLabel}" with "${marker}"`
      : `Remove "${marker}" context marker from "${categoryLabel}"`

    const updates: Array<{ id: string; next: string }> = []
    let skippedRootCount = 0
    for (const inst of instances) {
      if (enableSlash && inst.isRootInstance) {
        skippedRootCount++
        continue
      }
      const current = inst.rawName || ''
      let next = current
      if (enableSlash && !current.endsWith(marker)) {
        next = `${current}${marker}`
      } else if (!enableSlash && current.endsWith(marker)) {
        next = current.slice(0, -marker.length)
      }
      if (next !== current) {
        updates.push({ id: inst.id, next })
      }
    }
    if (!updates.length) return { updatedCount: 0, skippedRootCount }

    runAtomic(actionLabel, () => {
      for (const item of updates) {
        repo.SpecificSynchronicCategory.where('id', item.id).update({ name: item.next })
      }
    })
    return { updatedCount: updates.length, skippedRootCount }
  }

  /**
   * Harmonize the color of all specified SSC instances in one Undo step.
   */
  function unifyCategoryColor (
    instanceIds: string[],
    categoryLabel: string,
    color: string
  ): boolean {
    if (!instanceIds.length) return false
    const repo = store.getRepo()
    const normalized = color === '#ffffff' ? '' : color
    runAtomic(`Unify color of "${categoryLabel}"`, () => {
      for (const id of instanceIds) {
        repo.SpecificSynchronicCategory.where('id', id).update({ color: normalized })
      }
    })
    return true
  }

  /**
   * Promote non-root SSC instances to top-level roots of their respective
   * `SpecificSynchronicModel` (detaching them from their current parent SSC)
   * in one atomic Undo step. Strips any trailing `/` context marker since a
   * root category has no parent to contextualize against.
   */
  function promoteInstancesToRoot (
    instances: Array<{ id: string; specificSynchronicModelId: string; rawName?: string }>,
    categoryLabel: string
  ): boolean {
    const valid = instances.filter((i) => i.id && i.specificSynchronicModelId)
    if (!valid.length) return false

    const repo = store.getRepo()
    const marker = SpecificSynchronicCategory.CONTEXT_MARKER
    const formerParentIds = new Set<string>()
    for (const item of valid) {
      const cur = repo.SpecificSynchronicCategory.find(item.id)
      if (cur?.parentId) formerParentIds.add(cur.parentId)
    }
    runAtomic(`Promote "${categoryLabel}" to root`, () => {
      for (const item of valid) {
        const patch: Record<string, string | null> = {
          parentId: null,
          specificsynchronicmodelId: item.specificSynchronicModelId
        }
        if (item.rawName && item.rawName.endsWith(marker)) {
          patch['name'] = item.rawName.slice(0, -marker.length)
        }
        repo.SpecificSynchronicCategory.where('id', item.id).update(patch)
      }
      clearStaleLeafParents(formerParentIds)
    })
    return true
  }

  /**
   * Reparent (or wrap) the specified SSC instances under `targetParentName`
   * within each instance's own `SpecificSynchronicModel` (no detached model):
   * - If a category named `targetParentName` already exists in that moment's
   *   model (and is not the instance itself or one of its descendants), attach
   *   the instance directly under it.
   * - Otherwise, create a new root SSC named `targetParentName` inside that
   *   moment's model (inheriting `parentAbstractionType` and `parentColor` if
   *   provided) and attach the instance under it.
   */
  function reparentInstancesUnderCategory (
    instances: Array<{
      id: string
      specificSynchronicModelId: string
      interviewId: string
    }>,
    categoryLabel: string,
    targetParentName: string,
    projectId: string,
    parentAbstractionType: '' | 'aggregation' | 'specialization' = '',
    parentColor = ''
  ): boolean {
    const trimmedParent = targetParentName.trim()
    if (!trimmedParent || !instances.length) return false

    const repo = store.getRepo()

    // Group target instances by their owning SpecificSynchronicModel
    const byModel = new Map<string, typeof instances>()
    for (const inst of instances) {
      if (!inst.specificSynchronicModelId) continue
      const list = byModel.get(inst.specificSynchronicModelId)
      if (list) list.push(inst)
      else byModel.set(inst.specificSynchronicModelId, [inst])
    }
    if (!byModel.size) return false

    runAtomic(`Group "${categoryLabel}" under "${trimmedParent}"`, () => {
      for (const [modelId, modelInsts] of byModel.entries()) {
        const modelCategories = store.getSpecificSynchronicCategoriesByModel(modelId)
        const movingIds = new Set(modelInsts.map((m) => m.id))

        // Build descendant check to prevent creating an immediate self-cycle
        const childrenById = new Map<string, string[]>()
        for (const cat of modelCategories) {
          if (cat.parentId) {
            const list = childrenById.get(cat.parentId)
            if (list) list.push(cat.id)
            else childrenById.set(cat.parentId, [cat.id])
          }
        }
        const forbiddenParentIds = new Set<string>(movingIds)
        const stack = Array.from(movingIds)
        while (stack.length) {
          const cur = stack.pop()!
          for (const chId of childrenById.get(cur) ?? []) {
            if (!forbiddenParentIds.has(chId)) {
              forbiddenParentIds.add(chId)
              stack.push(chId)
            }
          }
        }

        // Skip instances already directly attached to a parent named `trimmedParent`
        const byId = new Map(modelCategories.map((c) => [c.id, c]))
        const instancesToMove = modelInsts.filter((inst) => {
          const current = byId.get(inst.id)
          const curParent = current?.parentId ? byId.get(current.parentId) : null
          return curParent?.name !== trimmedParent
        })
        if (!instancesToMove.length) continue

        // Reuse existing parent in this model ONLY if it is unambiguous (exactly 1 valid match);
        // if multiple nodes share `trimmedParent` in the same moment, create a clean root wrapper.
        const validParents = modelCategories.filter(
          (cat) => cat.name === trimmedParent && !forbiddenParentIds.has(cat.id)
        )
        let parentSsc = validParents.length === 1 ? validParents[0] : undefined

        if (!parentSsc) {
          const interviewId = instancesToMove[0]?.interviewId ?? ''
          const rootCount = modelCategories.filter((c) => Boolean(c.specificsynchronicmodelId)).length
          parentSsc = repo.SpecificSynchronicCategory.save({
            name: trimmedParent,
            projectId,
            interviewId,
            abstractionType: parentAbstractionType,
            color: parentColor === '#ffffff' ? '' : parentColor,
            childIndex: rootCount,
            specificsynchronicmodelId: modelId,
            parentId: null,
            justification: {
              name: '',
              descriptems: []
            }
          })
        }

        const formerParentIds = new Set<string>()
        for (const inst of instancesToMove) {
          const cur = byId.get(inst.id)
          if (cur?.parentId) formerParentIds.add(cur.parentId)
          repo.SpecificSynchronicCategory.where('id', inst.id).update({
            parentId: parentSsc.id,
            specificsynchronicmodelId: null
          })
        }
        clearStaleLeafParents(formerParentIds)
      }
    })
    return true
  }

  /**
   * Delete all specified SSC instances across their specific synchronic models
   * in one atomic Undo step. Any direct children of a deleted instance are
   * safely re-attached to its parent (or promoted to model root if it had no
   * parent), matching μPMT's native `deleteSpecificSynchronicCategory(id, false)`.
   */
  function deleteCategoryInstances (
    instanceIds: string[],
    categoryLabel: string
  ): boolean {
    if (!instanceIds.length) return false
    const repo = store.getRepo()
    runAtomic(`Delete category "${categoryLabel}"`, () => {
      for (const id of instanceIds) {
        const cat = store.getSpecificSynchronicCategory(id)
        if (!cat) continue
        for (const child of cat.children) {
          repo.SpecificSynchronicCategory.where('id', child.id).update({
            parentId: cat.parentId || null,
            specificsynchronicmodelId: cat.specificsynchronicmodelId || null
          })
        }
        repo.SpecificSynchronicCategory.where('id', id).delete()
      }
    })
    return true
  }

  return {
    renameOrMergeInstances,
    unifyAbstractionType,
    toggleContextualizeInstances,
    unifyCategoryColor,
    promoteInstancesToRoot,
    reparentInstancesUnderCategory,
    deleteCategoryInstances
  }
}
