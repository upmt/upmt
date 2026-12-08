<template>
  <!--
    Harmonized Merged Generic Synchronic Model panel for the left sidebar,
    delegating each generic synchronic category tree to `SidebarSynchronicCategory`.
  -->
  <div
    class="genericcategories-container"
    :key="projectId"
    :data-project="projectId"
  >
    <div class="text-bold">
      {{ title }}
      <q-btn
        flat
        dense
        size="xs"
        icon="info"
        no-caps
      >
        <q-tooltip>
          {{ t('diachronicViews.synchronicModel.infoTooltip') }}
        </q-tooltip>
      </q-btn>
    </div>

    <div class="genericcategories-list">
      <SidebarSynchronicCategory
        v-for="category in genericGraphs.categories"
        :key="category.name"
        :project-id="projectId"
        :generic-graphs="genericGraphs"
        :genericcategory="category"
        :current-interview-id="currentInterviewId ?? ''"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { GraphInfo } from 'stores/projectStore'
import { useDiachronicI18n } from 'src/composables/useDiachronicI18n'
import SidebarSynchronicCategory from './SidebarSynchronicCategory.vue'

defineOptions({
  name: 'SidebarSynchronicModel'
})

withDefaults(defineProps<{
  projectId: string
  genericGraphs: GraphInfo
  currentInterviewId?: string
  title?: string
}>(), {
  currentInterviewId: '',
  title: ''
})

const { t } = useDiachronicI18n()
</script>

<style scoped>
.genericcategories-container {
  display: flex;
  flex-direction: column;
  width: 100%;
}
</style>
