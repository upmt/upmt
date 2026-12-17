<template>
  <q-page class="textual-moments-page column no-wrap">
    <q-toolbar class="textual-toolbar bg-grey-1 text-dark">
      <q-select
        v-if="interviewOptions.length > 0"
        v-model="selectedInterviewId"
        :options="interviewOptions"
        option-value="value"
        option-label="label"
        emit-value
        map-options
        dense
        outlined
        class="interview-select"
        :label="t('interviewLabel')" />

      <DragElement
        v-if="rootMoment"
        type="moment"
        data=""
        class="q-ml-sm">
        <q-btn
          dense
          outline
          no-caps
          size="sm"
          icon="mdi-plus"
          :label="t('newMoment')"
          @click="createRootMoment">
          <q-tooltip>{{ t('newMomentTooltip') }}</q-tooltip>
        </q-btn>
      </DragElement>

      <q-btn
        v-if="rootMoment"
        flat
        dense
        size="sm"
        class="q-ml-xs"
        icon="mdi-arrow-expand-down"
        :title="t('expandAll')"
        @click="expandAll" />
      <q-btn
        v-if="rootMoment"
        flat
        dense
        size="sm"
        icon="mdi-arrow-expand-up"
        :title="t('collapseAll')"
        @click="collapseAll" />
      <q-btn
        v-if="interviewOptions.length > 0"
        flat
        dense
        size="sm"
        class="q-ml-xs"
        icon="mdi-swap-horizontal"
        :aria-label="t('swapPanes')"
        :title="t('swapPanes')"
        @click="toggleSwapPanes" />

      <q-space />

      <q-btn
        flat
        dense
        size="sm"
        icon="mdi-undo"
        :disable="!history.canUndo"
        :aria-label="t('undo')"
        :title="t('undo')"
        @click="history.undo()" />
      <q-btn
        flat
        dense
        size="sm"
        icon="mdi-redo"
        :disable="!history.canRedo"
        :aria-label="t('redo')"
        :title="t('redo')"
        @click="history.redo()" />
    </q-toolbar>

    <div
      v-if="!project || interviewOptions.length === 0"
      class="empty-state col flex flex-center text-grey-7 q-pa-lg">
      {{ t('noInterviews') }}
    </div>

    <q-splitter
      v-else
      v-model="splitterRatio"
      class="textual-splitter col"
      :limits="[20, 80]">
      <template #before>
        <div
          v-if="!isSwapped"
          ref="hierarchyPaneRef"
          class="hierarchy-pane q-pa-md">
          <template v-if="rootMoment && topLevelMoments.length > 0">
            <TextualMomentBlock
              v-for="(moment, index) in topLevelMoments"
              :key="moment.id"
              :momentId="moment.id"
              :momentPathKey="`${selectedInterview?.label ?? ''}::${moment.name}`"
              :parentMomentId="rootMoment.id"
              :previousSiblingId="index > 0 ? topLevelMoments[index - 1]?.id ?? null : null"
              :depth="0"
              :isLast="index === topLevelMoments.length - 1"
              :collapsedIds="collapsedIds"
              :descriptemOrderMap="descriptemOrderByMoment"
              @toggle-collapse="toggleCollapse"
              @reorder-descriptem="onReorderDescriptem" />
          </template>

          <DropZone
            v-else-if="rootMoment"
            :data="`in:${rootMoment.id}`"
            class="empty-root-dropzone"
            types="upmt/selection upmt/annotation upmt/descriptem upmt/moment"
            @selection="onDropInitialSelection"
            @annotation="onDropInitialAnnotation"
            @descriptem="onDropInitialDescriptem"
            @moment="onDropInitialMoment">
            <div class="empty-root-content">
              <p class="q-mb-sm">{{ t('emptyHierarchyHint') }}</p>
              <q-btn
                outline
                dense
                no-caps
                size="sm"
                icon="mdi-plus"
                :label="t('createFirstMoment')"
                @click="createRootMoment" />
            </div>
          </DropZone>
        </div>

        <div
          v-else
          class="transcript-pane"
          @click="onTranscriptClick">
          <TextAnnotation
            v-if="selectedInterviewId"
            class="fit transcript-scroll"
            :interviewId="selectedInterviewId" />
        </div>
      </template>

      <template #after>
        <div
          v-if="!isSwapped"
          class="transcript-pane"
          @click="onTranscriptClick">
          <TextAnnotation
            v-if="selectedInterviewId"
            class="fit transcript-scroll"
            :interviewId="selectedInterviewId" />
        </div>

        <div
          v-else
          ref="hierarchyPaneRef"
          class="hierarchy-pane q-pa-md">
          <template v-if="rootMoment && topLevelMoments.length > 0">
            <TextualMomentBlock
              v-for="(moment, index) in topLevelMoments"
              :key="moment.id"
              :momentId="moment.id"
              :momentPathKey="`${selectedInterview?.label ?? ''}::${moment.name}`"
              :parentMomentId="rootMoment.id"
              :previousSiblingId="index > 0 ? topLevelMoments[index - 1]?.id ?? null : null"
              :depth="0"
              :isLast="index === topLevelMoments.length - 1"
              :collapsedIds="collapsedIds"
              :descriptemOrderMap="descriptemOrderByMoment"
              @toggle-collapse="toggleCollapse"
              @reorder-descriptem="onReorderDescriptem" />
          </template>

          <DropZone
            v-else-if="rootMoment"
            :data="`in:${rootMoment.id}`"
            class="empty-root-dropzone"
            types="upmt/selection upmt/annotation upmt/descriptem upmt/moment"
            @selection="onDropInitialSelection"
            @annotation="onDropInitialAnnotation"
            @descriptem="onDropInitialDescriptem"
            @moment="onDropInitialMoment">
            <div class="empty-root-content">
              <p class="q-mb-sm">{{ t('emptyHierarchyHint') }}</p>
              <q-btn
                outline
                dense
                no-caps
                size="sm"
                icon="mdi-plus"
                :label="t('createFirstMoment')"
                @click="createRootMoment" />
            </div>
          </DropZone>
        </div>
      </template>
    </q-splitter>
  </q-page>
</template>

<script setup lang="ts">
/**
 * Textual top-to-bottom diachronic hierarchy editor for an interview's moments.
 * Supports horizontal pane swapping and bidirectional transcript-to-moment navigation.
 */
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { useProjectStore } from 'stores/projectStore'
import { useInterfaceStore } from 'stores/interface'
import { useHistory } from 'stores/plugins/piniaHistory'
import TextAnnotation from 'components/TextAnnotation.vue'
import DragElement from 'components/DragElement.vue'
import DropZone from 'components/DropZone.vue'
import TextualMomentBlock from 'components/custom/TextualMomentBlock.vue'
import {
  loadDescriptemOrderMap,
  parseTextSelection,
  saveDescriptemOrderMap
} from 'components/custom/textualMomentsUtils'
import { useTextualMomentsI18n } from 'components/custom/useTextualMomentsI18n'

defineOptions({
  name: 'TextualMomentsPage'
})

const props = defineProps<{
  projectId: string
}>()

const { t } = useTextualMomentsI18n()
const store = useProjectStore()
const istore = useInterfaceStore()
const history = useHistory()
const { highlightedDescriptemId, highlightedMomentId } = storeToRefs(istore)

const splitterRatio = ref(55)
const isSwapped = ref(false)
const selectedInterviewId = ref('')
const collapsedIds = ref<Set<string>>(new Set())
const descriptemOrderByMoment = ref<Record<string, string[]>>({})
const hierarchyPaneRef = ref<HTMLElement | null>(null)

const project = computed(() => {
  if (!props.projectId) {
    return null
  }
  store.activateProject(props.projectId)
  return store.getProject(props.projectId)
})

const interviewOptions = computed(() =>
  (project.value?.interviews ?? []).map(interview => ({
    label: interview.label,
    value: interview.id
  }))
)

const selectedInterview = computed(() =>
  selectedInterviewId.value ? store.getInterview(selectedInterviewId.value) : null
)

const analysis = computed(() =>
  selectedInterview.value?.analysis ? store.getAnalysis(selectedInterview.value.analysis.id) : null
)

const rootMoment = computed(() => analysis.value?.rootMoment ?? null)
const topLevelMoments = computed(() => rootMoment.value?.children ?? [])

watch(
  () => props.projectId,
  (projectId) => {
    collapsedIds.value = new Set()
    descriptemOrderByMoment.value = loadDescriptemOrderMap(projectId)
    const interviews = project.value?.interviews ?? []
    const currentId = istore.currentInterview?.id
    const matching = interviews.find(i => i.id === currentId)
    selectedInterviewId.value = matching?.id ?? interviews[0]?.id ?? ''
    if (projectId) {
      istore.resetIndexes(
        store.getSpecificSynchronicCategoryNamesByPrefix(projectId, istore.SSCPrefix),
        store.getMomentsByProject(projectId).map(m => m.name)
      )
    }
  },
  { immediate: true }
)

watch(selectedInterview, (interview) => {
  istore.setCurrentInterview(interview)
  collapsedIds.value = new Set()
}, { immediate: true })

function expandMoment (momentId: string) {
  if (collapsedIds.value.has(momentId)) {
    const next = new Set(collapsedIds.value)
    next.delete(momentId)
    collapsedIds.value = next
  }
}

async function scrollToElement (selector: string) {
  await nextTick()
  const element = hierarchyPaneRef.value?.querySelector(selector)
  if (element) {
    element.scrollIntoView({ block: 'center', behavior: 'smooth' })
  }
}

watch(highlightedDescriptemId, async (descriptemId) => {
  if (!descriptemId) {
    return
  }
  const descriptem = store.getDescriptem(descriptemId)
  const parentId = descriptem?.justification?.parentId
  if (parentId && store.getMoment(parentId)) {
    expandMoment(parentId)
  }
  await scrollToElement(`[data-descriptem="${descriptemId}"]`)
})

watch(highlightedMomentId, async (momentId) => {
  if (!momentId) {
    return
  }
  expandMoment(momentId)
  await scrollToElement(`[data-moment="${momentId}"]`)
})

function onTranscriptClick (event: MouseEvent) {
  const selection = window.getSelection()
  if (selection && !selection.isCollapsed) {
    return
  }
  const target = event.target as HTMLElement | null
  const span = target?.closest('[data-annotation-ids]') as HTMLElement | null
  if (!span) {
    return
  }
  const rawIds = span.getAttribute('data-annotation-ids') ?? ''
  const ids = rawIds.split(/[\s,]+/).filter(Boolean)
  for (const id of ids) {
    const descriptem = store.getDescriptem(id)
    const parentId = descriptem?.justification?.parentId
    if (descriptem && parentId && store.getMoment(parentId)) {
      expandMoment(parentId)
      highlightedDescriptemId.value = descriptem.id
      void scrollToElement(`[data-descriptem="${descriptem.id}"]`)
      return
    }
  }
}

function toggleSwapPanes () {
  isSwapped.value = !isSwapped.value
  splitterRatio.value = 100 - splitterRatio.value
}

function onReorderDescriptem (momentId: string, orderedIds: string[]) {
  const next = {
    ...descriptemOrderByMoment.value,
    [momentId]: orderedIds
  }
  descriptemOrderByMoment.value = next
  saveDescriptemOrderMap(props.projectId, next)
}

function toggleCollapse (momentId: string) {
  const next = new Set(collapsedIds.value)
  if (next.has(momentId)) {
    next.delete(momentId)
  } else {
    next.add(momentId)
  }
  collapsedIds.value = next
}

function expandAll () {
  collapsedIds.value = new Set()
}

function collapseAll () {
  if (!selectedInterviewId.value) {
    return
  }
  const moments = store.getMomentsByProject(props.projectId)
    .filter(m => m.interviewId === selectedInterviewId.value)
  const rootId = rootMoment.value?.id
  collapsedIds.value = new Set(moments.filter(m => m.id !== rootId).map(m => m.id))
}

function createRootMoment () {
  if (!rootMoment.value) {
    return
  }
  const moments = topLevelMoments.value
  const lastMoment = moments[moments.length - 1]
  if (lastMoment) {
    store.addMoment(istore.newMomentId(), lastMoment.id, 'after')
  } else {
    store.addMoment(istore.newMomentId(), rootMoment.value.id, `in:${rootMoment.value.id}`)
  }
}

function onDropInitialSelection (selectionData: string) {
  const selection = parseTextSelection(selectionData)
  if (selection && rootMoment.value) {
    store.addMoment(istore.newMomentId(), rootMoment.value.id, `in:${rootMoment.value.id}`, selection)
  }
}

function onDropInitialAnnotation (annotationId: string) {
  const annotation = store.getAnnotation(annotationId)
  if (annotation && rootMoment.value) {
    store.addMoment(istore.newMomentId(), rootMoment.value.id, `in:${rootMoment.value.id}`, {
      startIndex: annotation.startIndex,
      endIndex: annotation.endIndex,
      interviewId: annotation.interviewId
    })
  }
}

function onDropInitialDescriptem (descriptemId: string) {
  const descriptem = store.getDescriptem(descriptemId)
  if (descriptem && rootMoment.value) {
    store.addMoment(istore.newMomentId(), rootMoment.value.id, `in:${rootMoment.value.id}`, {
      startIndex: descriptem.startIndex,
      endIndex: descriptem.endIndex,
      interviewId: descriptem.interviewId
    })
  }
}

function onDropInitialMoment () {
  createRootMoment()
}

function onKeydown (event: KeyboardEvent) {
  const target = event.target as HTMLElement | null
  if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
    return
  }
  const isMod = event.metaKey || event.ctrlKey
  if (!isMod) {
    return
  }
  if (event.key.toLowerCase() === 'z' && !event.shiftKey) {
    event.preventDefault()
    history.undo()
  } else if ((event.key.toLowerCase() === 'z' && event.shiftKey) || event.key.toLowerCase() === 'y') {
    event.preventDefault()
    history.redo()
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
  istore.setCurrentInterview(null)
})
</script>

<style scoped>
.textual-moments-page {
  height: calc(100vh - var(--header-height, 50px));
  max-height: calc(100vh - var(--header-height, 50px));
  overflow: hidden;
}

.textual-toolbar {
  min-height: 44px;
  border-bottom: 1px solid #e0e0e0;
  flex: 0 0 auto;
}

.interview-select {
  min-width: 220px;
}

.textual-splitter {
  min-height: 0;
  overflow: hidden;
}

.hierarchy-pane {
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  position: relative;
}

.transcript-pane {
  height: 100%;
  overflow: hidden;
  position: relative;
}

.transcript-scroll {
  overflow-y: auto;
}

.empty-root-dropzone {
  min-height: 160px;
  border: 2px dashed #c8d1da;
  border-radius: 6px;
  align-items: center;
  justify-content: center;
  padding: 24px;
}

.empty-root-content {
  text-align: center;
  color: #57606a;
}
</style>
