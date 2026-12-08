<template>
  <!--
    Harmonized Generic Diachronic Model panel for the Interview workspace:
    preserves all original capabilities (folders, categories, current/total
    count pills with dropdown menus, drag-and-drop, inline rename, add button)
    while adopting the unified design (SynchronicColorPicker on hover, styled
    3-dots context menus, atomic Undo/Redo).
  -->
  <div
    v-if="project"
    :key="projectId"
    class="genericdiachroniccategories-container"
    :data-project="projectId"
  >
    <div class="text-bold">{{ title }}</div>

    <SidebarDiachronicFolder
      :project-id="projectId"
      :modelfolder-id="project.modelfolder.id"
      :current-interview-id="currentInterviewId ?? ''"
      :mode="mode ?? 'interview'"
    />

    <q-btn
      flat
      class="genericdiachroniccategories-add"
      dense
      size="xs"
      :title="t('diachronicViews.diachronicModel.addCategoryTooltip')"
      icon="mdi-plus"
      no-caps
      @click="addGenericDiachronicCategory()"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useProjectStore } from 'stores/projectStore'
import { useInterfaceStore } from 'stores/interface'
import { useDiachronicI18n } from 'src/composables/useDiachronicI18n'
import SidebarDiachronicFolder from './SidebarDiachronicFolder.vue'

defineOptions({
  name: 'SidebarDiachronicModel'
})

const props = withDefaults(defineProps<{
  projectId: string
  currentInterviewId?: string
  title?: string
  /** Display mode: `'interview'` (dual count pills with menus) or `'global'` (single highlight pill). */
  mode?: 'interview' | 'global'
}>(), {
  currentInterviewId: '',
  title: '',
  mode: 'interview'
})

const store = useProjectStore()
const istore = useInterfaceStore()
const { t } = useDiachronicI18n()

const project = computed(() => store.activateProject(props.projectId))

function addGenericDiachronicCategory (): void {
  if (project.value) {
    store.addGenericDiachronicCategory(
      istore.newGDCId(),
      project.value.modelfolder
    )
    istore.setModified(true)
  }
}
</script>

<style scoped>
.genericdiachroniccategories-container {
  display: flex;
  flex-direction: column;
  width: 100%;
}

.genericdiachroniccategories-add {
  align-items: end;
  padding-right: 20px;
}
</style>
