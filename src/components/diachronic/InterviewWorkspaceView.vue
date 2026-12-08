<template>
  <!--
    Isolated editable copy of μPMT's interview workspace (specific diachronic
    model, specific synchronic model editor, and full-height transcript column),
    styled homogeneously with the generic diachronic views.
  -->
  <div
    ref="workspaceRoot"
    class="interview-workspace-root column no-wrap"
    :style="{ '--moment-minimum-width': `${momentWidth}px` }"
  >
    <!-- Not Found State -->
    <div
      v-if="!interview"
      class="fit flex flex-center text-grey-6 q-pa-xl"
    >
      {{ t('diachronicViews.interviews.notFound') }}
    </div>

    <template v-else>
      <!-- Header Bar (full width above workspace & transcript) -->
      <div class="view-header-bar row items-center q-px-md q-py-xs bg-white">
        <div class="row items-center q-gutter-sm no-wrap min-w-0">
          <q-icon name="mdi-comment-text-outline" color="primary" size="sm" />
          <span class="text-subtitle1 text-weight-bold ellipsis">
            {{ interview.name || interview.label }}
          </span>
          <span v-if="interview.participantName" class="text-body2 text-grey-7 gt-xs">
            — {{ interview.participantName }}
            <span v-if="interview.date">({{ interview.date }})</span>
          </span>
        </div>
      </div>

      <!-- Contextual Controls Toolbar (full width above workspace & transcript) -->
      <div class="view-toolbar row items-center q-px-md q-py-xs q-gutter-sm print-removed">
        <DragElement type="moment" data="">
          <q-btn
            dense
            unelevated
            no-caps
            size="sm"
            color="primary"
            icon="mdi-plus"
            :label="t('diachronicViews.interviews.newMoment')"
            @click="createMoment"
          >
            <q-tooltip>
              {{ t('diachronicViews.interviews.newMomentTooltip') }}
            </q-tooltip>
          </q-btn>
        </DragElement>

        <div class="row items-center q-gutter-xs moment-width-control">
          <q-badge color="blue-1" text-color="primary" class="text-weight-bold">
            {{ t('diachronicViews.interviews.momentWidth', { width: momentWidth }) }}
          </q-badge>
          <q-slider
            v-model="momentWidth"
            dense
            color="primary"
            class="moment-width-slider"
            :min="50"
            :max="500"
            :step="10"
          />
        </div>

        <q-space />

        <div class="row items-center q-gutter-sm">
          <q-btn-toggle
            v-model="diachronicLayoutMode"
            dense
            no-caps
            unelevated
            size="sm"
            toggle-color="primary"
            color="grey-2"
            text-color="grey-8"
            class="layout-mode-toggle"
            :options="layoutModeOptions"
          >
            <q-tooltip>{{ t('diachronicViews.interviews.layoutToggleTooltip') }}</q-tooltip>
          </q-btn-toggle>

          <q-btn-toggle
            v-model="synchronicNotation"
            dense
            no-caps
            unelevated
            size="sm"
            toggle-color="primary"
            color="grey-2"
            text-color="grey-8"
            class="notation-mode-toggle"
            :options="notationOptions"
          >
            <q-tooltip>{{ t('diachronicViews.interviews.notationToggleTooltip') }}</q-tooltip>
          </q-btn-toggle>

          <q-separator vertical inset />

          <q-checkbox
            v-model="showDescriptems"
            dense
            size="xs"
            :label="t('diachronicViews.interviews.showDescriptems')"
          />
          <q-checkbox
            v-model="showSynchronic"
            dense
            size="xs"
            :label="t('diachronicViews.interviews.showMiniTree')"
          />
          <q-btn
            dense
            no-caps
            size="sm"
            :unelevated="showTranscript"
            :outline="!showTranscript"
            :color="showTranscript ? 'primary' : 'grey-8'"
            icon="mdi-text-box-outline"
            :label="t('diachronicViews.interviews.showTranscript')"
            @click="showTranscript = !showTranscript"
          />
        </div>
      </div>

      <!-- Body Splitter (below toolbar): Left = Model + Synchronic Editor, Right = Full-Height Transcript -->
      <div class="col workspace-body overflow-hidden">
        <q-splitter
          v-model="transcriptSplitter"
          class="interview-outer-splitter"
          before-class="column no-wrap overflow-hidden full-height"
          after-class="print-removed column no-wrap overflow-hidden full-height"
          :limits="showTranscript ? [25, 95] : [100, 100]"
          :disable="!showTranscript"
        >
          <template #before>
            <q-splitter
              v-model="modelEditorSplitter"
              class="fit"
              horizontal
              separator-class="bg-grey-3"
              separator-style="height: 3px"
              before-class="column no-scroll no-wrap model-pane-card"
              after-class="column no-scroll no-wrap synchronic-pane-card"
              :limits="editedSpecificSynchronicModelId ? [20, 82] : [100, 100]"
            >
              <template #before>
                <div ref="zoomSurfaceRef" class="zoom-canvas-surface col">
                  <VueZoomable
                    v-model:pan="canvasPan"
                    v-model:zoom="canvasZoom"
                    selector=".workspace-analysis-root"
                    class="fit"
                    :min-zoom="0.25"
                    :max-zoom="4"
                    :wheel-zoom-step="istore.settings.zoomStep"
                  >
                    <InterviewAnalysisCanvas
                      v-if="interview.analysis"
                      class="workspace-analysis-root"
                      :project-id="projectId"
                      :generic-graphs="genericGraphs"
                      :analysis-id="interview.analysis.id"
                      :show-descriptems="showDescriptems"
                      :show-synchronic="showSynchronic"
                      :layout-mode="diachronicLayoutMode"
                      :synchronic-notation="synchronicNotation"
                      @toggle-synchronic="showSynchronic = $event"
                    />
                  </VueZoomable>

                  <!-- Vertical floating zoom / fit / reset controls (top-left, matching SynchronicSvgGraph) -->
                  <div class="diachronic-floating-controls print-removed">
                    <q-btn
                      flat
                      dense
                      round
                      size="sm"
                      icon="mdi-plus"
                      :title="t('synchronicSvg.zoomIn')"
                      @click.stop="zoomDiachronicBy(1.25)"
                    />
                    <q-btn
                      flat
                      dense
                      round
                      size="sm"
                      icon="mdi-minus"
                      :title="t('synchronicSvg.zoomOut')"
                      @click.stop="zoomDiachronicBy(1 / 1.25)"
                    />
                    <q-separator class="q-my-xs full-width" />
                    <q-btn
                      flat
                      dense
                      round
                      size="sm"
                      icon="mdi-fit-to-screen-outline"
                      :title="t('synchronicSvg.fitToView')"
                      @click.stop="fitDiachronicToView()"
                    />
                    <q-btn
                      flat
                      dense
                      round
                      size="sm"
                      icon="mdi-magnify-remove-outline"
                      :title="t('synchronicSvg.resetZoom')"
                      @click.stop="resetDiachronicZoom()"
                    />
                  </div>
                </div>
              </template>

              <template #after>
                <div
                  v-if="editedSpecificSynchronicModelId"
                  ref="synchronicEditorRef"
                  class="synchronic-editor-wrapper column fit no-wrap"
                >
                  <SynchronicSvgModelEditor
                    ref="svgEditorRef"
                    class="col"
                    :project-id="projectId"
                    :model-id="editedSpecificSynchronicModelId"
                    :generic-graphs="genericGraphs"
                    v-model:notation="synchronicNotation"
                    :focused-node-id="highlightedSscId"
                    @clear-focus="clearHighlightedSsc"
                  />
                </div>
              </template>
            </q-splitter>
          </template>

          <!-- Right Transcript Column (below interview button bar, down to bottom of page) -->
          <template v-if="showTranscript" #after>
            <InterviewTranscriptPanel
              class="fit"
              :interview-id="interview.id"
              @focus-synchronic-category="onFocusSynchronicCategory"
            />
          </template>
        </q-splitter>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import VueZoomable from 'vue-zoomable'
import 'vue-zoomable/dist/style.css'
import DragElement from 'components/DragElement.vue'
import SynchronicSvgModelEditor from 'src/components/synchronicGraph/SynchronicSvgModelEditor.vue'
import type { SynchronicNotation } from 'src/utils/synchronicGraph/types'
import { useProjectStore } from 'stores/projectStore'
import { useInterfaceStore } from 'stores/interface'
import { useHistory } from 'stores/plugins/piniaHistory'
import { useDiachronicI18n } from 'src/composables/useDiachronicI18n'
import { useSharedGenericGraphs } from 'src/composables/useSharedGenericGraphs'
import { useSynchronicCategoryFocus } from 'src/composables/useSynchronicCategoryFocus'
import InterviewAnalysisCanvas, { type SpecificDiachronicLayoutMode } from './InterviewAnalysisCanvas.vue'
import InterviewTranscriptPanel from './InterviewTranscriptPanel.vue'

defineOptions({
  name: 'InterviewWorkspaceView'
})

const props = defineProps<{
  /** Active μPMT project identifier. */
  projectId: string
  /** Selected interview identifier. */
  interviewId: string
}>()

const store = useProjectStore()
const istore = useInterfaceStore()
const history = useHistory()
const { t } = useDiachronicI18n()

const { editedSpecificSynchronicModelId, highlightedMomentId } = storeToRefs(istore)

const workspaceRoot = ref<HTMLElement | null>(null)
const zoomSurfaceRef = ref<HTMLElement | null>(null)
const synchronicEditorRef = ref<HTMLElement | null>(null)
const svgEditorRef = ref<{ focusNode: (nodeId: string) => void } | null>(null)
const canvasPan = ref({ x: 0, y: 0 })
const canvasZoom = ref(1)
const {
  focusedSscId: highlightedSscId,
  focusRequest,
  clearFocusedSynchronicCategory
} = useSynchronicCategoryFocus()
const synchronicNotation = ref<SynchronicNotation>('uml')
const momentWidth = ref(200)
const showDescriptems = ref(true)
const showSynchronic = ref(true)
const showTranscript = ref(true)
const diachronicLayoutMode = ref<SpecificDiachronicLayoutMode>('stacked')
const transcriptSplitter = ref(72)
const modelEditorSplitter = ref(100)

const layoutModeOptions = computed(() => [
  {
    value: 'nested',
    label: t('diachronicViews.interviews.layoutNested'),
    icon: 'mdi-card-multiple-outline'
  },
  {
    value: 'stacked',
    label: t('diachronicViews.interviews.layoutStacked'),
    icon: 'mdi-sitemap-outline'
  }
])

const notationOptions = computed(() => [
  {
    value: 'uml',
    label: t('synchronicSvg.notationUml')
  },
  {
    value: 'historic',
    label: t('synchronicSvg.notationHistoric')
  }
])

const interview = computed(() => store.getInterview(props.interviewId))

const projectIdRef = computed(() => props.projectId)
const genericGraphs = useSharedGenericGraphs(projectIdRef)

// Initialize newMoment / newSSC naming indexes per project (matching ProjectInterviewSelection)
watch(
  () => props.projectId,
  (pid) => {
    if (!pid) return
    istore.resetIndexes(
      store.getSpecificSynchronicCategoryNamesByPrefix(pid, istore.SSCPrefix),
      store.getMomentsByProject(pid).map((moment) => moment.name)
    )
  },
  { immediate: true }
)

// Keep header interview context synchronized with the open interview
watch(
  interview,
  (current) => {
    istore.setCurrentInterview(current ?? null)
  },
  { immediate: true }
)

watch(showTranscript, (visible) => {
  transcriptSplitter.value = visible ? 72 : 100
})

// Automatically reveal the bottom synchronic editor pane whenever a model is opened
watch(
  editedSpecificSynchronicModelId,
  (modelId) => {
    if (modelId) {
      if (modelEditorSplitter.value > 75) {
        modelEditorSplitter.value = 52
      }
    } else {
      modelEditorSplitter.value = 100
    }
  },
  { immediate: true }
)

/**
 * Remove yellow highlight styling from any highlighted Specific Synchronic
 * Category inside the synchronic model editor.
 */
function clearHighlightedSsc (): void {
  const hadHighlight = Boolean(highlightedSscId.value)
  clearFocusedSynchronicCategory()
  if (hadHighlight && highlightedMomentId.value) {
    istore.setHighlightedMomentId('')
  }
}

/**
 * Pan the VueZoomable canvas so the highlighted moment is centered if
 * completely off-screen, or shifted minimally to be fully visible with padding
 * if partially clipped. Leaves pan untouched if already fully visible.
 */
async function ensureMomentVisibleInCanvas (momentId: string): Promise<void> {
  await nextTick()
  const surface = zoomSurfaceRef.value
  if (!surface) return
  const target = surface.querySelector(
    `[data-moment="${momentId}"] > .moment-card-column > .moment-box`
  ) ?? surface.querySelector(`[data-moment="${momentId}"]`)
  if (!target) return

  const viewRect = surface.getBoundingClientRect()
  const elRect = target.getBoundingClientRect()
  const pad = 24

  const completelyOutside =
    elRect.right <= viewRect.left ||
    elRect.left >= viewRect.right ||
    elRect.bottom <= viewRect.top ||
    elRect.top >= viewRect.bottom

  const fullyInside =
    elRect.left >= viewRect.left + pad &&
    elRect.right <= viewRect.right - pad &&
    elRect.top >= viewRect.top + pad &&
    elRect.bottom <= viewRect.bottom - pad

  if (fullyInside) return

  let dx = 0
  let dy = 0

  if (completelyOutside || elRect.width > viewRect.width - 2 * pad) {
    dx = (viewRect.left + viewRect.width / 2) - (elRect.left + elRect.width / 2)
  } else if (elRect.left < viewRect.left + pad) {
    dx = (viewRect.left + pad) - elRect.left
  } else if (elRect.right > viewRect.right - pad) {
    dx = (viewRect.right - pad) - elRect.right
  }

  if (completelyOutside || elRect.height > viewRect.height - 2 * pad) {
    dy = (viewRect.top + viewRect.height / 2) - (elRect.top + elRect.height / 2)
  } else if (elRect.top < viewRect.top + pad) {
    dy = (viewRect.top + pad) - elRect.top
  } else if (elRect.bottom > viewRect.bottom - pad) {
    dy = (viewRect.bottom - pad) - elRect.bottom
  }

  if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
    canvasPan.value = {
      x: Math.round(canvasPan.value.x + dx),
      y: Math.round(canvasPan.value.y + dy)
    }
  }
}

watch(highlightedMomentId, (momentId) => {
  if (momentId) {
    void ensureMomentVisibleInCanvas(momentId)
  }
})

async function applySynchronicFocus (
  payload: {
    sscId: string
    modelId: string
    momentId: string
  },
  options: { highlightMomentBox: boolean }
): Promise<void> {
  if (payload.momentId) {
    if (options.highlightMomentBox) {
      if (highlightedMomentId.value !== payload.momentId) {
        istore.setHighlightedMomentId(payload.momentId)
      } else {
        void ensureMomentVisibleInCanvas(payload.momentId)
      }
    } else {
      if (highlightedMomentId.value) {
        istore.setHighlightedMomentId('')
      }
      void ensureMomentVisibleInCanvas(payload.momentId)
    }
  }
  if (payload.modelId) {
    istore.setEditedSpecificSynchronicModelId(payload.modelId)
  }
  await nextTick()
  highlightedSscId.value = payload.sscId
  await nextTick()
  svgEditorRef.value?.focusNode(payload.sscId)
}

/**
 * Focus and strongly highlight a Specific Synchronic Category referenced by a
 * transcript descriptem (or toggle it off if already highlighted).
 */
async function onFocusSynchronicCategory (payload: {
  sscId: string
  modelId: string
  momentId: string
}): Promise<void> {
  if (highlightedSscId.value === payload.sscId) {
    clearHighlightedSsc()
    return
  }
  await applySynchronicFocus(payload, { highlightMomentBox: true })
}

watch(focusRequest, (req) => {
  if (!req) return
  void applySynchronicFocus(req, { highlightMomentBox: false })
})

watch(
  () => props.interviewId,
  () => {
    clearHighlightedSsc()
  }
)

function zoomDiachronicBy (factor: number): void {
  const next = Math.max(0.25, Math.min(4, Math.round(canvasZoom.value * factor * 100) / 100))
  canvasZoom.value = next
}

function fitDiachronicToView (): void {
  const surface = zoomSurfaceRef.value
  if (!surface) return
  const content = surface.querySelector<HTMLElement>('.analysis-root-row')
    ?? surface.querySelector<HTMLElement>('.workspace-analysis-root')
  if (!content) return

  const viewRect = surface.getBoundingClientRect()
  const elRect = content.getBoundingClientRect()
  if (viewRect.width <= 0 || viewRect.height <= 0 || elRect.width <= 0 || elRect.height <= 0) return

  const currentZoom = canvasZoom.value || 1
  const unscaledW = elRect.width / currentZoom
  const unscaledH = elRect.height / currentZoom
  const pad = 28
  const fitZoom = Math.min(
    (viewRect.width - pad * 2) / unscaledW,
    (viewRect.height - pad * 2) / unscaledH,
    1.25
  )
  const nextZoom = Math.max(0.25, Math.min(4, Math.round(fitZoom * 100) / 100))
  canvasZoom.value = nextZoom

  void nextTick(() => {
    const updatedView = surface.getBoundingClientRect()
    const updatedEl = content.getBoundingClientRect()
    const dx = (updatedView.left + updatedView.width / 2) - (updatedEl.left + updatedEl.width / 2)
    const dy = (updatedView.top + updatedView.height / 2) - (updatedEl.top + updatedEl.height / 2)
    canvasPan.value = {
      x: Math.round(canvasPan.value.x + dx),
      y: Math.round(canvasPan.value.y + dy)
    }
  })
}

function resetDiachronicZoom (): void {
  canvasZoom.value = 1
  canvasPan.value = { x: 0, y: 0 }
}

function createMoment (): void {
  if (!interview.value?.analysis) return
  const analysis = store.getAnalysis(interview.value.analysis.id)
  if (!analysis) return
  const moments = analysis.rootMoment.children
  if (moments.length) {
    const lastMoment = moments[moments.length - 1]
    if (lastMoment) {
      store.addMoment(istore.newMomentId(), lastMoment.id, 'after')
      istore.setModified(true)
    }
  } else {
    store.addMoment(istore.newMomentId(), analysis.rootMoment.id, `in:${analysis.rootMoment.id}`)
    istore.setModified(true)
  }
}

function onKeydownUndoRedo (event: KeyboardEvent): void {
  const target = event.target as HTMLElement | null
  if (
    target &&
    (target.tagName === 'INPUT' ||
      target.tagName === 'TEXTAREA' ||
      target.isContentEditable)
  ) {
    return
  }
  const mod = event.metaKey || event.ctrlKey
  if (!mod) return
  const key = event.key.toLowerCase()
  if (key === 'z' && !event.shiftKey) {
    if (history.canUndo) {
      event.preventDefault()
      history.undo()
    }
  } else if ((key === 'z' && event.shiftKey) || (key === 'y' && !event.metaKey)) {
    if (history.canRedo) {
      event.preventDefault()
      history.redo()
    }
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeydownUndoRedo)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeydownUndoRedo)
  istore.setCurrentInterview(null)
  istore.setEditedSpecificSynchronicModelId('')
})
</script>

<style scoped>
.interview-workspace-root {
  background-color: #fafafa;
  width: 100%;
  height: calc(100vh - 50px);
  overflow: hidden;
}

.interview-outer-splitter {
  width: 100%;
  height: 100%;
}

.view-header-bar {
  border-bottom: 1px solid #dcdcdc;
  min-height: 42px;
}

.view-toolbar {
  background: #f5f7fa;
  border-bottom: 1px solid #e2e8f0;
  min-height: 40px;
}

.moment-width-control {
  min-width: 210px;
}

.moment-width-slider {
  width: 110px;
}

.workspace-body {
  background: #fafafa;
}

.zoom-canvas-surface {
  background: #ffffff;
  overflow: hidden;
  position: relative;
}

.pane-mini-header {
  height: 28px;
  min-height: 28px;
  background: #f5f7fa;
  border-bottom: 1px solid #e2e8f0;
  font-size: 11.5px;
  font-weight: 700;
  color: #334155;
}

.synchronic-editor-wrapper {
  background: #ffffff;
  overflow: hidden;
}

.min-w-0 {
  min-width: 0;
}

.overflow-x-auto {
  overflow-x: auto;
}

.diachronic-floating-controls {
  position: absolute;
  top: 10px;
  left: 10px;
  z-index: 20;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: 6px 4px;
  background: rgba(255, 255, 255, 0.94);
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.08);
}

:deep(.controll__buttons) {
  display: none !important;
}

:deep(.diachronic-ssc-highlighted) {
  outline: 5px solid #facc15 !important;
  outline-offset: 2px;
  box-shadow: 0 0 0 8px rgba(250, 204, 21, 0.45) !important;
  position: relative;
  z-index: 12;
  cursor: pointer;
}
</style>
