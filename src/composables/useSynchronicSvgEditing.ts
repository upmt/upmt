/**
 * Composable encapsulating all Specific Synchronic Model editing actions for
 * the generic SVG graph components.
 *
 * Every data mutation goes strictly through `useProjectStore()` actions so
 * uPMT's native Pinia history (Undo / Redo) works out of the box and stays
 * 100% consistent across all original and new views.
 */

import type { ComputedRef, Ref } from 'vue'
import { useProjectStore } from 'stores/projectStore'
import type { GraphInfo } from 'stores/projectStore'
import { useInterfaceStore } from 'stores/interface'
import { useHistory } from 'stores/plugins/piniaHistory'
import SpecificSynchronicCategory from 'stores/models/specificsynchroniccategory'
import { stripContextFromName } from 'components/util'
import type { SynchronicAbstractionType } from 'src/utils/synchronicGraph/types'

export interface ProposedChildOption {
  label: string
  name: string
}

export function useSynchronicSvgEditing(
  projectId: Ref<string> | ComputedRef<string>,
  activeModelId: Ref<string | null> | ComputedRef<string | null>,
  genericGraphs: Ref<GraphInfo | null> | ComputedRef<GraphInfo | null>
) {
  const store = useProjectStore()
  const istore = useInterfaceStore()
  const history = useHistory()

  /**
   * Wrap every Pinia-ORM write inside one atomic `piniaHistory` transaction so
   * a single Undo cleanly restores the exact prior state (including note,
   * parentId, specificsynchronicmodelId, color, criterion, and created nodes).
   */
  function runAtomic(label: string, work: () => void): void {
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

  function getCategory(categoryId: string): SpecificSynchronicCategory | null {
    return store.getSpecificSynchronicCategory(categoryId)
  }

  /**
   * Compute suggested child category names from `genericGraphs` not yet present
   * under `categoryId` (same logic as `SpecificSynchronicCategoryRepresentation.vue`).
   */
  function getProposedChildren(categoryId: string): ProposedChildOption[] {
    const cat = getCategory(categoryId)
    if (!cat || !genericGraphs.value) {
      return []
    }
    const genericEl = genericGraphs.value.byName[cat.fullName]
    if (!genericEl?.childrenNames) {
      return []
    }
    const existing = new Set((cat.children ?? []).map((ch) => ch.fullName))
    const suggestions: string[] = []
    for (const childFullName of genericEl.childrenNames) {
      if (!existing.has(childFullName)) {
        suggestions.push(childFullName)
      }
    }
    suggestions.sort((a, b) => a.localeCompare(b))
    return suggestions.map((fullName) => ({
      label: fullName,
      name: stripContextFromName(fullName)
    }))
  }

  /**
   * Compute suggested parent category names from `genericGraphs` where any
   * generic category has `cat.fullName` (or `cat.name`) as a known child.
   */
  function getProposedParents(categoryId: string): ProposedChildOption[] {
    const cat = getCategory(categoryId)
    if (!cat || !genericGraphs.value) return []
    const targetFull = cat.fullName
    const targetBare = cat.name
    const parents: string[] = []
    for (const gc of Object.values(genericGraphs.value.byName)) {
      if (gc.name === targetFull || gc.name === targetBare) continue
      if (gc.childrenNames?.has(targetFull) || gc.childrenNames?.has(targetBare)) {
        parents.push(gc.name)
      }
    }
    parents.sort((a, b) => a.localeCompare(b))
    return parents.map((fullName) => ({
      label: fullName,
      name: stripContextFromName(fullName)
    }))
  }

  /** Return all known generic category names for autocomplete when renaming. */
  function getKnownCategoryNames(): string[] {
    if (!genericGraphs.value) return []
    return Object.keys(genericGraphs.value.byName)
      .map((full) => stripContextFromName(full))
      .filter((v, i, arr) => Boolean(v) && arr.indexOf(v) === i)
      .sort((a, b) => a.localeCompare(b))
  }

  /**
   * Clear stale `abstractionType` and `criterion` on any parent SSC that no
   * longer has any children, preventing leaf-with-abstractionType residues.
   */
  function clearStaleLeafRelationFields(parentId: string | null | undefined): void {
    if (!parentId) return
    const repo = store.getRepo()
    const remainingChildren = repo.SpecificSynchronicCategory.where('parentId', parentId).get()
    if (remainingChildren.length > 0) return
    const parent = getCategory(parentId)
    if (parent && (parent.abstractionType || parent.criterion)) {
      repo.SpecificSynchronicCategory.where('id', parentId).update({
        abstractionType: '',
        criterion: ''
      })
    }
  }

  /** Create a new root category in the active specific synchronic model (always a leaf -> empty abstractionType). */
  function createRootCategory(name = ''): void {
    const modelId = activeModelId.value
    if (!modelId) return
    const finalName = name.trim() || istore.newSSCId()
    runAtomic(`Add root category "${finalName}"`, () => {
      store.addSpecificSynchronicCategory(
        finalName,
        modelId,
        `inmodel:${modelId}`,
        null,
        ''
      )
    })
  }

  /** Create a new child category under `parentId` (child starts as a leaf -> empty abstractionType). */
  function createChildCategory(parentId: string, name = ''): void {
    const parent = getCategory(parentId)
    if (!parent) return
    const finalName = name.trim() || istore.newSSCId()
    runAtomic(`Add child "${finalName}" under "${parent.name}"`, () => {
      store.addSpecificSynchronicCategory(
        finalName,
        parent.specificsynchronicmodelId || activeModelId.value || '',
        `in:${parentId}`,
        null,
        ''
      )
    })
  }

  /**
   * Wrap an existing root category under a newly created parent category in
   * one atomic Undoable transaction (avoids nested `beginTransaction` in
   * `store.addSpecificSynchronicCategory('before:...')`).
   */
  function createParentCategory(categoryId: string, name = ''): void {
    const cat = getCategory(categoryId)
    const modelId = cat?.specificsynchronicmodelId || activeModelId.value
    if (!cat || !modelId || cat.parentId) return
    const finalName = name.trim() || istore.newSSCId()
    const genericInfo = genericGraphs.value?.byName[finalName]
    const abstractionType =
      genericInfo?.abstractionType === 'aggregation' || genericInfo?.abstractionType === 'specialization'
        ? genericInfo.abstractionType
        : ''
    const repo = store.getRepo()
    runAtomic(`Create parent "${finalName}" for "${cat.name}"`, () => {
      const created = repo.SpecificSynchronicCategory.save({
        name: finalName,
        projectId: projectId.value,
        specificsynchronicmodelId: modelId,
        parentId: null,
        childIndex: cat.childIndex ?? 0,
        abstractionType,
        interviewId: cat.interviewId || '',
        justification: {
          name: '',
          descriptems: []
        }
      })
      store.updateSpecificSynchronicCategory(cat.id, {
        specificsynchronicmodelId: null,
        parentId: created.id
      })
    })
  }

  /** Rename a specific synchronic category (propagating known abstractionType only if non-leaf). */
  function renameCategory(categoryId: string, nextName: string): void {
    const cat = getCategory(categoryId)
    const trimmed = nextName.trim()
    if (!cat || !trimmed || trimmed === cat.name) return
    const hasChildren = (cat.children?.length ?? 0) > 0
    const fullName = cat.qualifiedName(trimmed)
    const genericSource = genericGraphs.value?.byName[fullName]
    const abstractionType = hasChildren
      ? (genericSource?.abstractionType || cat.abstractionType || '')
      : ''
    runAtomic(`Rename "${cat.name}" to "${trimmed}"`, () => {
      store.updateSpecificSynchronicCategory(categoryId, {
        name: trimmed,
        abstractionType
      })
    })
  }

  /** Update a category's abstraction type (`''` | `'aggregation'` | `'specialization'`). Ignored on leaves. */
  function setAbstractionType(categoryId: string, abstractionType: SynchronicAbstractionType): void {
    const cat = getCategory(categoryId)
    if (!cat || (cat.children?.length ?? 0) === 0) return
    const normalized = abstractionType === 'generic' ? '' : abstractionType
    runAtomic(`Set abstraction type on "${cat.name}"`, () => {
      store.updateSpecificSynchronicCategory(categoryId, { abstractionType: normalized })
    })
  }

  /** Update a category's grouping criterion. Ignored on leaves. */
  function setCriterion(categoryId: string, criterion: string): void {
    const cat = getCategory(categoryId)
    if (!cat || (cat.children?.length ?? 0) === 0) return
    runAtomic(`Update criterion on "${cat.name}"`, () => {
      store.updateSpecificSynchronicCategory(categoryId, { criterion })
    })
  }

  /** Update a category's note. */
  function setNote(categoryId: string, note: string): void {
    const cat = getCategory(categoryId)
    runAtomic(`Update note on "${cat?.name ?? categoryId}"`, () => {
      store.updateSpecificSynchronicCategory(categoryId, { note })
    })
  }

  /** Update color across all categories sharing the same name in the project. */
  function setCategoryColor(categoryId: string, color: string): void {
    const cat = getCategory(categoryId)
    if (!cat) return
    runAtomic(`Update color on "${cat.name}"`, () => {
      store.updateSynchronicCategoryColor(projectId.value, cat.name, color)
    })
  }

  /**
   * Toggle the trailing `/` contextualized consistency marker on a category name.
   * Refuses adding `/` on a root category (no parent to contextualize against).
   */
  function toggleContextualized(categoryId: string): void {
    const cat = getCategory(categoryId)
    if (!cat) return
    const marker = SpecificSynchronicCategory.CONTEXT_MARKER
    const isContextualized = cat.name.endsWith(marker)
    if (!isContextualized && !cat.parentId) return
    const nextName = isContextualized
      ? cat.name.slice(0, -marker.length)
      : `${cat.name}${marker}`
    renameCategory(categoryId, nextName)
  }

  /**
   * Delete a category (optionally keeping its children by reattaching them),
   * and clear stale `abstractionType`/`criterion` if its former parent becomes a leaf.
   */
  function deleteCategory(categoryId: string, withChildren: boolean): void {
    const oldParentId = getCategory(categoryId)?.parentId ?? null
    store.deleteSpecificSynchronicCategory(categoryId, withChildren)
    clearStaleLeafRelationFields(oldParentId)
    istore.setModified(true)
  }

  /** Check whether `possibleDescendantId` is inside `ancestorId`'s subtree. */
  function isDescendantOf(possibleDescendantId: string, ancestorId: string): boolean {
    let cursor = getCategory(possibleDescendantId)
    const visited = new Set<string>()
    while (cursor?.parentId) {
      if (cursor.parentId === ancestorId) return true
      if (visited.has(cursor.parentId)) break
      visited.add(cursor.parentId)
      cursor = getCategory(cursor.parentId)
    }
    return false
  }

  /**
   * Reparent `sourceId` under `targetParentId` (or promote to root when
   * `targetParentId === null`), guarding against self-loops and cycles.
   */
  function reparentCategory(sourceId: string, targetParentId: string | null): boolean {
    if (!sourceId || sourceId === targetParentId) return false
    const source = getCategory(sourceId)
    if (!source) return false

    const oldParentId = source.parentId ?? null

    if (targetParentId === null) {
      const modelId = activeModelId.value
      if (!modelId || source.specificsynchronicmodelId === modelId) return false
      const marker = SpecificSynchronicCategory.CONTEXT_MARKER
      const patch: Record<string, string | null> = {
        parentId: null,
        specificsynchronicmodelId: modelId
      }
      if (source.name.endsWith(marker)) {
        patch['name'] = source.name.slice(0, -marker.length)
      }
      runAtomic(`Promote "${source.name}" to root`, () => {
        store.updateSpecificSynchronicCategory(sourceId, patch)
        clearStaleLeafRelationFields(oldParentId)
      })
      return true
    }

    if (isDescendantOf(targetParentId, sourceId)) {
      return false
    }
    if (source.parentId === targetParentId) {
      return false
    }

    const target = getCategory(targetParentId)
    runAtomic(`Move "${source.name}" under "${target?.name ?? targetParentId}"`, () => {
      store.updateSpecificSynchronicCategory(sourceId, {
        specificsynchronicmodelId: null,
        parentId: targetParentId
      })
      clearStaleLeafRelationFields(oldParentId)
    })
    return true
  }

  /**
   * Handle HTML5 drag-and-drop from μPMT's left Generic Synchronic sidebar,
   * other categories, or the interview transcript (`upmt/genericsynchroniccategory`,
   * `upmt/specificsynchroniccategory`, `upmt/descriptem`, `upmt/annotation`,
   * `upmt/selection`, `upmt/color`).
   *
   * - Dropping onto an existing category node (`targetNodeId !== null`) attaches
   *   text justifications or creates a child category under that node.
   * - Dropping onto the empty canvas (`targetNodeId === null`) creates a new root
   *   category in the active Specific Synchronic Model.
   */
  function handleExternalDrop(
    type: string,
    payload: string,
    targetNodeId: string | null
  ): boolean {
    const modelId = activeModelId.value
    if (!modelId) return false
    const where = targetNodeId ? `in:${targetNodeId}` : `inmodel:${modelId}`

    if (type === 'genericsynchroniccategory') {
      const cleanName = stripContextFromName(payload)
      if (!cleanName) return false
      runAtomic(`Instantiate generic category "${cleanName}"`, () => {
        store.addSpecificSynchronicCategory(
          cleanName,
          modelId,
          where,
          null,
          ''
        )
      })
      return true
    }

    if (type === 'specificsynchroniccategory') {
      const source = getCategory(payload)
      if (!source) return false
      runAtomic(`Copy category "${source.name}"`, () => {
        store.addSpecificSynchronicCategory(
          source.name,
          modelId,
          where,
          null,
          ''
        )
      })
      return true
    }

    if (type === 'descriptem') {
      const descriptem = store.getDescriptem(payload)
      if (!descriptem) return false
      if (targetNodeId) {
        const target = getCategory(targetNodeId)
        runAtomic(`Attach descriptem to "${target?.name ?? targetNodeId}"`, () => {
          store.addTextSelectionToSpecificSynchronicCategory(descriptem.toJSON(), targetNodeId)
          store.deleteDescriptem(payload)
        })
      } else {
        const newName = istore.newSSCId()
        runAtomic(`Create category "${newName}" from descriptem`, () => {
          store.addSpecificSynchronicCategory(newName, modelId, where, descriptem.toJSON())
        })
      }
      return true
    }

    if (type === 'annotation') {
      const annotation = store.getAnnotation(payload)
      if (!annotation) return false
      if (targetNodeId) {
        const target = getCategory(targetNodeId)
        runAtomic(`Attach annotation to "${target?.name ?? targetNodeId}"`, () => {
          store.addTextSelectionToSpecificSynchronicCategory(annotation.toJSON(), targetNodeId)
        })
      } else {
        const newName = istore.newSSCId()
        runAtomic(`Create category "${newName}" from annotation`, () => {
          store.addSpecificSynchronicCategory(newName, modelId, where, annotation.toJSON())
        })
      }
      return true
    }

    if (type === 'selection') {
      try {
        const selection = JSON.parse(payload)
        if (!selection) return false
        if (targetNodeId) {
          const target = getCategory(targetNodeId)
          runAtomic(`Attach text selection to "${target?.name ?? targetNodeId}"`, () => {
            store.addTextSelectionToSpecificSynchronicCategory(selection, targetNodeId)
          })
        } else {
          const newName = istore.newSSCId()
          runAtomic(`Create category "${newName}" from text selection`, () => {
            store.addSpecificSynchronicCategory(newName, modelId, where, selection)
          })
        }
        return true
      } catch (e) {
        console.warn('Cannot parse dropped text selection:', e)
        return false
      }
    }

    if (type === 'color' && targetNodeId) {
      setCategoryColor(targetNodeId, payload)
      return true
    }

    return false
  }

  return {
    getCategory,
    getProposedChildren,
    getProposedParents,
    getKnownCategoryNames,
    createRootCategory,
    createChildCategory,
    createParentCategory,
    renameCategory,
    setAbstractionType,
    setCriterion,
    setNote,
    setCategoryColor,
    toggleContextualized,
    deleteCategory,
    reparentCategory,
    handleExternalDrop
  }
}
