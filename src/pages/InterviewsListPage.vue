<template>
  <q-page class="fit">
    <DiachronicViewLayout
      v-if="project && !firstInterviewId"
      :project-id="projectId"
    >
      <InterviewsListView :project-id="projectId" />
    </DiachronicViewLayout>
  </q-page>
</template>

<script setup lang="ts">
import { computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useProjectStore } from 'stores/projectStore'
import DiachronicViewLayout from 'components/diachronic/DiachronicViewLayout.vue'
import InterviewsListView from 'components/diachronic/InterviewsListView.vue'

defineOptions({
  name: 'InterviewsListPage'
})

const props = defineProps<{
  /** Active μPMT project identifier from route params. */
  projectId: string
}>()

const router = useRouter()
const store = useProjectStore()
const project = computed(() => store.activateProject(props.projectId))

const firstInterviewId = computed(() => {
  if (!project.value) return ''
  return store.getInterviewsByProject(props.projectId)[0]?.id ?? ''
})

watch(
  [() => props.projectId, firstInterviewId],
  ([pid, firstId]) => {
    if (pid && firstId) {
      void router.replace({
        name: 'interview-detail',
        params: { projectId: pid, interviewId: firstId }
      })
    }
  },
  { immediate: true }
)
</script>
