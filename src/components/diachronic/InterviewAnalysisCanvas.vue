<template>
  <!--
    Modular harmonized counterpart of `AnalysisRepresentation.vue` for the
    isolated Interview Workspace. Computes the project's GDC map and synchronic
    mini-tree branches once, then renders the moment hierarchy recursively via
    `InterviewMomentCard`.
  -->
  <div
    v-if="analysis"
    class="interview-analysis-canvas"
    :data-moment="analysisId"
    :data-layout-mode="layoutMode"
  >
    <div class="analysis-root-row">
      <component
        :is="layoutMode === 'stacked' ? InterviewMomentStackedNode : InterviewMomentCard"
        v-for="m in analysis.rootMoment.children"
        :key="`${layoutMode}-${m.id}`"
        :project-id="projectId"
        :moment-id="m.id"
        :generic-graphs="genericGraphs"
        :gdc-map="gdcTreeData.map"
        :gdc-roots="gdcTreeData.roots"
        :sync-graphs-by-model="syncGraphsByModel"
        :synchronic-notation="synchronicNotation ?? 'uml'"
        :show-descriptems="showDescriptems"
        :show-synchronic="showSynchronic"
        @toggle-synchronic="emit('toggleSynchronic', $event)"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useProjectStore, type GraphInfo } from 'stores/projectStore'
import { collectProjectGdcRecords } from 'src/composables/useDiachronicProjectData'
import { buildGdcTree } from 'src/utils/diachronic/gdcTree'
import { buildGraphFromSpecificModel } from 'src/utils/synchronicGraph/adapters'
import type { SynchronicGraphData, SynchronicNotation } from 'src/utils/synchronicGraph/types'
import InterviewMomentCard from './InterviewMomentCard.vue'
import InterviewMomentStackedNode from './InterviewMomentStackedNode.vue'

/** Supported presentations for the specific diachronic model canvas. */
export type SpecificDiachronicLayoutMode = 'nested' | 'stacked'

defineOptions({
  name: 'InterviewAnalysisCanvas'
})

const props = withDefaults(defineProps<{
  /** Active μPMT project identifier. */
  projectId: string
  /** Interview analysis ID containing the root moment tree. */
  analysisId: string
  /** Generic synchronic graph info for the project. */
  genericGraphs: GraphInfo
  /** Whether descriptems are displayed inside moment cards. */
  showDescriptems: boolean
  /** Whether synchronic mini-trees are expanded inside moment cards. */
  showSynchronic: boolean
  /** Specific diachronic presentation: nested boxes or stacked (original-style). */
  layoutMode?: SpecificDiachronicLayoutMode
  /** Active SVG relation notation for miniatures. */
  synchronicNotation?: SynchronicNotation
}>(), {
  layoutMode: 'stacked',
  synchronicNotation: 'uml'
})

const emit = defineEmits<{
  (e: 'toggleSynchronic', nextExpanded: boolean): void
}>()

const store = useProjectStore()

const analysis = computed(() => store.getAnalysis(props.analysisId))

// Build the project's GDC hierarchy once for all moment cards (via modelfolder + projectId)
const gdcTreeData = computed(() =>
  buildGdcTree(collectProjectGdcRecords(store, props.projectId))
)

// Precompute full-depth SVG SynchronicGraphData ONLY for SpecificSynchronicModels
// belonging to the currently displayed interview (major speedup on large projects like STH-2S).
const syncGraphsByModel = computed<Record<string, SynchronicGraphData>>(() => {
  const currentInterviewId = analysis.value?.interviewId
  const allSscs = store.getSpecificSynchronicCategoriesByProject(props.projectId)
  const categoriesById = Object.fromEntries(allSscs.map((c) => [c.id, c]))
  const models = store.getSpecificSynchronicModels(props.projectId)
  const result: Record<string, SynchronicGraphData> = {}
  for (const model of models) {
    if (!model.categories?.length) continue
    if (currentInterviewId && model.moment && model.moment.interviewId !== currentInterviewId) {
      continue
    }
    result[model.id] = buildGraphFromSpecificModel(model, {
      title: model.moment?.name || model.name || model.id,
      genericGraphs: props.genericGraphs,
      categoriesById
    })
  }
  return result
})
</script>

<style scoped>
.interview-analysis-canvas {
  padding: 12px;
}

.analysis-root-row {
  display: flex;
  flex-direction: row;
  align-items: flex-start;
}
</style>
