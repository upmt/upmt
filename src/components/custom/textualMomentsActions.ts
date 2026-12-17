import type { useProjectStore } from 'stores/projectStore'
import type { useInterfaceStore } from 'stores/interface'
import type { useHistory } from 'stores/plugins/piniaHistory'
import type Descriptem from 'stores/models/descriptem'
import { parseTextSelection } from './textualMomentsUtils'

/**
 * Transactional moment/descriptem mutations for the textual diachronic view.
 * All mutations use native Pinia-ORM / projectStore actions wrapped in piniaHistory transactions.
 */

export type ProjectStore = ReturnType<typeof useProjectStore>
export type InterfaceStore = ReturnType<typeof useInterfaceStore>
export type HistoryApi = ReturnType<typeof useHistory>
export type DropSourceKind = 'selection' | 'annotation' | 'descriptem'

export interface DroppedSelectionPayload {
  startIndex: number
  endIndex: number
  interviewId: string
  note?: string
}

/**
 * Convert a `selection`, `annotation`, or `descriptem` drop payload into a selection object,
 * preserving any existing descriptem note.
 */
export function resolveDroppedSelection (
  kind: DropSourceKind,
  payload: string,
  store: ProjectStore
): DroppedSelectionPayload | null {
  if (kind === 'selection') {
    return parseTextSelection(payload)
  }
  if (kind === 'annotation') {
    const annotation = store.getAnnotation(payload)
    return annotation
      ? { startIndex: annotation.startIndex, endIndex: annotation.endIndex, interviewId: annotation.interviewId }
      : null
  }
  const descriptem = store.getDescriptem(payload)
  return descriptem
    ? {
        startIndex: descriptem.startIndex,
        endIndex: descriptem.endIndex,
        interviewId: descriptem.interviewId,
        note: descriptem.note
      }
    : null
}

/**
 * Atomically move a descriptem from its current moment to `targetMomentId`, preserving its note.
 */
export function moveDescriptemToMoment (
  store: ProjectStore,
  history: HistoryApi,
  descriptemId: string,
  targetMomentId: string
): void {
  const descriptem = store.getDescriptem(descriptemId)
  if (!descriptem || descriptem.justification?.parentId === targetMomentId) {
    return
  }
  const payload: DroppedSelectionPayload = {
    startIndex: descriptem.startIndex,
    endIndex: descriptem.endIndex,
    interviewId: descriptem.interviewId,
    note: descriptem.note
  }
  history.beginTransaction(`Move descriptem to moment ${targetMomentId}`)
  store.addTextSelectionToMoment(payload, targetMomentId)
  store.deleteDescriptem(descriptemId)
  history.commitTransaction()
}

/**
 * Atomically move a moment (with all its descriptems and sub-moments) before, after,
 * or inside a reference moment, avoiding the adjacent-sibling index shift issue.
 */
export function moveMomentSafe (
  store: ProjectStore,
  history: HistoryApi,
  sourceMomentId: string,
  referenceMomentId: string,
  where: string
): void {
  const source = store.getMoment(sourceMomentId)
  const reference = store.getMoment(referenceMomentId)
  if (!source || !reference) {
    return
  }

  let destination = reference
  let insertIndex = 0
  if (where.startsWith('in:')) {
    const target = store.getMoment(where.slice(3))
    if (!target) {
      return
    }
    destination = target
    insertIndex = destination.children.length
  } else if (where === 'before' || where === 'after') {
    const parent = store.getMoment(reference.parentId)
    if (!parent) {
      return
    }
    destination = parent
    const refIndex = destination.children.findIndex(c => c.id === reference.id)
    if (refIndex === -1) {
      return
    }
    insertIndex = where === 'before' ? refIndex : refIndex + 1
  }

  const oldParentId = source.parentId
  const siblingIds = destination.children.map(c => c.id)
  const existingIndex = siblingIds.indexOf(sourceMomentId)
  if (existingIndex !== -1) {
    siblingIds.splice(existingIndex, 1)
    if (existingIndex < insertIndex) {
      insertIndex -= 1
    }
  }
  siblingIds.splice(insertIndex, 0, sourceMomentId)

  history.beginTransaction(`Move moment ${source.name}`)
  store.updateMoment(sourceMomentId, { parentId: destination.id, childIndex: insertIndex })
  siblingIds.forEach((id, index) => store.updateMoment(id, { childIndex: index }))
  if (oldParentId && oldParentId !== destination.id) {
    store.getMoment(oldParentId)?.children
      .filter(c => c.id !== sourceMomentId)
      .forEach((child, index) => store.updateMoment(child.id, { childIndex: index }))
  }
  history.commitTransaction()
}

/**
 * Atomically split `momentId` at `descriptemId`, creating a sibling moment right after it
 * containing the split descriptem and all following descriptems (preserving notes).
 */
export function splitMomentAtDescriptem (
  store: ProjectStore,
  history: HistoryApi,
  istore: InterfaceStore,
  momentId: string,
  parentMomentId: string,
  orderedDescriptems: readonly Descriptem[],
  descriptemId: string
): { newName: string; remaining: Descriptem[]; moving: Descriptem[] } | null {
  const current = store.getMoment(momentId)
  const parent = store.getMoment(parentMomentId)
  const splitIndex = orderedDescriptems.findIndex(d => d.id === descriptemId)
  if (!current || !parent || splitIndex === -1) {
    return null
  }

  const remaining = orderedDescriptems.slice(0, splitIndex)
  const moving = orderedDescriptems.slice(splitIndex)
  const insertIndex = current.childIndex + 1
  const newName = istore.newMomentId()
  const siblingsAfter = parent.children.filter(c => c.childIndex >= insertIndex)
  const repo = store.getRepo()

  history.beginTransaction(`Split moment ${current.name}`)
  repo.Moment.save({
    name: newName,
    parentId: parent.id,
    childIndex: insertIndex,
    interviewId: current.interviewId,
    isExpanded: true,
    specificsynchronicmodel: repo.SpecificSynchronicModel.make({ name: 'Initial', categories: [] }),
    justification: {
      name: '',
      descriptems: moving.map(d => ({
        startIndex: d.startIndex,
        endIndex: d.endIndex,
        interviewId: d.interviewId,
        note: d.note
      }))
    }
  })
  siblingsAfter.forEach(sibling => store.updateMoment(sibling.id, { childIndex: sibling.childIndex + 1 }))
  moving.forEach(d => store.deleteDescriptem(d.id))
  history.commitTransaction()

  return { newName, remaining, moving }
}

/**
 * Atomically delete `momentId` while re-attaching all its descriptems (with notes)
 * and any sub-moments to `targetMomentId`.
 */
export function deleteMomentKeepingDescriptems (
  store: ProjectStore,
  history: HistoryApi,
  momentId: string,
  targetMomentId: string,
  orderedDescriptems: readonly Descriptem[]
): void {
  const current = store.getMoment(momentId)
  const target = store.getMoment(targetMomentId)
  if (!current || !target) {
    return
  }

  const oldDescriptems = [...orderedDescriptems]
  const childrenToReparent = [...current.children]
  const repo = store.getRepo()

  history.beginTransaction(`Delete moment ${current.name} keeping descriptems`)
  for (const descriptem of oldDescriptems) {
    const payload: DroppedSelectionPayload = {
      startIndex: descriptem.startIndex,
      endIndex: descriptem.endIndex,
      interviewId: descriptem.interviewId,
      note: descriptem.note
    }
    store.addTextSelectionToMoment(payload, targetMomentId)
    store.deleteDescriptem(descriptem.id)
  }
  let nextChildIndex = target.children.length
  for (const child of childrenToReparent) {
    store.updateMoment(child.id, { parentId: targetMomentId, childIndex: nextChildIndex++ })
  }
  repo.Moment.where('id', momentId).delete()
  repo.Justification.where('parentId', momentId).delete()
  history.commitTransaction()
}
