<template>
  <!--
    Compact modal widget to edit an Interview's editable metadata fields
    (name, participant, and date), persisted via a single atomic piniaHistory
    transaction for clean Undo/Redo.
  -->
  <q-dialog
    :model-value="modelValue"
    @update:model-value="emit('update:modelValue', $event)"
  >
    <q-card class="interview-metadata-dialog">
      <q-card-section class="imd-header row items-center justify-between no-wrap">
        <div class="row items-center no-wrap q-gutter-xs min-w-0">
          <q-icon name="mdi-card-account-details-outline" size="18px" color="primary" />
          <span class="text-subtitle2 text-weight-bold ellipsis">
            {{ t('diachronicViews.interviews.metadataDialogTitle') }}
          </span>
        </div>
        <q-btn flat dense round size="xs" icon="mdi-close" @click="close" />
      </q-card-section>

      <q-card-section class="q-pt-sm q-pb-sm q-gutter-sm">
        <q-input
          v-model="draft.name"
          dense
          outlined
          autofocus
          :label="t('diachronicViews.interviews.fieldName')"
          @keyup.enter="save"
        />

        <q-input
          v-model="draft.participantName"
          dense
          outlined
          :label="t('diachronicViews.interviews.fieldParticipant')"
          @keyup.enter="save"
        />

        <q-input
          v-model="draft.date"
          dense
          outlined
          :label="t('diachronicViews.interviews.fieldDate')"
          @keyup.enter="save"
        />
      </q-card-section>

      <q-card-actions align="right" class="q-px-md q-pb-sm">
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
          color="primary"
          :label="t('synchronicSvg.ok')"
          @click="save"
        />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import { reactive, watch } from 'vue'
import { useProjectStore } from 'stores/projectStore'
import { useInterfaceStore } from 'stores/interface'
import { useHistory } from 'stores/plugins/piniaHistory'
import { useDiachronicI18n } from 'src/composables/useDiachronicI18n'

defineOptions({
  name: 'InterviewMetadataDialog'
})

const props = defineProps<{
  modelValue: boolean
  projectId: string
  interviewId: string
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
}>()

const store = useProjectStore()
const istore = useInterfaceStore()
const history = useHistory()
const { t } = useDiachronicI18n()

const draft = reactive({
  name: '',
  participantName: '',
  date: ''
})

watch(
  () => [props.modelValue, props.interviewId] as const,
  ([open, id]) => {
    if (!open || !id) return
    const interview = store.getInterview(id)
    if (!interview) return
    draft.name = interview.name || ''
    draft.participantName = interview.participantName || ''
    draft.date = interview.date || ''
  },
  { immediate: true }
)

function close (): void {
  emit('update:modelValue', false)
}

function save (): void {
  const interview = props.interviewId ? store.getInterview(props.interviewId) : null
  if (!interview) {
    close()
    return
  }

  history.beginTransaction(`Update metadata on ${interview.label || interview.id}`)
  try {
    store.updateElement(interview, {
      name: draft.name.trim(),
      participantName: draft.participantName.trim(),
      date: draft.date.trim()
    })
    history.commitTransaction()
    istore.setModified(true)
  } catch (err) {
    if (history.isTransactionOpen) {
      history.rollbackTransaction()
    }
    throw err
  }
  close()
}
</script>

<style scoped>
.interview-metadata-dialog {
  width: 360px;
  max-width: 92vw;
  border-radius: 10px;
}

.imd-header {
  background: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
  padding: 8px 10px 8px 14px;
}

.min-w-0 {
  min-width: 0;
}
</style>
