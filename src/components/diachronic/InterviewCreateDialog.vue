<template>
  <!--
    Redesigned Interview creation dialog matching the harmonized uPMT V2 style:
    collects interview metadata (name*, participant, date, optional note) and
    transcript text (via direct paste, file picker button, or drag-and-drop of
    a text file), and creates the interview + initial Analysis/Moment atomically
    inside a single `piniaHistory` transaction for clean Undo/Redo.
  -->
  <q-dialog
    :model-value="modelValue"
    @update:model-value="onDialogToggle"
  >
    <q-card class="interview-create-dialog">
      <q-card-section class="icd-header row items-center justify-between no-wrap">
        <div class="row items-center no-wrap q-gutter-xs min-w-0">
          <q-icon name="mdi-comment-plus-outline" size="18px" color="primary" />
          <span class="text-subtitle2 text-weight-bold ellipsis">
            {{ t('diachronicViews.interviews.createDialogTitle') }}
          </span>
        </div>
        <q-btn flat dense round size="xs" icon="mdi-close" @click="close" />
      </q-card-section>

      <q-form @submit.prevent="createInterview">
        <q-card-section class="q-pt-sm q-pb-sm q-gutter-sm">
          <div class="text-caption text-grey-7">
            {{ t('diachronicViews.interviews.createDialogSubtitle') }}
          </div>

          <div class="row q-col-gutter-sm">
            <div class="col-12 col-sm-5">
              <q-input
                v-model="draft.name"
                dense
                outlined
                autofocus
                :label="`${t('diachronicViews.interviews.fieldName')} *`"
              />
            </div>
            <div class="col-12 col-sm-4">
              <q-input
                v-model="draft.participantName"
                dense
                outlined
                :label="t('diachronicViews.interviews.fieldParticipant')"
              />
            </div>
            <div class="col-12 col-sm-3">
              <q-input
                v-model="draft.date"
                dense
                outlined
                type="date"
                stack-label
                :label="t('diachronicViews.interviews.fieldDate')"
              />
            </div>
          </div>

          <q-input
            v-model="draft.note"
            dense
            outlined
            autogrow
            :label="t('diachronicViews.interviews.fieldNote')"
          />

          <!-- Transcript text area with file open button + drag-and-drop -->
          <div
            class="icd-text-section"
            :class="{ 'is-file-dragover': isFileDragOver }"
            @dragover.prevent="isFileDragOver = true"
            @dragleave="isFileDragOver = false"
            @drop.prevent="onFileDrop"
          >
            <div class="row items-center justify-between q-mb-xs q-gutter-xs">
              <div class="row items-center q-gutter-xs min-w-0">
                <span class="text-caption text-weight-medium text-grey-8">
                  {{ t('diachronicViews.interviews.fieldText') }}
                </span>
                <q-badge
                  v-if="loadedFileName"
                  color="blue-1"
                  text-color="primary"
                  class="ellipsis icd-file-badge"
                >
                  <q-icon name="mdi-file-document-outline" size="12px" class="q-mr-xs" />
                  {{ loadedFileName }}
                </q-badge>
              </div>
              <q-btn
                unelevated
                dense
                no-caps
                size="sm"
                color="primary"
                icon="mdi-file-upload-outline"
                class="q-px-sm text-weight-medium icd-open-file-btn"
                :label="t('diachronicViews.interviews.openTextFile')"
                @click="triggerFilePicker"
              />
              <input
                ref="fileInputRef"
                type="file"
                accept=".txt,.md,.csv,.tsv,text/*"
                class="icd-hidden-input"
                @change="onFileInputChange"
              />
            </div>

            <q-input
              v-model="draft.text"
              outlined
              dense
              type="textarea"
              :rows="8"
              :placeholder="t('diachronicViews.interviews.fieldTextPlaceholder')"
              class="icd-textarea"
            />
            <div class="row items-center justify-between text-caption text-grey-6 q-mt-xs">
              <span>{{ t('diachronicViews.interviews.dropFileHint') }}</span>
              <span v-if="draft.text.length > 0">
                {{ t('diachronicViews.interviews.charCount', { count: draft.text.length }) }}
              </span>
            </div>
          </div>
        </q-card-section>

        <q-card-actions align="right" class="q-px-md q-pb-sm icd-actions">
          <q-btn
            flat
            dense
            no-caps
            color="grey-7"
            :label="t('synchronicSvg.cancel')"
            @click="close"
          />
          <q-btn
            unelevated
            dense
            no-caps
            type="submit"
            color="primary"
            icon="mdi-plus"
            :disable="!canCreate"
            :label="t('diachronicViews.interviews.createAction')"
          />
        </q-card-actions>
      </q-form>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import { useQuasar } from 'quasar'
import { useProjectStore } from 'stores/projectStore'
import { useInterfaceStore } from 'stores/interface'
import { useHistory } from 'stores/plugins/piniaHistory'
import { useDiachronicI18n } from 'src/composables/useDiachronicI18n'

defineOptions({
  name: 'InterviewCreateDialog'
})

const props = defineProps<{
  modelValue: boolean
  projectId: string
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
  (e: 'created', interviewId: string): void
}>()

const $q = useQuasar()
const store = useProjectStore()
const istore = useInterfaceStore()
const history = useHistory()
const { t } = useDiachronicI18n()

const fileInputRef = ref<HTMLInputElement | null>(null)
const loadedFileName = ref('')
const isFileDragOver = ref(false)

const draft = reactive({
  name: '',
  participantName: '',
  date: '',
  note: '',
  text: ''
})

const canCreate = computed(() =>
  draft.name.trim().length > 0 && draft.text.trim().length > 0
)

function resetDraft (): void {
  const existingCount = props.projectId
    ? store.getInterviewsByProject(props.projectId).length
    : 0
  draft.name = `Interview ${existingCount + 1}`
  draft.participantName = ''
  draft.date = new Date().toISOString().slice(0, 10)
  draft.note = ''
  draft.text = ''
  loadedFileName.value = ''
  isFileDragOver.value = false
  if (fileInputRef.value) {
    fileInputRef.value.value = ''
  }
}

watch(
  () => props.modelValue,
  (open) => {
    if (open) {
      resetDraft()
    }
  }
)

function onDialogToggle (val: boolean): void {
  emit('update:modelValue', val)
}

function close (): void {
  emit('update:modelValue', false)
}

function triggerFilePicker (): void {
  fileInputRef.value?.click()
}

function loadTextFile (file: File): void {
  const reader = new FileReader()
  reader.onload = () => {
    draft.text = typeof reader.result === 'string' ? reader.result : ''
    loadedFileName.value = file.name
  }
  reader.onerror = () => {
    $q.notify({
      type: 'negative',
      message: t('diachronicViews.interviews.fileReadError', {
        message: reader.error?.message || 'Unknown error'
      })
    })
  }
  reader.readAsText(file)
}

function onFileInputChange (event: Event): void {
  const input = event.target as HTMLInputElement | null
  const file = input?.files?.[0]
  if (file) {
    loadTextFile(file)
  }
}

function onFileDrop (event: DragEvent): void {
  isFileDragOver.value = false
  const file = event.dataTransfer?.files?.[0]
  if (file) {
    loadTextFile(file)
  }
}

function createInterview (): void {
  if (!canCreate.value || !props.projectId) return

  const name = draft.name.trim()
  const participantName = draft.participantName.trim()
  const date = draft.date.trim()
  const note = draft.note.trim()
  const text = draft.text

  let createdId = ''
  history.beginTransaction(`Create interview "${name}"`)
  try {
    const created = store.getRepo().Interview.save({
      name,
      participantName,
      note,
      date,
      text,
      projectId: props.projectId,
      parentId: props.projectId,
      annotations: [],
      analysis: {
        name: '',
        projectId: props.projectId,
        rootMoment: {
          name: 'Root moment',
          projectId: props.projectId,
          children: [
            {
              name: 'Moment 1',
              projectId: props.projectId,
              isExpanded: true,
              specificsynchronicmodel: {
                name: 'Initial',
                projectId: props.projectId,
                categories: []
              },
              justification: {
                name: '',
                projectId: props.projectId,
                descriptems: []
              }
            }
          ]
        }
      }
    })
    createdId = created.id

    const rootMoment = created.analysis?.rootMoment
    if (rootMoment) {
      store.updateMoment(rootMoment.id, {
        interviewId: created.id,
        projectId: props.projectId
      })
      const firstChild = rootMoment.children?.[0]
      if (firstChild) {
        store.updateMoment(firstChild.id, {
          interviewId: created.id,
          projectId: props.projectId
        })
      }
    }

    history.commitTransaction()
    istore.setModified(true)
  } catch (err) {
    if (history.isTransactionOpen) {
      history.rollbackTransaction()
    }
    throw err
  }

  $q.notify({
    type: 'info',
    message: t('diachronicViews.interviews.createdNotification', { name })
  })
  close()
  if (createdId) {
    emit('created', createdId)
  }
}
</script>

<style scoped>
.interview-create-dialog {
  width: 620px;
  max-width: 94vw;
  border-radius: 10px;
}

.icd-header {
  background: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
  padding: 8px 10px 8px 14px;
}

.icd-text-section {
  border: 1px solid transparent;
  border-radius: 6px;
  padding: 4px;
  margin: -4px;
  transition: border-color 0.12s ease, background-color 0.12s ease;
}

.icd-text-section.is-file-dragover {
  border-color: #2563eb;
  border-style: dashed;
  background-color: #eff6ff;
}

.icd-hidden-input {
  display: none;
}

.icd-file-badge {
  max-width: 210px;
  font-size: 11px;
}

.icd-textarea :deep(textarea) {
  font-size: 13px;
  line-height: 1.45;
}

.icd-actions {
  border-top: 1px solid #f1f5f9;
}

.min-w-0 {
  min-width: 0;
}
</style>
