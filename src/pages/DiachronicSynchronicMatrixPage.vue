<template>
  <q-page class="fit">
    <DiachronicViewLayout
      v-if="project"
      :project-id="projectId"
    >
      <DiachronicSynchronicMatrixView :project-id="projectId" />
    </DiachronicViewLayout>
  </q-page>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useProjectStore } from 'stores/projectStore'
import DiachronicViewLayout from 'components/diachronic/DiachronicViewLayout.vue'
import DiachronicSynchronicMatrixView from 'components/diachronic/DiachronicSynchronicMatrixView.vue'

defineOptions({
  name: 'DiachronicSynchronicMatrixPage'
})

const props = defineProps<{
  /** Active μPMT project identifier from route params. */
  projectId: string
}>()

const store = useProjectStore()
const project = computed(() => store.activateProject(props.projectId))
</script>
