<template>
  <!--
    Shared Quasar interview filter bar displayed at the top of each diachronic view.
    Allows toggling individual interviews in/out of the active analysis corpus.
  -->
  <div class="interview-filter-bar row items-center q-gutter-xs no-wrap">
    <span class="text-caption text-weight-bold text-grey-8 q-mr-xs">
      {{ t('diachronicViews.common.interviewsFilter') }}
    </span>
    <q-chip
      v-for="item in interviews"
      :key="item.id"
      clickable
      dense
      square
      size="sm"
      :outline="!activeIds.includes(item.id)"
      :color="activeIds.includes(item.id) ? 'primary' : 'grey-6'"
      :text-color="activeIds.includes(item.id) ? 'white' : 'grey-8'"
      icon="mdi-comment-text-outline"
      @click="emit('toggle', item.id)"
    >
      {{ item.name }}
      <span v-if="item.participantName" class="q-ml-xs text-weight-regular">
        ({{ item.participantName }})
      </span>
    </q-chip>
    <q-btn
      v-if="activeIds.length < interviews.length"
      flat
      dense
      size="xs"
      color="primary"
      icon="mdi-restore"
      :label="t('diachronicViews.common.resetFilters')"
      no-caps
      @click="emit('reset')"
    />
  </div>
</template>

<script setup lang="ts">
import { useDiachronicI18n } from 'src/composables/useDiachronicI18n'
import type { ParsedInterviewSummary } from 'src/utils/diachronic/types'

defineOptions({
  name: 'InterviewFilterBar'
})

defineProps<{
  /** All interviews available in the current project. */
  interviews: ParsedInterviewSummary[]
  /** IDs of interviews currently included in the analysis. */
  activeIds: string[]
}>()

const emit = defineEmits<{
  (e: 'toggle', interviewId: string): void
  (e: 'reset'): void
}>()

const { t } = useDiachronicI18n()
</script>

<style scoped>
.interview-filter-bar {
  overflow-x: auto;
}
</style>
