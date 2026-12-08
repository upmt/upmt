import { useProjectStore } from 'stores/projectStore'
import { useInterfaceStore } from 'stores/interface'
import { useHistory } from 'stores/plugins/piniaHistory'

/**
 * Cleanly and atomically deletes an interview and every dependent Pinia ORM
 * record (descriptems, justifications, specific synchronic categories and
 * models, diachronic associations, moments, analysis, annotations, and the
 * interview itself) inside a single `piniaHistory` transaction.
 *
 * This avoids the orphan records left behind by `projectStore.deleteInterview`
 * (where `Analysis.rootMoment`, `Moment.specificsynchronicmodel`,
 * `Moment.justification`, `DiachronicAssociation`, and
 * `SpecificSynchronicCategory.justification` do not cascade) and guarantees
 * single-step Undo/Redo restoration across all views.
 *
 * @param interviewId - Identifier of the interview to delete.
 * @returns `true` if the interview existed and was deleted, `false` otherwise.
 */
export function deleteInterviewAtomically (interviewId: string): boolean {
  const store = useProjectStore()
  const istore = useInterfaceStore()
  const history = useHistory()
  const repo = store.getRepo()

  const interview = store.getInterview(interviewId)
  if (!interview) return false

  const analyses = repo.Analysis.where('interviewId', interviewId).get()
  const analysisIds = new Set(analyses.map((a) => a.id))

  // Collect all moments belonging to this interview (either via interviewId or analysisId)
  const momentIdSet = new Set<string>()
  for (const moment of repo.Moment.where('interviewId', interviewId).get()) {
    momentIdSet.add(moment.id)
  }
  for (const analysisId of analysisIds) {
    for (const moment of repo.Moment.where('analysisId', analysisId).get()) {
      momentIdSet.add(moment.id)
    }
  }
  // Include any nested child moments whose parent is in momentIdSet
  let addedNested = true
  while (addedNested) {
    addedNested = false
    for (const moment of repo.Moment.get()) {
      if (moment.parentId && momentIdSet.has(moment.parentId) && !momentIdSet.has(moment.id)) {
        momentIdSet.add(moment.id)
        addedNested = true
      }
    }
  }

  // Collect all SpecificSynchronicModels attached to those moments
  const ssmIdSet = new Set<string>()
  for (const ssm of repo.SpecificSynchronicModel.get()) {
    if (ssm.momentId && momentIdSet.has(ssm.momentId)) {
      ssmIdSet.add(ssm.id)
    }
  }

  // Collect all SpecificSynchronicCategories belonging to those models or interview
  const sscIdSet = new Set<string>()
  for (const ssc of repo.SpecificSynchronicCategory.get()) {
    if (
      ssc.interviewId === interviewId ||
      (ssc.specificsynchronicmodelId && ssmIdSet.has(ssc.specificsynchronicmodelId))
    ) {
      sscIdSet.add(ssc.id)
    }
  }

  // Collect all Justifications attached to deleted moments or SSCs
  const justificationIdSet = new Set<string>()
  for (const justification of repo.Justification.get()) {
    if (
      justification.parentId &&
      (momentIdSet.has(justification.parentId) || sscIdSet.has(justification.parentId))
    ) {
      justificationIdSet.add(justification.id)
    }
  }

  // Collect all Descriptems attached to this interview or to deleted justifications
  const descriptemIdSet = new Set<string>()
  for (const descriptem of repo.Descriptem.get()) {
    if (
      descriptem.interviewId === interviewId ||
      (descriptem.justificationId && justificationIdSet.has(descriptem.justificationId))
    ) {
      descriptemIdSet.add(descriptem.id)
    }
  }

  const label = interview.label || interview.id
  history.beginTransaction(`Delete interview ${label}`)
  try {
    // 1. Leaf descriptems
    for (const id of descriptemIdSet) {
      repo.Descriptem.where('id', id).delete()
    }
    // 2. Justifications
    for (const id of justificationIdSet) {
      repo.Justification.where('id', id).delete()
    }
    // 3. Specific synchronic categories
    for (const id of sscIdSet) {
      repo.SpecificSynchronicCategory.where('id', id).delete()
    }
    // 4. Specific synchronic models
    for (const id of ssmIdSet) {
      repo.SpecificSynchronicModel.where('id', id).delete()
    }
    // 5. Diachronic associations (moment <-> GDC)
    repo.DiachronicAssociation.where((assoc) => {
      const mId = (assoc as unknown as { momentId?: string }).momentId
      return Boolean(mId && momentIdSet.has(mId))
    }).delete()
    // 6. Moments
    for (const momentId of momentIdSet) {
      repo.Moment.where('id', momentId).delete()
    }
    // 7. Analyses & annotations
    for (const analysisId of analysisIds) {
      repo.Analysis.where('id', analysisId).delete()
    }
    repo.Annotation.where('interviewId', interviewId).delete()
    // 8. Finally the Interview itself
    repo.Interview.where('id', interviewId).delete()

    history.commitTransaction()
    istore.setModified(true)
  } catch (err) {
    if (history.isTransactionOpen) {
      history.rollbackTransaction()
    }
    throw err
  }

  // Clear any UI selection pointing to deleted entities
  if (istore.editedSpecificSynchronicModelId && ssmIdSet.has(istore.editedSpecificSynchronicModelId)) {
    istore.setEditedSpecificSynchronicModelId('')
  }
  if (istore.highlightedMomentId && momentIdSet.has(istore.highlightedMomentId)) {
    istore.setHighlightedMomentId('')
  }
  if (istore.highlightedDescriptemId && descriptemIdSet.has(istore.highlightedDescriptemId)) {
    istore.highlightedDescriptemId = ''
  }

  return true
}
