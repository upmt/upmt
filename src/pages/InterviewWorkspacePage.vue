<template>
  <q-page class="fit">
    <DiachronicViewLayout
      v-if="project"
      :project-id="projectId"
      :current-interview-id="interviewId"
    >
      <InterviewWorkspaceView
        :project-id="projectId"
        :interview-id="interviewId"
      />
    </DiachronicViewLayout>
  </q-page>
</template>

<script setup lang="ts">
import { computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useProjectStore } from 'stores/projectStore'
import DiachronicViewLayout from 'components/diachronic/DiachronicViewLayout.vue'
import InterviewWorkspaceView from 'components/diachronic/InterviewWorkspaceView.vue'

defineOptions({
  name: 'InterviewWorkspacePage'
})

const props = defineProps<{
  /** Active μPMT project identifier from route params. */
  projectId: string
  /** Selected interview identifier from route params. */
  interviewId: string
}>()

const router = useRouter()
const store = useProjectStore()
const project = computed(() => store.activateProject(props.projectId))
const activeInterview = computed(() =>
  props.interviewId ? store.getInterview(props.interviewId) : null
)

// Redirect smoothly to the first remaining interview when the current one is
// removed (for instance right after clicking Undo on interview creation).
watch(activeInterview, (val) => {
  if (!val && project.value) {
    const remaining = store.getInterviewsByProject(props.projectId)
    if (remaining.length > 0 && remaining[0]) {
      void router.replace({
        name: 'interview-detail',
        params: { projectId: props.projectId, interviewId: remaining[0].id }
      })
    } else {
      void router.replace({ name: 'interviews', params: { projectId: props.projectId } })
    }
  }
})
</script>
