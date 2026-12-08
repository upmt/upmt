<template>
  <!--
    Draggable, reorderable list of project Interviews for the left sidebar:
    - HTML5 drag & drop reordering persisted in Pinia ORM via atomic piniaHistory
      transactions (1-click Undo / Redo)
    - Comment bubble (`mdi-chat`) displayed next to the interview name whenever
      a non-empty note exists; clicking it opens the shared note editor dialog
    - Unified 3-dots (`⋮`) context menu with:
        1. Edit interview metadata...
        2. Add / Edit note...
  -->
  <div class="sidebar-interviews-wrapper">
    <q-list dense class="upmt-interviews">
      <div
        v-for="interview in orderedInterviews"
        :key="interview.id"
        class="interview-drag-row"
        :class="{
          'is-dragging': dragSourceId === interview.id,
          'is-drop-before': dropTargetId === interview.id && dropPosition === 'before',
          'is-drop-after': dropTargetId === interview.id && dropPosition === 'after'
        }"
        draggable="true"
        @dragstart="onDragStart(interview, $event)"
        @dragover="onDragOver(interview.id, $event)"
        @dragleave="onDragLeave(interview.id)"
        @drop="onDrop(interview.id, $event)"
        @dragend="onDragEnd"
      >
        <q-item
          clickable
          v-ripple
          dense
          class="interview-list-item"
          :active="!!currentInterviewId && interview.id === currentInterviewId"
          active-class="active-interview-item"
          :to="interviewLink(interview)"
          :title="interview.note || t('diachronicViews.common.openInterview')"
        >
          <q-item-section avatar class="interview-avatar">
            <q-icon
              :name="interview.isActive ? 'mdi-comment-text-outline' : 'mdi-comment-off-outline'"
              size="xs"
            />
          </q-item-section>

          <q-item-section class="interview-label-section min-w-0">
            <div class="row items-center no-wrap min-w-0 interview-label-row">
              <span class="ellipsis interview-label-text">
                {{ interview.label }}
              </span>
              <q-btn
                v-if="hasNote(interview)"
                flat
                dense
                round
                size="xs"
                icon="mdi-chat"
                class="interview-note-btn"
                :title="t('diachronicViews.interviews.editNote')"
                @click.prevent.stop="openNoteDialog(interview)"
              >
                <q-tooltip class="bg-blue-grey-2 text-black">
                  <pre class="interview-note-tooltip">{{ interview.note }}</pre>
                </q-tooltip>
              </q-btn>
            </div>
          </q-item-section>

          <q-item-section side class="interview-menu-side">
            <q-btn
              flat
              dense
              round
              size="xs"
              icon="mdi-dots-vertical"
              class="interview-menu-btn"
              :class="{ 'is-menu-open': openMenuInterviewId === interview.id }"
              @click.prevent.stop
            >
              <q-menu
                :model-value="openMenuInterviewId === interview.id"
                anchor="bottom right"
                self="top right"
                @update:model-value="(val) => { openMenuInterviewId = val ? interview.id : null }"
              >
                <div class="interview-ctx-menu" @click.stop>
                  <div class="interview-ctx-header row items-center justify-between no-wrap">
                    <div class="row items-center no-wrap ellipsis">
                      <q-icon
                        name="mdi-comment-text-outline"
                        size="15px"
                        class="q-mr-xs text-primary"
                      />
                      <span class="interview-ctx-title ellipsis">{{ interview.label }}</span>
                    </div>
                    <q-btn
                      flat
                      dense
                      round
                      size="xs"
                      icon="mdi-close"
                      @click="openMenuInterviewId = null"
                    />
                  </div>

                  <q-list dense class="interview-ctx-list">
                    <q-item
                      clickable
                      @click="openMetadataDialog(interview)"
                    >
                      <q-item-section avatar class="interview-ctx-avatar">
                        <q-icon name="mdi-card-account-details-outline" size="16px" color="primary" />
                      </q-item-section>
                      <q-item-section>
                        {{ t('diachronicViews.interviews.editMetadata') }}
                      </q-item-section>
                    </q-item>

                    <q-item
                      clickable
                      @click="openNoteDialog(interview)"
                    >
                      <q-item-section avatar class="interview-ctx-avatar">
                        <q-icon
                          :name="hasNote(interview) ? 'mdi-chat' : 'mdi-chat-outline'"
                          size="16px"
                        />
                      </q-item-section>
                      <q-item-section>
                        {{
                          hasNote(interview)
                            ? t('diachronicViews.interviews.editNote')
                            : t('diachronicViews.interviews.addNote')
                        }}
                      </q-item-section>
                    </q-item>

                    <q-separator class="q-my-xs" />

                    <q-item
                      clickable
                      class="text-negative"
                      @click="confirmDeleteInterview(interview)"
                    >
                      <q-item-section avatar class="interview-ctx-avatar">
                        <q-icon name="mdi-delete-outline" size="16px" color="negative" />
                      </q-item-section>
                      <q-item-section>
                        {{ t('diachronicViews.interviews.deleteInterview') }}
                      </q-item-section>
                    </q-item>
                  </q-list>
                </div>
              </q-menu>
            </q-btn>
          </q-item-section>
        </q-item>
      </div>
    </q-list>

    <q-item
      clickable
      v-ripple
      dense
      class="add-interview-item"
      @click="createDialogOpen = true"
    >
      <q-item-section avatar class="interview-avatar">
        <q-icon name="mdi-plus" size="xs" color="primary" />
      </q-item-section>
      <q-item-section class="add-interview-label">
        {{ t('diachronicViews.interviews.addInterview') }}
      </q-item-section>
    </q-item>

    <InterviewMetadataDialog
      v-model="metadataDialogOpen"
      :project-id="projectId"
      :interview-id="metadataInterviewId"
    />

    <InterviewCreateDialog
      v-model="createDialogOpen"
      :project-id="projectId"
      @created="onInterviewCreated"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useQuasar } from 'quasar'
import type Interview from 'stores/models/interview'
import { useProjectStore } from 'stores/projectStore'
import { useInterfaceStore } from 'stores/interface'
import { useHistory } from 'stores/plugins/piniaHistory'
import { useDiachronicI18n } from 'src/composables/useDiachronicI18n'
import { deleteInterviewAtomically } from 'src/utils/diachronic/interviewDeletion'
import InterviewMetadataDialog from './InterviewMetadataDialog.vue'
import InterviewCreateDialog from './InterviewCreateDialog.vue'

const INTERVIEW_REORDER_MIME = 'upmt/interview-reorder'

defineOptions({
  name: 'SidebarInterviewsList'
})

const props = withDefaults(defineProps<{
  projectId: string
  currentInterviewId?: string
}>(), {
  currentInterviewId: ''
})

const $q = useQuasar()
const router = useRouter()
const store = useProjectStore()
const istore = useInterfaceStore()
const history = useHistory()
const { t } = useDiachronicI18n()

const dragSourceId = ref<string | null>(null)
const dropTargetId = ref<string | null>(null)
const dropPosition = ref<'before' | 'after'>('before')
const openMenuInterviewId = ref<string | null>(null)
const metadataDialogOpen = ref(false)
const metadataInterviewId = ref('')
const createDialogOpen = ref(false)

const orderedInterviews = computed<Interview[]>(() => {
  void history.undoStack.length
  void history.redoStack.length
  if (!props.projectId) return []
  return store.getInterviewsByProject(props.projectId)
})

function hasNote (interview: Interview): boolean {
  return Boolean(interview.note?.trim())
}

function interviewLink (interview: { id: string; label: string }) {
  if (props.currentInterviewId) {
    return {
      name: 'interview-detail',
      params: { projectId: props.projectId, interviewId: interview.id }
    }
  }
  return {
    name: 'project',
    params: { projectId: props.projectId },
    query: { tab: interview.label }
  }
}

function onDragStart (interview: Interview, event: DragEvent): void {
  const dt = event.dataTransfer
  if (!dt) return
  dragSourceId.value = interview.id
  dt.effectAllowed = 'move'
  dt.setData(INTERVIEW_REORDER_MIME, interview.id)

  const ghost = document.createElement('div')
  ghost.textContent = interview.label
  Object.assign(ghost.style, {
    position: 'fixed',
    top: '-1000px',
    left: '-1000px',
    padding: '4px 10px',
    background: '#ffffff',
    color: '#0f172a',
    border: '1px solid #3b82f6',
    borderRadius: '6px',
    boxShadow: '0 4px 12px rgba(15, 23, 42, 0.16)',
    fontFamily: 'system-ui, -apple-system, sans-serif',
    fontSize: '12.5px',
    fontWeight: '600',
    whiteSpace: 'nowrap',
    pointerEvents: 'none',
    zIndex: '99999'
  })
  document.body.appendChild(ghost)
  dt.setDragImage(ghost, 12, 14)
  window.requestAnimationFrame(() => {
    ghost.remove()
  })
}

function isReorderDrag (event: DragEvent): boolean {
  if (dragSourceId.value) return true
  const types = event.dataTransfer?.types
  return Boolean(types && Array.from(types).includes(INTERVIEW_REORDER_MIME))
}

function onDragOver (targetId: string, event: DragEvent): void {
  if (!isReorderDrag(event)) return
  if (dragSourceId.value === targetId) return
  event.preventDefault()
  if (event.dataTransfer) {
    event.dataTransfer.dropEffect = 'move'
  }
  const el = event.currentTarget as HTMLElement | null
  if (el) {
    const rect = el.getBoundingClientRect()
    dropPosition.value = event.clientY < rect.top + rect.height / 2 ? 'before' : 'after'
  }
  dropTargetId.value = targetId
}

function onDragLeave (targetId: string): void {
  if (dropTargetId.value === targetId) {
    dropTargetId.value = null
  }
}

/**
 * Reorder interviews in Pinia ORM's underlying key insertion order inside a
 * single atomic `piniaHistory` transaction so Undo/Redo restores the exact
 * prior ordering across all views.
 */
function reorderInterviews (
  sourceId: string,
  targetId: string,
  position: 'before' | 'after'
): void {
  const currentIds = orderedInterviews.value.map((i) => i.id)
  const fromIdx = currentIds.indexOf(sourceId)
  const targetIdx = currentIds.indexOf(targetId)
  if (fromIdx === -1 || targetIdx === -1) return

  const nextIds = currentIds.filter((id) => id !== sourceId)
  let insertIdx = nextIds.indexOf(targetId)
  if (insertIdx === -1) return
  if (position === 'after') insertIdx += 1
  nextIds.splice(insertIdx, 0, sourceId)

  // No-op if order did not change
  if (nextIds.every((id, idx) => id === currentIds[idx])) return

  const projectIdSet = new Set(currentIds)
  const interviewPiniaStore = store.getRepo().Interview.piniaStore() as {
    $patch: (
      mutator: (state: { data: Record<string, Record<string, unknown>> }) => void
    ) => void
  }

  history.beginTransaction('Reorder interviews')
  try {
    interviewPiniaStore.$patch((state) => {
      const oldData = state.data
      const nextData: Record<string, Record<string, unknown>> = {}
      let insertedProjectOrder = false

      for (const [key, val] of Object.entries(oldData)) {
        if (projectIdSet.has(key)) {
          if (!insertedProjectOrder) {
            for (const orderedId of nextIds) {
              const rec = oldData[orderedId]
              if (rec) {
                nextData[orderedId] = rec
              }
            }
            insertedProjectOrder = true
          }
        } else {
          nextData[key] = val
        }
      }

      if (!insertedProjectOrder) {
        for (const orderedId of nextIds) {
          const rec = oldData[orderedId]
          if (rec) {
            nextData[orderedId] = rec
          }
        }
      }

      state.data = nextData
    })
    history.commitTransaction()
    istore.setModified(true)
  } catch (err) {
    if (history.isTransactionOpen) {
      history.rollbackTransaction()
    }
    throw err
  }
}

function onDrop (targetId: string, event: DragEvent): void {
  if (!isReorderDrag(event)) return
  event.preventDefault()
  const sourceId = dragSourceId.value || event.dataTransfer?.getData(INTERVIEW_REORDER_MIME) || ''
  const position = dropPosition.value
  dragSourceId.value = null
  dropTargetId.value = null

  if (!sourceId || sourceId === targetId) return
  reorderInterviews(sourceId, targetId, position)
}

function onDragEnd (): void {
  dragSourceId.value = null
  dropTargetId.value = null
}

function openMetadataDialog (interview: Interview): void {
  openMenuInterviewId.value = null
  metadataInterviewId.value = interview.id
  metadataDialogOpen.value = true
}

function openNoteDialog (interview: Interview): void {
  openMenuInterviewId.value = null
  const liveInterview = store.getInterview(interview.id) ?? interview
  $q.dialog({
    title: t('diachronicViews.interviews.noteDialogTitle'),
    message: t('diachronicViews.interviews.noteDialogPlaceholder'),
    prompt: {
      model: liveInterview.note || '',
      type: 'textarea'
    },
    cancel: true
  }).onOk((val: string) => {
    history.beginTransaction(`Update note on ${liveInterview.label || liveInterview.id}`)
    try {
      store.updateElement(liveInterview, { note: val ?? '' })
      history.commitTransaction()
      istore.setModified(true)
    } catch (err) {
      if (history.isTransactionOpen) {
        history.rollbackTransaction()
      }
      throw err
    }
  })
}

function onInterviewCreated (interviewId: string): void {
  void router.push({
    name: 'interview-detail',
    params: {
      projectId: props.projectId,
      interviewId
    }
  })
}

function confirmDeleteInterview (interview: Interview): void {
  openMenuInterviewId.value = null
  const label = interview.label || interview.name || interview.id
  $q.dialog({
    title: t('diachronicViews.interviews.deleteConfirmTitle'),
    message: t('diachronicViews.interviews.deleteConfirmMessage', { name: label }),
    cancel: true,
    persistent: true
  }).onOk(() => {
    const remaining = orderedInterviews.value.filter((i) => i.id !== interview.id)
    const wasCurrent = props.currentInterviewId === interview.id
    const deleted = deleteInterviewAtomically(interview.id)
    if (!deleted) return

    $q.notify({
      type: 'info',
      message: t('diachronicViews.interviews.deletedNotification', { name: label })
    })

    if (wasCurrent) {
      const next = remaining[0]
      if (next) {
        void router.replace(`/interviews/${props.projectId}/${next.id}`)
      } else {
        void router.replace(`/interviews/${props.projectId}`)
      }
    }
  })
}
</script>

<style scoped>
.interview-drag-row {
  position: relative;
  border-top: 2px solid transparent;
  border-bottom: 2px solid transparent;
  transition: opacity 0.12s ease;
}

.interview-drag-row.is-dragging {
  opacity: 0.42;
}

.interview-drag-row.is-drop-before {
  border-top-color: #2563eb;
}

.interview-drag-row.is-drop-after {
  border-bottom-color: #2563eb;
}

.interview-list-item {
  min-height: 28px;
  padding: 2px 4px 2px 8px;
}

.interview-avatar {
  min-width: 22px;
  padding-right: 4px;
}

.interview-label-row {
  gap: 3px;
}

.interview-label-text {
  font-size: 13px;
}

.interview-note-btn {
  flex-shrink: 0;
  color: #334155;
}

.interview-note-tooltip {
  font-family: sans-serif;
  margin: 0;
  white-space: pre-wrap;
}

.interview-menu-side {
  padding-left: 2px;
}

.interview-menu-btn {
  opacity: 0.45;
  transition: opacity 0.12s ease;
}

.interview-list-item:hover .interview-menu-btn,
.interview-list-item:focus-within .interview-menu-btn,
.interview-menu-btn.is-menu-open {
  opacity: 1;
}

.active-interview-item {
  background-color: #e3f2fd;
  color: #1565c0;
  font-weight: 700;
}

.interview-ctx-menu {
  width: 244px;
  background: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  overflow: hidden;
  font-size: 12.5px;
}

.interview-ctx-header {
  padding: 6px 8px 6px 10px;
  background: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
}

.interview-ctx-title {
  font-weight: 700;
  font-size: 12px;
  color: #0f172a;
}

.interview-ctx-list {
  padding: 4px 0;
}

.interview-ctx-avatar {
  min-width: 28px;
}

.min-w-0 {
  min-width: 0;
}

.add-interview-item {
  min-height: 26px;
  padding: 2px 6px;
  border-radius: 4px;
  color: #1976d2;
}

.add-interview-label {
  font-size: 12.5px;
  font-weight: 500;
}
</style>
