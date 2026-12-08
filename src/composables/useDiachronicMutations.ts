/**
 * Composable encapsulating all undoable data mutations triggered from the
 * generic diachronic views.
 *
 * Every mutation goes through μPMT's native `piniaHistory` transaction
 * mechanism (`useHistory`) so that single and compound actions (such as
 * replacing an existing GDC on a moment) are recorded as one atomic
 * Undo / Redo step without modifying `src/stores/projectStore.ts`.
 */

import { useProjectStore } from 'stores/projectStore'
import { useInterfaceStore } from 'stores/interface'
import { useHistory } from 'stores/plugins/piniaHistory'

/**
 * Provides atomic, undoable actions to assign, replace, or remove Generic
 * Diachronic Categories on specific moments.
 */
export function useDiachronicMutations () {
  const store = useProjectStore()
  const istore = useInterfaceStore()
  const history = useHistory()

  /**
   * Associate a Generic Diachronic Category with an unassigned moment.
   * Uses the native store action (which commits one `piniaHistory` entry).
   */
  function assignGdcToMoment (categoryId: string, momentId: string): void {
    store.addGenericDiachronicCategoryToMoment(categoryId, momentId)
    istore.setModified(true)
  }

  /**
   * Remove a Generic Diachronic Category association from a moment.
   * Uses the native store action (which commits one `piniaHistory` entry).
   */
  function removeGdcFromMoment (categoryId: string, momentId: string): void {
    store.removeGenericDiachronicCategory(categoryId, momentId)
    istore.setModified(true)
  }

  /**
   * Atomically replace all existing Generic Diachronic Category associations
   * on a moment with `newCategoryId` inside a single `piniaHistory`
   * transaction so one Undo restores the exact previous category.
   */
  function replaceMomentGdc (
    oldCategoryIds: string[],
    newCategoryId: string,
    momentId: string,
    momentName: string,
    newCategoryName: string
  ): void {
    const repo = store.getRepo()
    history.beginTransaction(
      `Replace GDC on "${momentName}" with "${newCategoryName}"`
    )
    try {
      for (const oldId of oldCategoryIds) {
        repo.DiachronicAssociation
          .where((assoc) => {
            const record = assoc as unknown as Record<string, unknown>
            return (
              record['genericDiachronicCategoryId'] === oldId &&
              record['momentId'] === momentId
            )
          })
          .delete()
      }
      repo.Moment.save({
        id: momentId,
        genericdiachroniccategories: [{ id: newCategoryId }]
      })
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
   * Atomically create a new root Generic Diachronic Category under the
   * project's top-level Model folder and assign it to `momentId` (replacing
   * any existing GDC associations) inside one `piniaHistory` transaction.
   */
  function createAndAssignRootGdc (
    name: string,
    projectId: string,
    momentId: string,
    momentName: string,
    oldCategoryIds: string[] = []
  ): string | null {
    const trimmed = name.trim()
    if (!trimmed) return null
    const project = store.getProject(projectId)
    if (!project?.modelfolder) return null

    const repo = store.getRepo()
    history.beginTransaction(
      `Create GDC "${trimmed}" and assign to "${momentName}"`
    )
    try {
      const created = repo.GenericDiachronicCategory.save({
        name: trimmed,
        folder: project.modelfolder
      })
      for (const oldId of oldCategoryIds) {
        repo.DiachronicAssociation
          .where((assoc) => {
            const record = assoc as unknown as Record<string, unknown>
            return (
              record['genericDiachronicCategoryId'] === oldId &&
              record['momentId'] === momentId
            )
          })
          .delete()
      }
      repo.Moment.save({
        id: momentId,
        genericdiachroniccategories: [{ id: created.id }]
      })
      history.commitTransaction()
      istore.setModified(true)
      return created.id
    } catch (error) {
      if (history.isTransactionOpen) {
        history.rollbackTransaction()
      }
      throw error
    }
  }

  return {
    assignGdcToMoment,
    removeGdcFromMoment,
    replaceMomentGdc,
    createAndAssignRootGdc
  }
}
