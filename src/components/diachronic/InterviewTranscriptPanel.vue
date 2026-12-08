<template>
  <!--
    Modular harmonized counterpart of `TextAnnotation.vue` for the isolated
    Interview Workspace. Preserves 100% of μPMT's transcript functionality:
    - Underlined used descriptems (single & double underline for multiple uses)
    - Colored marker annotations & metadata editing
    - Text selection & drag-and-drop to moments / synchronic categories
    - Pinned fixed-position right-click context menu that stays open at the
      exact same coordinates when highlighting moments or synchronic categories
  -->
  <div
    v-if="interview"
    class="interview-transcript-panel column fit no-wrap"
  >
    <!-- Top Transcript Toolbar (non-overlapping flex bar) -->
    <div class="transcript-toolbar row items-center q-px-xs q-gutter-xs no-wrap print-removed">
      <q-space />
      <q-btn
        size="xs"
        icon="mdi-cursor-text"
        :flat="selectionColor !== ''"
        dense
        @click="selectionColor = ''"
      />
      <q-btn
        v-for="color in ANNOTATION_COLORS"
        :key="color"
        size="xs"
        icon="mdi-marker"
        :flat="color !== selectionColor"
        dense
        :style="{ color }"
        @click="selectionColor = color"
      />
    </div>

    <!-- Scrollable Annotated Transcript Body -->
    <div
      ref="scrollBodyRef"
      class="transcript-scroll-body col q-pa-md"
      @contextmenu.prevent="onOpenContextMenu"
    >
      <AnnotatedText
        class="transcript-annotated-text"
        :text="interview.text"
        :annotations="annotations"
        :get-span-classes="getSpanClasses"
        :span-events="spanEvents"
        @dragstart="onDragStart($event)"
        @selection="textSelection"
      />
    </div>

    <!-- Fixed-Position Context Menu (stays open & fixed at click coordinates) -->
    <Teleport to="body">
      <div
        v-if="contextMenuVisible"
        ref="contextMenuRef"
        class="pinned-transcript-context-menu"
        :style="{ left: `${contextMenuPos.x}px`, top: `${contextMenuPos.y}px` }"
        @mousedown.stop
      >
        <div class="context-menu-header row items-center justify-between q-px-sm">
          <span class="context-menu-title">
            {{ t('diachronicViews.interviews.contextMenuTitle') }}
          </span>
          <q-btn
            flat
            dense
            round
            size="xs"
            icon="mdi-close"
            @click="closeContextMenu"
          />
        </div>

        <q-list dense class="context-menu-list">
          <q-item
            v-if="menuSelectionShorttext"
            key="current"
            clickable
          >
            <DragElement
              type="selection"
              :data="menuSelectionData"
            >
              <q-icon size="xs" name="mdi-select" class="q-mr-xs" />
              <span class="extract">{{ menuSelectionShorttext }}</span>
            </DragElement>
          </q-item>

          <q-item
            v-for="descriptem in menuDescriptems"
            :key="descriptem.id"
            clickable
            @click="onClickActiveDescriptem(descriptem.id)"
          >
            <DescriptemRepresentation
              class="full-width"
              :descriptem-id="descriptem.id"
              with-context
              :with-menu="false"
              is-readonly
            />
          </q-item>

          <q-separator v-if="menuDescriptems.length && menuAnnotations.length" />

          <q-item
            v-for="annotation in menuAnnotations"
            :key="annotation.id"
            clickable
          >
            <DragElement
              type="annotation"
              :data="annotation.id"
            >
              <q-icon
                size="xs"
                class="q-mr-xs"
                :style="{ backgroundColor: annotation.color || 'transparent' }"
                name="mdi-comment-quote-outline"
              />
              <span class="extract">{{ annotation.shorttext }}</span>
            </DragElement>
            <q-space />
            <q-btn
              size="xs"
              flat
              dense
              icon="mdi-delete-outline"
              @click.stop="annotationDelete(annotation.id)"
            />
          </q-item>
        </q-list>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, reactive, ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import AnnotatedText from 'components/AnnotatedText.vue'
import DescriptemRepresentation from 'components/DescriptemRepresentation.vue'
import DragElement from 'components/DragElement.vue'
import { ANNOTATION_COLORS, type TextSelection } from 'components/util'
import type Annotation from 'stores/models/annotation'
import type Descriptem from 'stores/models/descriptem'
import Moment from 'stores/models/moment'
import SpecificSynchronicCategory from 'stores/models/specificsynchroniccategory'
import { useProjectStore } from 'stores/projectStore'
import { useInterfaceStore } from 'stores/interface'
import { useHistory } from 'stores/plugins/piniaHistory'
import { ellipsize } from 'stores/util'
import { useDiachronicI18n } from 'src/composables/useDiachronicI18n'

/** Annotation span payload expected by `AnnotatedText`. */
interface BaseAnnotation {
  interviewId: string
  id: string
  start: number
  length: number
  color: string | null
  class: string
}

defineOptions({
  name: 'InterviewTranscriptPanel'
})

const props = defineProps<{
  /** Active interview identifier. */
  interviewId: string
}>()

const emit = defineEmits<{
  (e: 'focusSynchronicCategory', payload: { sscId: string; modelId: string; momentId: string }): void
}>()

const store = useProjectStore()
const istore = useInterfaceStore()
const history = useHistory()
const { t } = useDiachronicI18n()

const scrollBodyRef = ref<HTMLElement | null>(null)
const contextMenuRef = ref<HTMLElement | null>(null)
const contextMenuVisible = ref(false)
const contextMenuPos = reactive({ x: 0, y: 0 })
const selectionColor = ref('')

// Live hovered span items
const activeAnnotations = ref<Annotation[]>([])
const activeDescriptems = ref<Descriptem[]>([])
const currentSelection = ref<TextSelection | null>(null)

// Snapshot of items shown inside the pinned context menu (unaffected by hover/scroll)
const menuDescriptems = ref<Descriptem[]>([])
const menuAnnotations = ref<Annotation[]>([])
const menuSelectionShorttext = ref('')
const menuSelectionData = ref('{}')

const { highlightedDescriptemId } = storeToRefs(istore)

const interview = computed(() => store.getInterview(props.interviewId))

const interviewDescriptems = computed(() =>
  store
    .getDescriptemsByInterview(props.interviewId)
    .slice()
    .sort((a, b) => a.startIndex - b.startIndex)
)

function annotation2class (a: Annotation): string {
  const mapping: Record<string, string> = {
    '#7084b0': '2',
    '#7bcf7b': '4',
    '#ff9797': '1',
    '#ffdc97': '3'
  }
  return `category${mapping[a.color] ?? '9'}`
}

const annotations = computed<BaseAnnotation[]>(() => {
  const interviewAnnotations: BaseAnnotation[] = store
    .getInterviewAnnotations(props.interviewId)
    .map((a) => ({
      interviewId: a.interviewId,
      id: a.id,
      start: a.startIndex,
      length: a.endIndex - a.startIndex,
      color: a.color,
      class: annotation2class(a)
    }))

  const descriptemSpans: BaseAnnotation[] = interviewDescriptems.value.map((d) => ({
    interviewId: d.interviewId,
    id: d.id,
    start: d.startIndex,
    length: d.endIndex - d.startIndex,
    color: null,
    class: 'descriptem'
  }))

  return [...interviewAnnotations, ...descriptemSpans]
})

const selectionShorttext = computed(() => {
  if (!currentSelection.value) return ''
  const text = (interview.value?.text ?? '').slice(
    currentSelection.value.startIndex,
    currentSelection.value.endIndex
  )
  return ellipsize(text)
})

const currentSelectionDataAsString = computed(() =>
  currentSelection.value ? JSON.stringify(currentSelection.value) : '{}'
)

function getSpanClasses (span: { annotations: BaseAnnotation[] }): string {
  const classes = span.annotations.map((a) => a.class)
  const descriptemCount = classes.filter((c) => c === 'descriptem').length
  if (descriptemCount >= 2) {
    classes.push('descriptems')
    classes.push(`descriptems${descriptemCount}`)
  }
  return [...new Set(classes)].join(' ')
}

function updateActiveItems (spanAnnotations: BaseAnnotation[]): void {
  activeDescriptems.value = spanAnnotations
    .filter((a) => a.class === 'descriptem')
    .map((a) => store.getDescriptem(a.id))
    .filter((d): d is Descriptem => d !== null)
  activeAnnotations.value = spanAnnotations
    .filter((a) => a.class !== 'descriptem')
    .map((a) => store.getAnnotation(a.id))
    .filter((a): a is Annotation => a !== null)
}

const spanEvents = {
  mouseover: (_event: Event, spanAnnotations: BaseAnnotation[]) => {
    updateActiveItems(spanAnnotations)
  },
  contextmenu: (_event: Event, spanAnnotations: BaseAnnotation[]) => {
    updateActiveItems(spanAnnotations)
  }
}

/**
 * Open the pinned context menu at the exact mouse coordinates, snapshotting
 * the hovered descriptems/annotations so canvas panning or scrolling never
 * closes or moves the menu.
 */
function onOpenContextMenu (event: MouseEvent): void {
  const hasContent =
    activeDescriptems.value.length > 0 ||
    activeAnnotations.value.length > 0 ||
    selectionShorttext.value.length > 0

  if (!hasContent) {
    contextMenuVisible.value = false
    return
  }

  menuDescriptems.value = [...activeDescriptems.value]
  menuAnnotations.value = [...activeAnnotations.value]
  menuSelectionShorttext.value = selectionShorttext.value
  menuSelectionData.value = currentSelectionDataAsString.value

  const menuW = 330
  const menuH = 260
  contextMenuPos.x = Math.max(8, Math.min(window.innerWidth - menuW - 8, event.clientX))
  contextMenuPos.y = Math.max(8, Math.min(window.innerHeight - menuH - 8, event.clientY))
  contextMenuVisible.value = true
}

function closeContextMenu (): void {
  contextMenuVisible.value = false
}

function onDocumentMouseDown (event: MouseEvent): void {
  if (!contextMenuVisible.value) return
  const menuEl = contextMenuRef.value
  if (menuEl && menuEl.contains(event.target as Node)) return
  closeContextMenu()
}

function onDocumentKeyDown (event: KeyboardEvent): void {
  if (event.key === 'Escape' && contextMenuVisible.value) {
    closeContextMenu()
  }
}

function textSelection (data: { begin: number; end: number }): void {
  if (!interview.value) return
  currentSelection.value = {
    startIndex: data.begin,
    endIndex: data.end,
    interviewId: props.interviewId,
    text: interview.value.fragment(data.begin, data.end)
  }
  if (selectionColor.value) {
    history.beginTransaction('Add transcript annotation')
    try {
      store.addAnnotation(currentSelection.value, selectionColor.value)
      history.commitTransaction()
      istore.setModified(true)
    } catch (err) {
      if (history.isTransactionOpen) history.rollbackTransaction()
      throw err
    }
  }
}

function onDragStart (event: DragEvent): void {
  if (event.dataTransfer) {
    event.dataTransfer.setData('upmt/selection', currentSelectionDataAsString.value)
  }
}

function annotationDelete (identifier: string): void {
  history.beginTransaction('Delete transcript annotation')
  try {
    store.deleteAnnotation(identifier)
    history.commitTransaction()
    menuAnnotations.value = menuAnnotations.value.filter((a) => a.id !== identifier)
    istore.setModified(true)
  } catch (err) {
    if (history.isTransactionOpen) history.rollbackTransaction()
    throw err
  }
}

/**
 * Highlight and bring into view either the parent moment or parent specific
 * synchronic category of a descriptem while keeping the context menu open and
 * fixed at its current screen coordinates.
 */
function onClickActiveDescriptem (descriptemId: string): void {
  const fullDesc = store.getDescriptem(descriptemId)
  const parentId = fullDesc?.justification?.parentId
  if (!parentId) return
  const parent = store.getJustificationParent(parentId)
  if (!parent) return

  if (parent instanceof Moment) {
    istore.setHighlightedMomentId(parent.id)
    return
  }

  if (parent instanceof SpecificSynchronicCategory) {
    const graphs = store.getGenericSynchronicGraphs(parent.projectId)
    const info = graphs.instanceIdToContainerInfo[parent.id]
    if (info) {
      emit('focusSynchronicCategory', {
        sscId: parent.id,
        modelId: info.specificSynchronicModelId,
        momentId: info.momentId
      })
    }
  }
}

watch(highlightedDescriptemId, () => {
  const root = scrollBodyRef.value
  if (!root) return
  root
    .querySelectorAll('[data-annotation-ids].highlighted')
    .forEach((el) => el.classList.remove('highlighted'))
  if (highlightedDescriptemId.value) {
    const elements = root.querySelectorAll(
      `[data-annotation-ids*="${highlightedDescriptemId.value}"]`
    )
    elements.forEach((el) => el.classList.add('highlighted'))
    if (elements.length && elements[0]) {
      elements[0].scrollIntoView({ block: 'center', behavior: 'smooth' })
    }
  }
})

onMounted(() => {
  document.addEventListener('mousedown', onDocumentMouseDown)
  document.addEventListener('keydown', onDocumentKeyDown)
})

onUnmounted(() => {
  document.removeEventListener('mousedown', onDocumentMouseDown)
  document.removeEventListener('keydown', onDocumentKeyDown)
})
</script>

<style scoped>
.interview-transcript-panel {
  background: #ffffff;
  width: 100%;
  height: 100%;
  flex: 1 1 auto;
  min-height: 0;
  overflow: hidden;
}

.transcript-toolbar {
  height: 36px;
  min-height: 36px;
  background: #f5f7fa;
  border-bottom: 1px solid #e2e8f0;
}

.transcript-scroll-body {
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  line-height: 1.65;
  font-size: 13.5px;
}

.extract {
  font-style: italic;
}

.pinned-transcript-context-menu {
  position: fixed;
  z-index: 2600;
  min-width: 220px;
  max-width: 350px;
  max-height: 320px;
  background: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.22);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.context-menu-header {
  height: 28px;
  min-height: 28px;
  background: #f5f7fa;
  border-bottom: 1px solid #e2e8f0;
}

.context-menu-title {
  font-size: 11px;
  font-weight: 700;
  color: #475569;
}

.context-menu-list {
  overflow-y: auto;
  max-height: 290px;
}
</style>
