<template>
  <!--
    Empty-state fallback for `/interviews/:projectId` when a project has no
    interviews yet (projects with at least one interview redirect immediately
    to their first interview workspace via `InterviewsListPage.vue`).
  -->
  <div class="interviews-empty-root column fit flex-center q-pa-xl">
    <q-card flat bordered class="empty-state-card q-pa-lg text-center">
      <q-icon
        name="mdi-comment-text-multiple-outline"
        size="42px"
        color="primary"
        class="q-mb-sm"
      />
      <div class="text-subtitle1 text-weight-bold text-grey-9 q-mb-xs">
        {{ t('diachronicViews.interviews.title') }}
      </div>
      <div class="text-body2 text-grey-7 q-mb-md">
        {{ t('diachronicViews.interviews.emptyList') }}
      </div>
      <q-btn
        unelevated
        no-caps
        color="primary"
        icon="mdi-plus"
        :label="t('diachronicViews.interviews.addInterview')"
        @click="createDialogOpen = true"
      />
    </q-card>

    <InterviewCreateDialog
      v-model="createDialogOpen"
      :project-id="projectId"
      @created="openInterview"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useDiachronicI18n } from 'src/composables/useDiachronicI18n'
import InterviewCreateDialog from './InterviewCreateDialog.vue'

defineOptions({
  name: 'InterviewsListView'
})

const props = defineProps<{
  /** Active μPMT project identifier. */
  projectId: string
}>()

const router = useRouter()
const { t } = useDiachronicI18n()

const createDialogOpen = ref(false)

function openInterview (interviewId: string): void {
  void router.push({
    name: 'interview-detail',
    params: {
      projectId: props.projectId,
      interviewId
    }
  })
}
</script>

<style scoped>
.interviews-empty-root {
  background-color: #fafafa;
  height: calc(100vh - 50px);
}

.empty-state-card {
  max-width: 420px;
  width: 100%;
  border-radius: 10px;
  border-color: #e2e8f0;
  background: #ffffff;
}
</style>
