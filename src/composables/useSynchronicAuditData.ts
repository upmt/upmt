/**
 * Reactive composable extracting all active Specific Synchronic Categories
 * (with their parent/child links, moment/interview context, and verbatim
 * descriptems) from μPMT's `useProjectStore` and computing a live
 * `SynchronicAuditReport`.
 *
 * Reusable across the Synchronic Organizer view and other interfaces (such as
 * the Interview Workspace).
 */

import { computed, type Ref } from 'vue'
import { useProjectStore } from 'stores/projectStore'
import SpecificSynchronicCategory from 'stores/models/specificsynchroniccategory'
import {
  computeSynchronicAudit,
  type RawSscDescriptem,
  type RawSscRecord,
  type SynchronicAuditReport
} from 'src/utils/diachronic/synchronicAudit'

/**
 * Resolve the effective generic key of an SSC following μPMT's exact rule:
 * if `ssc.name` ends with `/`, qualify it with its parent's name.
 */
function resolveGenericName (
  ssc: SpecificSynchronicCategory,
  byId: Map<string, SpecificSynchronicCategory>
): string {
  const name = ssc.name || ''
  if (name.endsWith(SpecificSynchronicCategory.CONTEXT_MARKER) && ssc.parentId) {
    const parent = byId.get(ssc.parentId)
    if (parent) {
      return `${name}${parent.name}`
    }
  }
  return name
}

/**
 * Reactive data provider for synchronic model auditing and organization.
 */
export function useSynchronicAuditData (projectId: Ref<string>) {
  const store = useProjectStore()

  const rawRecords = computed<RawSscRecord[]>(() => {
    const pid = projectId.value
    if (!pid) return []

    store.activateProject(pid)
    const repo = store.getRepo()

    const interviews = store.getInterviewsByProject(pid)
    const interviewById = new Map(interviews.map((iv) => [iv.id, iv]))

    const moments = repo.Moment
      .where('projectId', pid)
      .with('justification', (qj) =>
        qj.with('descriptems', (qd) => qd.orderBy('startIndex'))
      )
      .get()
    const momentById = new Map(moments.map((m) => [m.id, m]))

    const allSscs = repo.SpecificSynchronicCategory
      .where('projectId', pid)
      .with('model')
      .with('justification', (qj) =>
        qj.with('descriptems', (qd) => qd.orderBy('startIndex'))
      )
      .get()

    const byId = new Map<string, SpecificSynchronicCategory>()
    const childrenByParentId = new Map<string, SpecificSynchronicCategory[]>()
    for (const ssc of allSscs) {
      byId.set(ssc.id, ssc)
      if (ssc.parentId) {
        const list = childrenByParentId.get(ssc.parentId)
        if (list) list.push(ssc)
        else childrenByParentId.set(ssc.parentId, [ssc])
      }
    }

    // Propagate container (momentId, specificSynchronicModelId, active) from root SSCs
    interface ContainerMeta {
      momentId: string
      specificSynchronicModelId: string
      active: boolean
    }
    const containerBySscId = new Map<string, ContainerMeta>()

    function propagate (ssc: SpecificSynchronicCategory, inherited: ContainerMeta | null): void {
      if (containerBySscId.has(ssc.id)) return
      let meta = inherited
      if (!meta && ssc.model) {
        // Only include interview-owned specific synchronic models (exclude detached models)
        const momentId = ssc.model.momentId || ''
        const moment = momentId ? momentById.get(momentId) : null
        const interview = moment ? interviewById.get(moment.interviewId) : null
        meta = {
          momentId,
          specificSynchronicModelId: ssc.model.id,
          active: Boolean(momentId && interview && interview.isActive)
        }
      }
      if (!meta) return
      containerBySscId.set(ssc.id, meta)
      for (const ch of childrenByParentId.get(ssc.id) ?? []) {
        propagate(ch, meta)
      }
    }

    for (const ssc of allSscs) {
      if (ssc.specificsynchronicmodelId) {
        propagate(ssc, null)
      }
    }

    const records: RawSscRecord[] = []
    for (const ssc of allSscs) {
      const container = containerBySscId.get(ssc.id)
      if (!container || !container.active) continue

      const moment = momentById.get(container.momentId)
      const interview = moment ? interviewById.get(moment.interviewId) : null
      const interviewText = interview?.text ?? ''

      const genericName = resolveGenericName(ssc, byId)
      const parentSsc = ssc.parentId ? byId.get(ssc.parentId) ?? null : null
      const parentGenericName = parentSsc ? resolveGenericName(parentSsc, byId) : null
      const directChildren = childrenByParentId.get(ssc.id) ?? []

      const descriptems: RawSscDescriptem[] = (ssc.justification?.descriptems ?? [])
        .map((d) => {
          const sliced = interviewText
            ? interviewText.slice(d.startIndex, d.endIndex).trim()
            : ''
          const fallback = d.text && !/^\[\d+-\d+\]$/.test(d.text) ? d.text.trim() : ''
          return {
            id: d.id,
            startIndex: d.startIndex,
            endIndex: d.endIndex,
            text: sliced || fallback || d.text || ''
          }
        })
        .filter((d) => d.text.length > 0)

      const momentDescriptems: RawSscDescriptem[] = (moment?.justification?.descriptems ?? [])
        .map((d) => {
          const sliced = interviewText
            ? interviewText.slice(d.startIndex, d.endIndex).trim()
            : ''
          const fallback = d.text && !/^\[\d+-\d+\]$/.test(d.text) ? d.text.trim() : ''
          return {
            id: d.id,
            startIndex: d.startIndex,
            endIndex: d.endIndex,
            text: sliced || fallback || d.text || ''
          }
        })
        .filter((d) => d.text.length > 0)

      const rawIvLabel = (interview?.label ?? interview?.name ?? '').trim()
      const interviewLabel =
        rawIvLabel && rawIvLabel !== '---'
          ? rawIvLabel
          : interview?.participantName
            ? `${rawIvLabel || 'Interview'} (${interview.participantName})`
            : rawIvLabel

      records.push({
        id: ssc.id,
        rawName: ssc.name || '',
        genericName,
        displayName: ssc.name || '',
        isContextualized: (ssc.name || '').endsWith(SpecificSynchronicCategory.CONTEXT_MARKER),
        parentId: ssc.parentId || null,
        parentGenericName,
        specificSynchronicModelId: container.specificSynchronicModelId,
        isRootInstance: Boolean(ssc.specificsynchronicmodelId) && !ssc.parentId,
        childIndex: ssc.childIndex ?? 0,
        abstractionType: ssc.abstractionType || '',
        criterion: ssc.criterion || '',
        color: ssc.color || '',
        note: ssc.note || '',
        childrenGenericNames: directChildren.map((ch) => resolveGenericName(ch, byId)),
        interviewId: interview?.id ?? '',
        interviewLabel,
        momentId: moment?.id ?? '',
        momentName: moment?.name ?? '',
        momentDescriptems,
        descriptems
      })
    }

    return records
  })

  const recordsByModelId = computed<Map<string, RawSscRecord[]>>(() => {
    const map = new Map<string, RawSscRecord[]>()
    for (const rec of rawRecords.value) {
      if (!rec.specificSynchronicModelId) continue
      const list = map.get(rec.specificSynchronicModelId)
      if (list) list.push(rec)
      else map.set(rec.specificSynchronicModelId, [rec])
    }
    return map
  })

  const auditReport = computed<SynchronicAuditReport>(() =>
    computeSynchronicAudit(rawRecords.value)
  )

  const allCategoryKeys = computed<string[]>(() =>
    Object.keys(auditReport.value.nodesByName).sort((a, b) => a.localeCompare(b))
  )

  return {
    rawRecords,
    recordsByModelId,
    auditReport,
    allCategoryKeys
  }
}
