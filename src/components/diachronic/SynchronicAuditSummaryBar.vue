<template>
  <!--
    Reusable health & filter toolbar for the Generic Synchronic Model audit.
    Displays the 3 diagnostic severity levels (Errors, Warnings, Convergence)
    plus targeted quick-filter chips and a live search field.
  -->
  <div class="synchronic-audit-summary-bar row items-center q-px-md q-py-xs q-gutter-xs">
    <q-btn
      dense
      no-caps
      size="sm"
      :unelevated="activeFilter === 'all'"
      :outline="activeFilter !== 'all'"
      :color="activeFilter === 'all' ? 'primary' : 'grey-7'"
      :label="t('diachronicViews.synchronicOrganizer.filterAll', { count: counts.totalCategories })"
      @click="emit('update:activeFilter', 'all')"
    />

    <q-btn
      dense
      no-caps
      size="sm"
      icon="mdi-alert-circle-outline"
      :unelevated="activeFilter === 'error'"
      :outline="activeFilter !== 'error'"
      :color="counts.error > 0 ? 'negative' : 'grey-6'"
      :label="t('diachronicViews.synchronicOrganizer.filterErrors', { count: counts.error })"
      @click="toggleFilter('error')"
    />

    <q-btn
      dense
      no-caps
      size="sm"
      icon="mdi-alert-outline"
      :unelevated="activeFilter === 'warning'"
      :outline="activeFilter !== 'warning'"
      :color="counts.warning > 0 ? 'warning' : 'grey-6'"
      :text-color="activeFilter === 'warning' ? 'dark' : undefined"
      :label="t('diachronicViews.synchronicOrganizer.filterWarnings', { count: counts.warning })"
      @click="toggleFilter('warning')"
    />

    <q-separator vertical inset class="q-mx-xs" />

    <q-chip
      clickable
      dense
      square
      size="sm"
      icon="mdi-source-branch"
      :outline="activeFilter !== 'multi_parent'"
      :color="activeFilter === 'multi_parent' ? 'amber-9' : (counts.multiParent > 0 ? 'amber-9' : 'grey-6')"
      :text-color="activeFilter === 'multi_parent' ? 'white' : 'amber-10'"
      @click="toggleFilter('multi_parent')"
    >
      {{ t('diachronicViews.synchronicOrganizer.filterMultiParent', { count: counts.multiParent }) }}
    </q-chip>

    <q-chip
      clickable
      dense
      square
      size="sm"
      icon="mdi-file-tree-outline"
      :outline="activeFilter !== 'partial_root'"
      :color="activeFilter === 'partial_root' ? 'amber-9' : (counts.partialRoot > 0 ? 'amber-9' : 'grey-6')"
      :text-color="activeFilter === 'partial_root' ? 'white' : 'amber-10'"
      @click="toggleFilter('partial_root')"
    >
      {{ t('diachronicViews.synchronicOrganizer.filterPartialRoots', { count: counts.partialRoot }) }}
    </q-chip>

    <q-chip
      clickable
      dense
      square
      size="sm"
      icon="mdi-comment-alert-outline"
      :outline="activeFilter !== 'missing_descriptem'"
      :color="activeFilter === 'missing_descriptem' ? 'amber-9' : (counts.missingDescriptem > 0 ? 'amber-9' : 'grey-6')"
      :text-color="activeFilter === 'missing_descriptem' ? 'white' : 'amber-10'"
      @click="toggleFilter('missing_descriptem')"
    >
      {{ t('diachronicViews.synchronicOrganizer.filterMissingDescriptem', { count: counts.missingDescriptem }) }}
    </q-chip>

    <q-separator vertical inset class="q-mx-xs" />

    <q-chip
      clickable
      dense
      square
      size="sm"
      icon="mdi-content-duplicate"
      :outline="activeFilter !== 'near_duplicate'"
      :color="activeFilter === 'near_duplicate' ? 'light-blue-8' : (counts.nearDuplicate > 0 ? 'light-blue-8' : 'grey-6')"
      :text-color="activeFilter === 'near_duplicate' ? 'white' : 'light-blue-10'"
      @click="toggleFilter('near_duplicate')"
    >
      {{ t('diachronicViews.synchronicOrganizer.filterNearDuplicates', { count: counts.nearDuplicate }) }}
    </q-chip>

    <q-chip
      clickable
      dense
      square
      size="sm"
      icon="mdi-folder-outline"
      :outline="activeFilter !== 'no_parent'"
      :color="activeFilter === 'no_parent' ? 'light-blue-8' : (counts.noParent > 0 ? 'light-blue-8' : 'grey-6')"
      :text-color="activeFilter === 'no_parent' ? 'white' : 'light-blue-10'"
      @click="toggleFilter('no_parent')"
    >
      {{ t('diachronicViews.synchronicOrganizer.filterNoParent', { count: counts.noParent }) }}
    </q-chip>

    <q-chip
      clickable
      dense
      square
      size="sm"
      icon="mdi-numeric-1-circle-outline"
      :outline="activeFilter !== 'singleton'"
      :color="activeFilter === 'singleton' ? 'light-blue-8' : (counts.singleton > 0 ? 'light-blue-8' : 'grey-6')"
      :text-color="activeFilter === 'singleton' ? 'white' : 'light-blue-10'"
      @click="toggleFilter('singleton')"
    >
      {{ t('diachronicViews.synchronicOrganizer.filterSingletons', { count: counts.singleton }) }}
    </q-chip>

    <q-chip
      v-if="counts.defaultName > 0"
      clickable
      dense
      square
      size="sm"
      icon="mdi-tag-off-outline"
      :outline="activeFilter !== 'default_name'"
      :color="activeFilter === 'default_name' ? 'light-blue-8' : 'light-blue-8'"
      :text-color="activeFilter === 'default_name' ? 'white' : 'light-blue-10'"
      @click="toggleFilter('default_name')"
    >
      {{ t('diachronicViews.synchronicOrganizer.filterDefaultNames', { count: counts.defaultName }) }}
    </q-chip>

    <q-space />

    <q-input
      :model-value="searchQuery"
      dense
      outlined
      clearable
      class="audit-search-input"
      :placeholder="t('diachronicViews.synchronicOrganizer.searchPlaceholder')"
      @update:model-value="emit('update:searchQuery', String($event ?? ''))"
    >
      <template #prepend>
        <q-icon name="mdi-magnify" size="xs" />
      </template>
    </q-input>
  </div>
</template>

<script setup lang="ts">
import { useDiachronicI18n } from 'src/composables/useDiachronicI18n'
import type {
  SynchronicAuditCounts,
  SynchronicAuditFilter
} from 'src/utils/diachronic/synchronicAudit'

defineOptions({
  name: 'SynchronicAuditSummaryBar'
})

const props = defineProps<{
  /** Aggregate issue and category counts from `computeSynchronicAudit`. */
  counts: SynchronicAuditCounts
  /** Active filter pill. */
  activeFilter: SynchronicAuditFilter
  /** Current text search query. */
  searchQuery: string
}>()

const emit = defineEmits<{
  (e: 'update:activeFilter', value: SynchronicAuditFilter): void
  (e: 'update:searchQuery', value: string): void
}>()

const { t } = useDiachronicI18n()

function toggleFilter (filter: SynchronicAuditFilter): void {
  emit('update:activeFilter', props.activeFilter === filter ? 'all' : filter)
}
</script>

<style scoped>
.synchronic-audit-summary-bar {
  background: #f5f7fa;
  border-bottom: 1px solid #e2e8f0;
  min-height: 44px;
  flex-wrap: wrap;
  row-gap: 4px;
}

.audit-search-input {
  min-width: 150px;
  max-width: 210px;
  flex: 0 1 190px;
  background: #ffffff;
}
</style>
