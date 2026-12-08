<template>
  <q-page class="fit">
    <SynchronicOrganizerView
      v-if="project"
      :project-id="projectId"
    />
  </q-page>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useProjectStore } from 'stores/projectStore'
import SynchronicOrganizerView from 'components/diachronic/SynchronicOrganizerView.vue'

defineOptions({
  name: 'SynchronicOrganizerPage'
})

const props = defineProps<{
  /** Active μPMT project identifier from route params. */
  projectId: string
}>()

const store = useProjectStore()
const project = computed(() => store.activateProject(props.projectId))
</script>
