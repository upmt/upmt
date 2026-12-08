/**
 * Shared reactive state and undoable editing / drag-and-drop handlers for a
 * specific moment inside the isolated Interview Workspace.
 *
 * Reused identically by both specific diachronic layout modes:
 * - Nested view (`InterviewMomentCard.vue`)
 * - Stacked / original-style view (`InterviewMomentStackedNode.vue`)
 */

import { computed, type Ref } from 'vue'
import { useQuasar } from 'quasar'
import { storeToRefs } from 'pinia'
import type { NamedAction } from 'components/util'
import { useProjectStore, type GraphInfo } from 'stores/projectStore'
import { useInterfaceStore } from 'stores/interface'
import { useHistory } from 'stores/plugins/piniaHistory'
import { useDiachronicI18n } from 'src/composables/useDiachronicI18n'
import { useDiachronicMutations } from 'src/composables/useDiachronicMutations'
import { getGdcVisualMeta } from 'src/utils/diachronic/gdcTree'
import type { GdcNode } from 'src/utils/diachronic/types'

/** Reactive inputs required by `useInterviewMomentActions`. */
export interface UseInterviewMomentActionsParams {
  projectId: Ref<string>
  momentId: Ref<string>
  genericGraphs: Ref<GraphInfo>
  gdcMap: Ref<Record<string, GdcNode>>
}

/**
 * Provides reactive moment state, GDC assignment/creation actions, and all
 * DropZone / ElementMenu handlers backed by μPMT's native undoable store.
 */
export function useInterviewMomentActions (params: UseInterviewMomentActionsParams) {
  const $q = useQuasar()
  const store = useProjectStore()
  const istore = useInterfaceStore()
  const history = useHistory()
  const { t } = useDiachronicI18n()
  const {
    assignGdcToMoment,
    removeGdcFromMoment,
    replaceMomentGdc,
    createAndAssignRootGdc
  } = useDiachronicMutations()

  const { editedSpecificSynchronicModelId, highlightedMomentId } = storeToRefs(istore)

  const moment = computed(() => store.getMoment(params.momentId.value))

  const isHighlighted = computed(() => params.momentId.value === highlightedMomentId.value)

  const isEditedModel = computed(
    () => moment.value?.specificsynchronicmodel?.id === editedSpecificSynchronicModelId.value
  )

  const primaryGdcNode = computed<GdcNode | null>(() => {
    const first = moment.value?.genericdiachroniccategories?.[0]
    if (!first) return null
    return params.gdcMap.value[first.id] ?? null
  })

  const primaryGdcMeta = computed(() =>
    getGdcVisualMeta(primaryGdcNode.value?.id, params.gdcMap.value)
  )

  const expand = computed({
    get () {
      return moment.value ? moment.value.isExpanded : true
    },
    set (value: boolean) {
      store.updateMoment(params.momentId.value, { isExpanded: value })
    }
  })

  const momentName = computed({
    get () {
      return moment.value ? moment.value.name : ''
    },
    set (value: string) {
      store.updateMoment(params.momentId.value, { name: value })
      istore.setModified(true)
    }
  })

  const momentColor = computed({
    get () {
      return moment.value ? moment.value.color : ''
    },
    set (color: string) {
      history.beginTransaction('Set moment color')
      try {
        store.updateMomentColor(params.momentId.value, color)
        history.commitTransaction()
        istore.setModified(true)
      } catch (err) {
        if (history.isTransactionOpen) {
          history.rollbackTransaction()
        }
        throw err
      }
    }
  })

  function highlightToggle (): void {
    if (highlightedMomentId.value === params.momentId.value) {
      istore.setHighlightedMomentId('')
    } else {
      istore.setHighlightedMomentId(params.momentId.value)
    }
  }

  function showContent (): void {
    if (moment.value && !moment.value.isExpanded) {
      store.updateMoment(params.momentId.value, { isExpanded: true })
    }
  }

  function editModel (modelId: string): void {
    let targetId = modelId
    if (!targetId) {
      const specificsynchronicmodel = store.getRepo().SpecificSynchronicModel.make({
        name: 'Initial',
        categories: []
      })
      store.updateMoment(params.momentId.value, { specificsynchronicmodel })
      targetId = specificsynchronicmodel.id
    }
    if (editedSpecificSynchronicModelId.value === targetId) {
      istore.setEditedSpecificSynchronicModelId('')
    } else {
      istore.setEditedSpecificSynchronicModelId(targetId)
    }
  }

  function clearModel (): void {
    const modelId = moment.value?.specificsynchronicmodel?.id
    if (modelId) {
      store.clearSpecificSynchronicModel(modelId)
      istore.setModified(true)
    }
  }

  function toggleTransitional (): void {
    if (moment.value) {
      store.updateMoment(params.momentId.value, {
        isTransitional: !moment.value.isTransitional
      })
      istore.setModified(true)
    }
  }

  function deleteMoment (): void {
    store.deleteMoment(params.momentId.value)
    istore.setModified(true)
  }

  function onRemoveGdc (): void {
    if (!moment.value || !primaryGdcNode.value) return
    const removedName = primaryGdcNode.value.name
    removeGdcFromMoment(primaryGdcNode.value.id, params.momentId.value)
    $q.notify({
      type: 'info',
      message: t('diachronicViews.alignment.gdcRemovedNotify', {
        category: removedName,
        moment: moment.value.name
      }),
      timeout: 2200
    })
  }

  function onSelectGdcFromMenu (categoryId: string): void {
    if (!moment.value) return
    const targetGdc = params.gdcMap.value[categoryId]
    if (!targetGdc) return
    if (primaryGdcNode.value?.id === categoryId) return

    if (!primaryGdcNode.value) {
      assignGdcToMoment(categoryId, params.momentId.value)
      $q.notify({
        type: 'positive',
        message: t('diachronicViews.alignment.gdcAssignedNotify', {
          category: targetGdc.name,
          moment: moment.value.name
        }),
        timeout: 2200
      })
      return
    }

    const existingIds = moment.value.genericdiachroniccategories?.length
      ? moment.value.genericdiachroniccategories.map((g) => g.id)
      : [primaryGdcNode.value.id]
    replaceMomentGdc(
      existingIds,
      categoryId,
      params.momentId.value,
      moment.value.name,
      targetGdc.name
    )
    $q.notify({
      type: 'positive',
      message: t('diachronicViews.alignment.gdcReplacedNotify', {
        moment: moment.value.name,
        category: targetGdc.name
      }),
      timeout: 2200
    })
  }

  function onCreateRootGdc (): void {
    if (!moment.value) return
    const currentMomentName = moment.value.name
    $q.dialog({
      title: t('diachronicViews.alignment.createNewRootGdcTitle'),
      message: t('diachronicViews.alignment.createNewRootGdcMessage'),
      prompt: {
        model: '',
        type: 'text'
      },
      cancel: true,
      persistent: true
    }).onOk((newName: string) => {
      const trimmed = (newName || '').trim()
      if (!trimmed) return
      const existingIds = moment.value?.genericdiachroniccategories?.length
        ? moment.value.genericdiachroniccategories.map((g) => g.id)
        : []
      const createdId = createAndAssignRootGdc(
        trimmed,
        params.projectId.value,
        params.momentId.value,
        currentMomentName,
        existingIds
      )
      if (createdId) {
        $q.notify({
          type: 'positive',
          message: t('diachronicViews.alignment.gdcCreatedAndAssignedNotify', {
            category: trimmed,
            moment: currentMomentName
          }),
          timeout: 2200
        })
      }
    })
  }

  function droppedGenericDiachronicCategory (categoryId: string): void {
    if (!moment.value) return
    const targetGdc = params.gdcMap.value[categoryId]
    if (!targetGdc || !primaryGdcNode.value) {
      assignGdcToMoment(categoryId, params.momentId.value)
      return
    }
    if (primaryGdcNode.value.id === categoryId) return

    const currentGdc = primaryGdcNode.value
    const currentMomentName = moment.value.name
    $q.dialog({
      title: t('diachronicViews.alignment.replaceGdcTitle'),
      message: t('diachronicViews.alignment.replaceGdcMessage', {
        moment: currentMomentName,
        current: currentGdc.fullName,
        next: targetGdc.fullName
      }),
      cancel: true,
      persistent: true
    }).onOk(() => {
      const existingIds = moment.value?.genericdiachroniccategories?.length
        ? moment.value.genericdiachroniccategories.map((g) => g.id)
        : [currentGdc.id]
      replaceMomentGdc(
        existingIds,
        categoryId,
        params.momentId.value,
        currentMomentName,
        targetGdc.name
      )
    })
  }

  function droppedDescriptem (descriptemId: string): void {
    const descriptem = store.getDescriptem(descriptemId)
    if (descriptem) {
      store.addTextSelectionToMoment(descriptem.toJSON(), params.momentId.value)
      store.deleteDescriptem(descriptemId)
      istore.setModified(true)
      showContent()
    }
  }

  function droppedAnnotation (annotationId: string): void {
    const annotation = store.getAnnotation(annotationId)
    if (annotation) {
      store.addTextSelectionToMoment(annotation.toJSON(), params.momentId.value)
      istore.setModified(true)
      showContent()
    }
  }

  function droppedSelection (selectionData: string): void {
    try {
      const selection = JSON.parse(selectionData)
      store.addTextSelectionToMoment(selection, params.momentId.value)
      istore.setModified(true)
      showContent()
    } catch {
      // Ignore malformed drag payload
    }
  }

  function droppedMoment (sourceMomentId: string): void {
    store.copyMoment(sourceMomentId, params.momentId.value)
    istore.setModified(true)
    showContent()
  }

  function droppedNewMoment (sourceMomentId: string, where: string): void {
    if (sourceMomentId && sourceMomentId === params.momentId.value) {
      return
    }
    if (!sourceMomentId) {
      store.addMoment(istore.newMomentId(), params.momentId.value, where)
    } else {
      store.moveMoment(sourceMomentId, params.momentId.value, where)
    }
    istore.setModified(true)
    showContent()
  }

  function droppedSpecificSynchronicModel (ssmId: string): void {
    const modelId = moment.value?.specificsynchronicmodel?.id
    if (modelId) {
      store.copySpecificSynchronicModelToModel(ssmId, modelId)
      istore.setModified(true)
    }
  }

  function droppedColor (color: string): void {
    history.beginTransaction('Drop moment color')
    try {
      store.updateMomentColor(params.momentId.value, color)
      history.commitTransaction()
      istore.setModified(true)
    } catch (err) {
      if (history.isTransactionOpen) {
        history.rollbackTransaction()
      }
      throw err
    }
  }

  function droppedSpecificSynchronicCategory (sscId: string): void {
    const modelId = moment.value?.specificsynchronicmodel?.id
    if (modelId) {
      store.copySpecificSynchronicCategoryToModel(sscId, modelId, true)
      istore.setModified(true)
    }
  }

  function droppedGenericSynchronicCategory (name: string): void {
    const modelId = moment.value?.specificsynchronicmodel?.id
    if (modelId && name) {
      const genericInfo = params.genericGraphs.value.byName[name]
      store.addSpecificSynchronicCategory(
        name,
        modelId,
        `inmodel:${modelId}`,
        null,
        genericInfo?.abstractionType ?? ''
      )
      istore.setModified(true)
    }
  }

  function droppedCreatingDescriptem (descriptemId: string, where: string): void {
    const descriptem = store.getDescriptem(descriptemId)
    if (descriptem && moment.value) {
      store.addMoment(istore.newMomentId(), params.momentId.value, where, descriptem.toJSON())
      istore.setModified(true)
      showContent()
    }
  }

  function droppedCreatingAnnotation (annotationId: string, where: string): void {
    const annotation = store.getAnnotation(annotationId)
    if (annotation && moment.value) {
      store.addMoment(istore.newMomentId(), params.momentId.value, where, annotation.toJSON())
      istore.setModified(true)
      showContent()
    }
  }

  function droppedCreatingSelection (selectionData: string, where: string): void {
    try {
      const selection = JSON.parse(selectionData)
      if (moment.value) {
        store.addMoment(istore.newMomentId(), params.momentId.value, where, selection)
        istore.setModified(true)
        showContent()
      }
    } catch {
      // Ignore malformed drag payload
    }
  }

  const menuActions = computed<NamedAction[]>(() => [
    [
      t('diachronicViews.interviews.editSynchronicModel'),
      () => editModel(moment.value?.specificsynchronicmodel?.id || ''),
      t('diachronicViews.interviews.editSynchronicModel')
    ],
    [
      t('diachronicViews.interviews.clearSynchronicModel'),
      () => clearModel(),
      t('diachronicViews.interviews.clearSynchronicModel')
    ],
    [
      t('diachronicViews.interviews.toggleTransitional'),
      () => toggleTransitional(),
      t('diachronicViews.interviews.toggleTransitional')
    ],
    [
      t('diachronicViews.interviews.deleteMoment'),
      () => deleteMoment(),
      t('diachronicViews.interviews.deleteMoment')
    ]
  ])

  return {
    moment,
    isHighlighted,
    isEditedModel,
    primaryGdcNode,
    primaryGdcMeta,
    expand,
    momentName,
    momentColor,
    highlightToggle,
    editModel,
    onRemoveGdc,
    onSelectGdcFromMenu,
    onCreateRootGdc,
    droppedGenericDiachronicCategory,
    droppedDescriptem,
    droppedAnnotation,
    droppedSelection,
    droppedMoment,
    droppedNewMoment,
    droppedSpecificSynchronicModel,
    droppedColor,
    droppedSpecificSynchronicCategory,
    droppedGenericSynchronicCategory,
    droppedCreatingDescriptem,
    droppedCreatingAnnotation,
    droppedCreatingSelection,
    menuActions
  }
}
