<template>
  <!--
    View 2 — Transition Graph:
    - Free left-to-right topological DAG of Generic Diachronic Category patterns
      observed across specific moments in active interviews
    - Dynamic hierarchy depth buttons + individual per-node (+ / −) expand/collapse
    - Outgoing conditional probabilities P(target | source) & intermediate
      unassigned moment badges with floating tooltip
    - Interview trajectory highlighting bar & right-hand inspection panel
  -->
  <div class="transition-graph-root column fit no-wrap">
    <!-- Top Bar: Title + Interview Filters -->
    <div class="view-header-bar row items-center justify-between q-px-md q-py-xs bg-white">
      <div class="row items-center q-gutter-sm">
        <q-icon name="mdi-transit-connection-variant" color="primary" size="sm" />
        <span class="text-subtitle1 text-weight-bold">
          {{ t('diachronicViews.transitions.title') }}
        </span>
      </div>
      <InterviewFilterBar
        :interviews="interviewSummaries"
        :active-ids="activeInterviewIds"
        @toggle="toggleInterviewFilter"
        @reset="resetInterviewFilters"
      />
    </div>

    <!-- Contextual Toolbar -->
    <div class="view-toolbar row items-center q-px-md q-py-xs q-gutter-sm">
      <div class="row items-center q-gutter-xs">
        <q-icon name="mdi-file-tree" size="xs" color="grey-8" />
        <span class="text-caption text-weight-bold">
          {{ t('diachronicViews.transitions.hierarchyDepth') }}
        </span>
        <q-btn
          v-for="lvl in depthLevels"
          :key="lvl"
          dense
          no-caps
          size="sm"
          :unelevated="currentDepthLevel === lvl"
          :outline="currentDepthLevel !== lvl"
          :color="currentDepthLevel === lvl ? 'primary' : 'grey-8'"
          :label="formatLevelLabel(lvl)"
          @click="setGraphDepthLevel(lvl)"
        />
      </div>

      <q-btn
        dense
        outline
        no-caps
        size="sm"
        color="grey-8"
        icon="mdi-download"
        :label="t('diachronicViews.common.exportSvg')"
        :disable="!graphData.nodes.length"
        @click="exportGraphSvg"
      />

      <q-space />

      <span class="text-caption text-grey-7 gt-sm">
        <q-icon name="mdi-information-outline" size="xs" />
        {{ t('diachronicViews.transitions.expandHint') }}
      </span>
    </div>

    <!-- Main Body + Right Inspection Panel -->
    <div class="col row no-wrap overflow-hidden">
      <div class="col graph-canvas-area q-pa-md">
        <div
          v-if="!graphData.nodes.length"
          class="flex flex-center text-grey-6 q-pa-xl"
        >
          {{ gdcRoots.length ? t('diachronicViews.common.noData') : t('diachronicViews.common.noGdcDefined') }}
        </div>

        <div v-else class="graph-card q-pa-md">
          <div class="q-mb-sm">
            <div class="text-subtitle2 text-weight-bold">
              {{ t('diachronicViews.transitions.title') }}
            </div>
            <div class="text-caption text-grey-7">
              {{ t('diachronicViews.transitions.subtitle') }}
            </div>
          </div>

          <!-- Interview Trajectory Highlight Bar -->
          <div class="graph-interview-highlight-bar row items-center q-gutter-xs q-mb-sm">
            <span class="text-caption text-weight-bold text-blue-grey-9">
              <q-icon name="mdi-routes" color="primary" size="xs" />
              {{ t('diachronicViews.transitions.highlightInterview') }}
            </span>
            <q-chip
              clickable
              dense
              size="sm"
              :outline="highlightedInterviewIds.length > 0"
              :color="highlightedInterviewIds.length === 0 ? 'primary' : 'grey-7'"
              :text-color="highlightedInterviewIds.length === 0 ? 'white' : 'grey-9'"
              @click="highlightedInterviewIds = []"
            >
              {{ t('diachronicViews.transitions.highlightAll') }}
            </q-chip>
            <q-chip
              v-for="intv in activeInterviewSummaries"
              :key="`hl-${intv.id}`"
              clickable
              dense
              size="sm"
              icon="mdi-comment-text-outline"
              :outline="!highlightedInterviewIds.includes(intv.id)"
              :color="highlightedInterviewIds.includes(intv.id) ? 'primary' : 'grey-7'"
              :text-color="highlightedInterviewIds.includes(intv.id) ? 'white' : 'grey-9'"
              @click="toggleInterviewHighlight(intv.id)"
            >
              {{ intv.name }}
              <span v-if="intv.participantName" class="q-ml-xs text-weight-regular">
                ({{ intv.participantName }})
              </span>
            </q-chip>
          </div>

          <!-- Free Topological SVG Graph -->
          <div class="svg-wrapper">
            <svg
              ref="svgRef"
              :viewBox="`0 0 ${graphData.width} ${graphData.height}`"
              :width="graphData.width"
              :height="graphData.height"
              class="transition-svg"
            >
              <defs>
                <marker
                  id="upmt-arrow-head"
                  viewBox="0 0 10 10"
                  refX="8.5"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#455a64" />
                </marker>
                <marker
                  id="upmt-arrow-head-active"
                  viewBox="0 0 10 10"
                  refX="8.5"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#1976D2" />
                </marker>
              </defs>

              <!-- Directed Transition Edges -->
              <g
                v-for="edge in graphData.edges"
                :key="edge.id"
                :style="{ opacity: getEdgeOpacity(edge), transition: 'opacity 0.18s' }"
              >
                <path
                  :d="edge.path"
                  fill="none"
                  :stroke="isEdgeHighlighted(edge) ? '#1976D2' : '#94a3b8'"
                  :stroke-width="Math.max(5, Math.round(edge.probabilityPct / 14) + 4)"
                  :stroke-opacity="isEdgeHighlighted(edge) ? 0.36 : 0.22"
                  stroke-linecap="round"
                  class="interactive-svg-el"
                  @mouseenter="onHoverEdge(edge, $event)"
                  @mousemove="moveTooltip($event)"
                  @mouseleave="hideTooltip"
                  @click="selectGdc(edge.targetGdcId, true)"
                />
                <path
                  :d="edge.path"
                  fill="none"
                  :stroke="isEdgeHighlighted(edge) ? '#1976D2' : '#475569'"
                  :stroke-width="isEdgeHighlighted(edge) ? 2.5 : 1.8"
                  :marker-end="isEdgeHighlighted(edge) ? 'url(#upmt-arrow-head-active)' : 'url(#upmt-arrow-head)'"
                  class="interactive-svg-el"
                  @mouseenter="onHoverEdge(edge, $event)"
                  @mousemove="moveTooltip($event)"
                  @mouseleave="hideTooltip"
                  @click="selectGdc(edge.targetGdcId, true)"
                />

                <!-- Probability + Unassigned Intermediate Moments Badge -->
                <g
                  :transform="`translate(${edge.labelX}, ${edge.labelY})`"
                  class="interactive-svg-el"
                  @mouseenter="onHoverEdge(edge, $event)"
                  @mousemove="moveTooltip($event)"
                  @mouseleave="hideTooltip"
                  @click="selectGdc(edge.targetGdcId, true)"
                >
                  <rect
                    :x="-45"
                    :y="edge.uncatCount > 0 ? -17 : -11"
                    width="90"
                    :height="edge.uncatCount > 0 ? 34 : 22"
                    rx="10"
                    fill="#ffffff"
                    :stroke="isEdgeHighlighted(edge) ? '#1976D2' : '#64748b'"
                    stroke-width="1.4"
                  />
                  <text
                    x="0"
                    :y="edge.uncatCount > 0 ? -3.5 : 3.5"
                    text-anchor="middle"
                    font-size="9.5"
                    font-weight="700"
                    fill="#0d47a1"
                  >
                    {{ edge.probLabel }}
                  </text>
                  <g v-if="edge.uncatCount > 0">
                    <rect
                      x="-40"
                      y="1"
                      width="80"
                      height="13"
                      rx="6.5"
                      fill="#fef3c7"
                      stroke="#d97706"
                      stroke-width="0.9"
                    />
                    <text
                      x="0"
                      y="10"
                      text-anchor="middle"
                      font-size="8"
                      font-weight="700"
                      fill="#92400e"
                    >
                      {{ t('diachronicViews.transitions.uncatBadge', { count: edge.uncatCount }) }}
                    </text>
                  </g>
                </g>
              </g>

              <!-- Category Nodes with Individual Expand / Collapse Controls -->
              <g
                v-for="node in graphData.nodes"
                :key="node.id"
                :transform="`translate(${node.x}, ${node.y})`"
                class="interactive-svg-el"
                :style="{ opacity: getNodeOpacity(node), transition: 'opacity 0.18s' }"
                @mouseenter="onHoverNode(node.gdcId)"
                @click="selectGdc(node.gdcId, true)"
              >
                <rect
                  :width="node.width"
                  :height="node.height"
                  rx="5"
                  :fill="node.bg"
                  :stroke="isNodeHighlighted(node) ? '#0d47a1' : node.border"
                  :stroke-width="isNodeHighlighted(node) ? 3 : 1.5"
                />
                <rect :width="node.width" height="21" rx="4" :fill="node.headerBg" />
                <rect x="5" y="3.5" width="13" height="13" rx="2" fill="rgba(0,0,0,0.3)" />
                <text x="11.5" y="13.5" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">
                  D
                </text>
                <text x="22" y="14" font-size="9" font-weight="700" fill="#fff">
                  {{ truncateText(node.parentLabel, 17) }}
                </text>

                <!-- Collapse button (−) -->
                <g
                  v-if="node.canCollapseToId"
                  :transform="`translate(${node.width - 21}, 2.5)`"
                  @click.stop="collapseGraphNode(node.canCollapseToId)"
                >
                  <title>{{ t('diachronicViews.transitions.collapseTooltip', { name: node.collapseTargetName }) }}</title>
                  <rect
                    width="17"
                    height="15"
                    rx="3"
                    fill="rgba(255,255,255,0.26)"
                    stroke="rgba(255,255,255,0.65)"
                    stroke-width="0.8"
                  />
                  <text x="8.5" y="11" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">
                    −
                  </text>
                </g>

                <text x="7" y="37" font-size="11" font-weight="700" fill="#111">
                  {{ truncateText(node.name, 21) }}
                </text>
                <text x="7" y="52" font-size="9.5" fill="#333">
                  {{ t('diachronicViews.transitions.momentsLabel') }}
                  <tspan font-weight="700">{{ node.count }}</tspan>
                  ({{ node.shortInterviews }})
                </text>

                <!-- Expand button (+) -->
                <g
                  v-if="node.canExpand"
                  transform="translate(7, 57)"
                  @click.stop="expandGraphNode(node.gdcId)"
                >
                  <title>
                    {{
                      t('diachronicViews.transitions.expandTooltip', {
                        count: node.childCategoriesCount,
                        name: node.name
                      })
                    }}
                  </title>
                  <rect width="112" height="16" rx="3" fill="#ffffff" stroke="#1976D2" stroke-width="1" />
                  <text x="56" y="11.5" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0d47a1">
                    {{ t('diachronicViews.transitions.expandLabel', { count: node.childCategoriesCount }) }}
                  </text>
                </g>
                <text v-else x="7" y="67" font-size="9" fill="#555">
                  {{ t('diachronicViews.transitions.activeLeafLabel', { depth: node.depth }) }}
                </text>
              </g>
            </svg>
          </div>
        </div>
      </div>

      <!-- Right Inspection Panel -->
      <TransitionInspectionPanel
        :project-id="projectId"
        :gdc-node="inspectedGdcNode"
        :gdc-meta="getGdcMeta(inspectedGdcId)"
        :moments="inspectedMoments"
        :pinned="inspectionPinned"
        @toggle-pin="inspectionPinned = !inspectionPinned"
      />
    </div>

    <FloatingDetailTooltip :tooltip="tooltip" />
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref, toRef, watch } from 'vue'
import { useDiachronicI18n } from 'src/composables/useDiachronicI18n'
import { exportFile } from 'quasar'
import { timestampAdd } from 'stores/util'
import { useDiachronicProjectData } from 'src/composables/useDiachronicProjectData'
import { getGdcDescendantIds, truncateText } from 'src/utils/diachronic/gdcTree'
import {
  computeExpandedIdsForLevel,
  computeTransitionGraph,
  inferGraphDepthLevel
} from 'src/utils/diachronic/transitionGraph'
import type {
  FloatingTooltipState,
  ParsedMoment,
  TransitionGraphEdge,
  TransitionGraphNode
} from 'src/utils/diachronic/types'
import FloatingDetailTooltip from './FloatingDetailTooltip.vue'
import InterviewFilterBar from './InterviewFilterBar.vue'
import TransitionInspectionPanel from './TransitionInspectionPanel.vue'

defineOptions({
  name: 'TransitionGraphView'
})

const props = defineProps<{
  /** Active μPMT project identifier. */
  projectId: string
}>()

const { t } = useDiachronicI18n()

const {
  project,
  rootFolderName,
  gdcMap,
  gdcRoots,
  gdcPreOrderIndex,
  gdcMaxDepth,
  getGdcMeta,
  parsedInterviews,
  activeInterviewIds,
  activeParsedInterviews,
  toggleInterviewFilter,
  resetInterviewFilters
} = useDiachronicProjectData(toRef(props, 'projectId'))

const svgRef = ref<SVGSVGElement | null>(null)
const graphExpandedIds = ref<string[]>([])
const highlightedInterviewIds = ref<string[]>([])
const inspectedGdcId = ref<string | null>(null)
const inspectionPinned = ref(false)

const tooltip = reactive<FloatingTooltipState>({
  visible: false,
  x: 0,
  y: 0,
  title: '',
  subtitle: '',
  items: []
})

// Default to full depth when the project's GDC tree loads
watch(
  () => [gdcMaxDepth.value, Object.keys(gdcMap.value).join(',')] as const,
  ([maxDepth]) => {
    graphExpandedIds.value = computeExpandedIdsForLevel(maxDepth, gdcMap.value)
  },
  { immediate: true }
)

const interviewSummaries = computed(() =>
  parsedInterviews.value.map((pi) => pi.interview)
)

const activeInterviewSummaries = computed(() =>
  activeParsedInterviews.value.map((pi) => pi.interview)
)

const depthLevels = computed(() => {
  const levels: number[] = []
  for (let l = 1; l <= gdcMaxDepth.value; l++) {
    levels.push(l)
  }
  return levels
})

const currentDepthLevel = computed(() =>
  inferGraphDepthLevel(graphExpandedIds.value, gdcMap.value, gdcMaxDepth.value)
)

const graphData = computed(() =>
  computeTransitionGraph(
    activeParsedInterviews.value,
    graphExpandedIds.value,
    gdcMap.value,
    gdcPreOrderIndex.value,
    {
      directSuffix: t('diachronicViews.transitions.directSuffix'),
      rootFolderLabel: rootFolderName.value || t('diachronicViews.transitions.rootFolderLabel')
    }
  )
)

// Auto-select first node for the inspection panel when nothing is selected
watch(
  () => graphData.value.nodes,
  (nodes) => {
    if (!nodes.length) {
      inspectedGdcId.value = null
    } else if (!inspectedGdcId.value || !gdcMap.value[inspectedGdcId.value]) {
      inspectedGdcId.value = nodes[0]?.gdcId ?? null
    }
  },
  { immediate: true }
)

const inspectedGdcNode = computed(() =>
  inspectedGdcId.value ? (gdcMap.value[inspectedGdcId.value] ?? null) : null
)

const inspectedMoments = computed<ParsedMoment[]>(() => {
  if (!inspectedGdcId.value) return []
  const targetIds = getGdcDescendantIds(inspectedGdcId.value, gdcMap.value)
  const out: ParsedMoment[] = []
  for (const pi of activeParsedInterviews.value) {
    for (const m of pi.allMomentsFlat) {
      if (m.gdc && targetIds.includes(m.gdc.id)) {
        out.push(m)
      }
    }
  }
  return out
})

function formatLevelLabel (level: number): string {
  if (level === 1) return t('diachronicViews.common.levelRoot')
  if (level === gdcMaxDepth.value && gdcMaxDepth.value > 1) {
    return t('diachronicViews.common.levelFull', { level })
  }
  return t('diachronicViews.common.level', { level })
}

function setGraphDepthLevel (level: number): void {
  graphExpandedIds.value = computeExpandedIdsForLevel(level, gdcMap.value)
}

function expandGraphNode (gdcId: string): void {
  if (!graphExpandedIds.value.includes(gdcId)) {
    graphExpandedIds.value.push(gdcId)
  }
}

function collapseGraphNode (gdcId: string): void {
  const descIds = getGdcDescendantIds(gdcId, gdcMap.value)
  graphExpandedIds.value = graphExpandedIds.value.filter((id) => !descIds.includes(id))
  inspectedGdcId.value = gdcId
}

function toggleInterviewHighlight (interviewId: string): void {
  const idx = highlightedInterviewIds.value.indexOf(interviewId)
  if (idx > -1) {
    highlightedInterviewIds.value.splice(idx, 1)
  } else {
    highlightedInterviewIds.value.push(interviewId)
  }
}

function selectGdc (gdcId: string, pin = false): void {
  inspectedGdcId.value = gdcId
  if (pin) inspectionPinned.value = true
}

function onHoverNode (gdcId: string): void {
  if (!inspectionPinned.value) {
    inspectedGdcId.value = gdcId
  }
}

function getNodeOpacity (node: TransitionGraphNode): number {
  if (!highlightedInterviewIds.value.length) return 1
  return highlightedInterviewIds.value.some((id) => node.interviewIds.includes(id)) ? 1 : 0.22
}

function getEdgeOpacity (edge: TransitionGraphEdge): number {
  if (!highlightedInterviewIds.value.length) return 1
  return highlightedInterviewIds.value.some((id) => edge.interviewIds.includes(id)) ? 1 : 0.16
}

function isNodeHighlighted (node: TransitionGraphNode): boolean {
  if (highlightedInterviewIds.value.length > 0) {
    return highlightedInterviewIds.value.some((id) => node.interviewIds.includes(id))
  }
  return inspectedGdcId.value === node.gdcId
}

function isEdgeHighlighted (edge: TransitionGraphEdge): boolean {
  if (highlightedInterviewIds.value.length > 0) {
    return highlightedInterviewIds.value.some((id) => edge.interviewIds.includes(id))
  }
  if (!inspectedGdcId.value) return false
  const ids = getGdcDescendantIds(inspectedGdcId.value, gdcMap.value)
  return ids.includes(edge.sourceGdcId) || ids.includes(edge.targetGdcId)
}

function positionTooltip (evt: MouseEvent): void {
  const pad = 14
  const maxX = window.innerWidth - 370
  const maxY = window.innerHeight - 240
  tooltip.x = Math.max(12, Math.min(maxX, evt.clientX + pad))
  tooltip.y = Math.max(12, Math.min(maxY, evt.clientY + pad))
}

function onHoverEdge (edge: TransitionGraphEdge, evt: MouseEvent): void {
  onHoverNode(edge.targetGdcId)
  positionTooltip(evt)
  tooltip.title = `${edge.sourceName} → ${edge.targetName} : ${edge.probLabel}`
  if (edge.uncatCount > 0) {
    tooltip.subtitle = t('diachronicViews.transitions.intermediateUncat', {
      count: edge.uncatCount
    })
    tooltip.items = edge.uncategorizedMoments.map((m) => ({
      momentName: m.name,
      interviewLabel: m.participantName
        ? `${m.interviewName} (${m.participantName})`
        : m.interviewName,
      verbatims: m.descriptems.map((d) => d.text)
    }))
  } else {
    tooltip.subtitle = t('diachronicViews.transitions.directTransition')
    tooltip.items = []
  }
  tooltip.visible = true
}

function moveTooltip (evt: MouseEvent): void {
  if (tooltip.visible) {
    positionTooltip(evt)
  }
}

function hideTooltip (): void {
  tooltip.visible = false
}

function exportGraphSvg (): void {
  if (!svgRef.value) return
  const filename = timestampAdd(`${project.value?.name || 'project'}-transitions.svg`)
  exportFile(filename, svgRef.value.outerHTML, 'image/svg+xml')
}
</script>

<style scoped>
.transition-graph-root {
  background-color: #fafafa;
  height: calc(100vh - 50px);
  overflow: hidden;
}

.view-header-bar {
  border-bottom: 1px solid #dcdcdc;
  min-height: 42px;
}

.view-toolbar {
  background: #f5f7fa;
  border-bottom: 1px solid #e2e8f0;
  min-height: 40px;
}

.graph-canvas-area {
  overflow: auto;
  height: 100%;
}

.graph-card {
  background: #fff;
  border: 1px solid #dcdcdc;
  border-radius: 4px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
}

.graph-interview-highlight-bar {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 4px;
  padding: 5px 8px;
}

.svg-wrapper {
  overflow-x: auto;
}

.transition-svg {
  width: 100%;
  height: auto;
  max-height: 500px;
  display: block;
  background: #fcfdfe;
  border: 1px solid #eef2f6;
  border-radius: 4px;
}

.interactive-svg-el {
  cursor: pointer;
}
</style>
