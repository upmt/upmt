<template>
  <!--
    Reusable SVG renderer of a moment's COMPLETE Specific Synchronic Model:
    - Uniform fixed pixel node sizing across all moments (no viewBox distortion)
    - Oriented Leaves (left) to Roots (right) to match μPMT's horizontal
      synchronic grammar (Leaf → Dimension → Root)
    - Hovering any node reveals its verbatim descriptems in an inline tooltip
    - When the highlighted instance is not a root, exposes a direct promote-to-root
      action button right on the highlighted category node
  -->
  <div
    v-if="layoutNodes.length"
    ref="wrapperRef"
    class="moment-model-graph-wrapper"
    @mouseleave="hoveredNode = null"
  >
    <svg
      class="moment-model-graph-svg"
      :width="svgWidth"
      :height="svgHeight"
      :viewBox="`0 0 ${svgWidth} ${svgHeight}`"
      role="img"
    >
      <!-- SVG Relations: Child(ren) (left) -> Parent (right) in UML or Historic notation -->
      <g v-for="rel in layoutRelations" :key="rel.id">
        <path
          v-for="(seg, si) in rel.paths"
          :key="`p-${si}`"
          :d="seg.d"
          class="mgraph-edge"
          :class="{ 'edge-active': seg.active }"
        />
        <polygon
          v-for="(mk, mi) in rel.markers"
          :key="`m-${mi}`"
          :points="mk.points"
          :class="[
            mk.kind === 'solid-triangle' ? 'mgraph-marker-solid' : 'mgraph-marker-hollow',
            { 'marker-active': mk.active }
          ]"
        />
      </g>

      <!-- Nodes -->
      <g
        v-for="node in layoutNodes"
        :key="node.id"
        class="mgraph-node"
        :class="{ 'is-highlighted': node.isHighlighted }"
        @click="hoveredNode = null; emit('selectCategory', node.genericKey)"
        @mouseenter="onHoverNode($event, node)"
        @mousemove="onMoveHover($event)"
        @mouseleave="hoveredNode = null"
      >
        <rect
          :x="node.x"
          :y="node.y"
          :width="nodeW"
          :height="nodeH"
          rx="4"
          class="mgraph-rect"
          :class="{
            'rect-highlighted': node.isHighlighted,
            'rect-no-desc': node.isLeaf && node.descriptems.length === 0 && !node.isHighlighted
          }"
          :style="!node.isHighlighted && node.color ? { fill: node.color } : undefined"
        />
        <text
          :x="node.x + 8"
          :y="node.y + nodeH / 2 + 4"
          class="mgraph-label"
          :class="{ 'label-highlighted': node.isHighlighted }"
        >
          {{ truncate(node.name, 16) }}
        </text>
        <text
          v-if="node.descriptems.length > 0"
          :x="node.x + nodeW - 6"
          :y="node.y + nodeH / 2 + 3.5"
          class="mgraph-desc-badge"
          text-anchor="end"
        >
          “{{ node.descriptems.length }}”
        </text>
      </g>
    </svg>

    <!-- Rich Hover Tooltip showing the node's verbatim descriptems -->
    <Teleport to="body">
      <div
        v-if="hoveredNode"
        class="mgraph-floating-tooltip"
        :style="{ left: `${tooltipPos.x}px`, top: `${tooltipPos.y}px` }"
      >
        <div class="tooltip-header row items-center justify-between q-gutter-xs">
          <span class="text-weight-bold">{{ hoveredNode.name }}</span>
          <span class="tooltip-count">
            {{ t('diachronicViews.synchronicOrganizer.descriptemsCount', { count: hoveredNode.descriptems.length }) }}
          </span>
        </div>
        <div v-if="hoveredNode.descriptems.length" class="tooltip-quotes q-mt-xs">
          <div
            v-for="(quote, idx) in hoveredNode.descriptems"
            :key="idx"
            class="tooltip-quote"
          >
            “{{ quote }}”
          </div>
        </div>
        <div v-else class="tooltip-empty q-mt-xs">
          {{ t('diachronicViews.synchronicOrganizer.noDescriptemsOnInstance') }}
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, reactive, ref, watch } from 'vue'
import { useProjectStore } from 'stores/projectStore'
import SpecificSynchronicCategory from 'stores/models/specificsynchroniccategory'
import { useDiachronicI18n } from 'src/composables/useDiachronicI18n'
import type { RawSscRecord } from 'src/utils/diachronic/synchronicAudit'
import { buildMarkerGeometry } from 'src/utils/synchronicGraph/edgeGeometry'
import type { MarkerKind, SynchronicNotation } from 'src/utils/synchronicGraph/types'

interface TreeNode {
  id: string
  name: string
  genericKey: string
  color: string
  abstractionType: string
  isRoot: boolean
  isLeaf: boolean
  descriptems: string[]
  children: TreeNode[]
}

interface PositionedNode {
  id: string
  name: string
  genericKey: string
  color: string
  isLeaf: boolean
  descriptems: string[]
  isHighlighted: boolean
  x: number
  y: number
}

interface RenderedRelationGroup {
  id: string
  paths: Array<{ d: string; active: boolean }>
  markers: Array<{ kind: MarkerKind; points: string; active: boolean }>
}

defineOptions({
  name: 'SynchronicMomentModelGraph'
})

const props = withDefaults(defineProps<{
  /** SpecificSynchronicModel ID whose complete tree should be rendered. */
  modelId: string
  /** SpecificSynchronicCategory ID to visually highlight inside the graph. */
  highlightedSscId: string
  /** Optional interview ID used to slice verbatim descriptems for node tooltips. */
  interviewId?: string
  /**
   * Optional pre-loaded flat records for this model (from `useSynchronicAuditData`).
   * When provided, builds the entire graph in-memory with ZERO Pinia ORM queries.
   */
  modelRecords?: RawSscRecord[] | undefined
  /** Active SVG relation notation (UML vs Historic). */
  notation?: SynchronicNotation
}>(), {
  interviewId: '',
  modelRecords: undefined,
  notation: 'uml'
})

const emit = defineEmits<{
  (e: 'selectCategory', genericKey: string): void
}>()

const store = useProjectStore()
const { t } = useDiachronicI18n()

const wrapperRef = ref<HTMLElement | null>(null)
const hoveredNode = ref<PositionedNode | null>(null)
const tooltipPos = reactive({ x: 0, y: 0 })

// Uniform fixed pixel node sizing across all moments
const nodeW = 148
const nodeH = 26
const colGap = 46
const rowGap = 8
const padX = 10
const padY = 10

function resolveKey (
  ssc: SpecificSynchronicCategory,
  byId: Map<string, SpecificSynchronicCategory>
): string {
  const name = ssc.name || ''
  if (name.endsWith(SpecificSynchronicCategory.CONTEXT_MARKER) && ssc.parentId) {
    const parent = byId.get(ssc.parentId)
    if (parent) return `${name}${parent.name}`
  }
  return name
}

const graphLayout = computed(() => {
  if (!props.modelId) {
    return { nodes: [] as PositionedNode[], relations: [] as RenderedRelationGroup[], width: 320, height: 60 }
  }

  let roots: TreeNode[] = []
  let maxDepth = 0

  if (props.modelRecords && props.modelRecords.length > 0) {
    // Fast path: 0 Pinia ORM queries — assemble directly from pre-indexed audit records
    const byId = new Map<string, RawSscRecord>()
    const childrenMap = new Map<string, RawSscRecord[]>()
    for (const rec of props.modelRecords) {
      byId.set(rec.id, rec)
      if (rec.parentId) {
        const list = childrenMap.get(rec.parentId)
        if (list) list.push(rec)
        else childrenMap.set(rec.parentId, [rec])
      }
    }
    for (const list of childrenMap.values()) {
      list.sort((a, b) => (a.childIndex ?? 0) - (b.childIndex ?? 0))
    }

    const rootRecs = props.modelRecords
      .filter((r) => !r.parentId || !byId.has(r.parentId))
      .sort((a, b) => (a.childIndex ?? 0) - (b.childIndex ?? 0))

    const visited = new Set<string>()
    const buildFromRec = (rec: RawSscRecord, depth: number): TreeNode => {
      visited.add(rec.id)
      if (depth > maxDepth) maxDepth = depth
      const kids = (childrenMap.get(rec.id) ?? [])
        .filter((ch) => !visited.has(ch.id))
        .map((ch) => buildFromRec(ch, depth + 1))

      return {
        id: rec.id,
        name: rec.rawName || '',
        genericKey: rec.genericName,
        color: rec.color || '',
        abstractionType: rec.abstractionType || '',
        isRoot: rec.isRootInstance,
        isLeaf: kids.length === 0,
        descriptems: rec.descriptems.map((d) => d.text),
        children: kids
      }
    }

    roots = rootRecs.filter((r) => !visited.has(r.id)).map((r) => buildFromRec(r, 0))
  } else {
    // Fallback path when rendered standalone without pre-loaded `modelRecords`
    const all = store.getSpecificSynchronicCategoriesByModel(props.modelId)
    if (!all.length) {
      return { nodes: [] as PositionedNode[], relations: [] as RenderedRelationGroup[], width: 320, height: 60 }
    }

    const interview = props.interviewId ? store.getInterview(props.interviewId) : null
    const interviewText = interview?.text ?? ''

    const byId = new Map<string, SpecificSynchronicCategory>()
    const childrenMap = new Map<string, SpecificSynchronicCategory[]>()
    for (const ssc of all) {
      byId.set(ssc.id, ssc)
      if (ssc.parentId) {
        const list = childrenMap.get(ssc.parentId)
        if (list) list.push(ssc)
        else childrenMap.set(ssc.parentId, [ssc])
      }
    }
    for (const list of childrenMap.values()) {
      list.sort((a, b) => (a.childIndex ?? 0) - (b.childIndex ?? 0))
    }

    const rootSscs = all
      .filter((s) => !s.parentId || !byId.has(s.parentId))
      .sort((a, b) => (a.childIndex ?? 0) - (b.childIndex ?? 0))

    const visited = new Set<string>()
    const buildNode = (ssc: SpecificSynchronicCategory, depth: number): TreeNode => {
      visited.add(ssc.id)
      if (depth > maxDepth) maxDepth = depth
      const full = store.getSpecificSynchronicCategory(ssc.id)
      const rawDescs = full?.justification?.descriptems ?? []
      const descriptems = rawDescs
        .map((d) => {
          const sliced = interviewText
            ? interviewText.slice(d.startIndex, d.endIndex).trim()
            : ''
          const fallback = d.text && !/^\[\d+-\d+\]$/.test(d.text) ? d.text.trim() : ''
          return sliced || fallback || d.text || ''
        })
        .filter(Boolean)

      const kids = (childrenMap.get(ssc.id) ?? [])
        .filter((ch) => !visited.has(ch.id))
        .map((ch) => buildNode(ch, depth + 1))

      return {
        id: ssc.id,
        name: ssc.name || '',
        genericKey: resolveKey(ssc, byId),
        color: ssc.color || '',
        abstractionType: ssc.abstractionType || '',
        isRoot: !ssc.parentId,
        isLeaf: kids.length === 0,
        descriptems,
        children: kids
      }
    }

    roots = rootSscs.filter((r) => !visited.has(r.id)).map((r) => buildNode(r, 0))
  }

  // Leaf-to-Root horizontal layout: deepest leaves on the LEFT, roots on the RIGHT
  const nodes: PositionedNode[] = []
  const relations: RenderedRelationGroup[] = []
  const activeNotation: SynchronicNotation = props.notation ?? 'uml'
  let nextRow = 0

  function buildRelationGroup (
    parent: TreeNode,
    parentX: number,
    parentY: number,
    childCenters: Array<{ ch: TreeNode; x: number; yCenter: number }>
  ): RenderedRelationGroup {
    const paths: Array<{ d: string; active: boolean }> = []
    const markers: Array<{ kind: MarkerKind; points: string; active: boolean }> = []
    const parentActive = parent.id === props.highlightedSscId
    const anyActive = parentActive || childCenters.some((c) => c.ch.id === props.highlightedSscId)
    const absType = parent.abstractionType || ''
    const markerScale = 0.85

    // Historic Specialization: direct straight arrows with solid filled triangles at parent border
    if (activeNotation === 'historic' && absType === 'specialization') {
      for (const item of childCenters) {
        const sx = item.x + nodeW
        const sy = item.yCenter
        const angle = Math.atan2(parentY - sy, parentX - sx)
        const mk = buildMarkerGeometry('solid-triangle', parentX, parentY, angle, markerScale)
        const isActive = parentActive || item.ch.id === props.highlightedSscId
        paths.push({
          d: `M ${sx} ${sy} L ${mk.backX} ${mk.backY}`,
          active: isActive
        })
        markers.push({
          kind: 'solid-triangle',
          points: mk.marker.points,
          active: isActive
        })
      }
      return { id: `rel-${parent.id}`, paths, markers }
    }

    // Orthogonal rake geometry (UML aggregation/specialization/generic, Historic aggregation/generic)
    const maxChildRight = Math.max(...childCenters.map((c) => c.x + nodeW))
    const spineX = Math.round(maxChildRight + (parentX - maxChildRight) * 0.48)

    if (activeNotation === 'historic' && absType === 'aggregation') {
      // Historic Aggregation: rake from parent + solid triangles pointing LEFT into each child
      paths.push({
        d: `M ${parentX} ${parentY} L ${spineX} ${parentY}`,
        active: anyActive
      })
      if (childCenters.length > 1) {
        const minY = Math.min(parentY, ...childCenters.map((c) => c.yCenter))
        const maxY = Math.max(parentY, ...childCenters.map((c) => c.yCenter))
        paths.push({
          d: `M ${spineX} ${minY} L ${spineX} ${maxY}`,
          active: anyActive
        })
      }
      for (const item of childCenters) {
        const tipX = item.x + nodeW
        const ty = item.yCenter
        const mk = buildMarkerGeometry('solid-triangle', tipX, ty, Math.PI, markerScale)
        const isActive = parentActive || item.ch.id === props.highlightedSscId
        paths.push({
          d: `M ${spineX} ${ty} L ${mk.backX} ${mk.backY}`,
          active: isActive
        })
        markers.push({
          kind: 'solid-triangle',
          points: mk.marker.points,
          active: isActive
        })
      }
      return { id: `rel-${parent.id}`, paths, markers }
    }

    // UML Aggregation / Specialization / Generic (or Historic Generic): rake entering parent
    let stemEndX = parentX
    if (activeNotation === 'uml' && (absType === 'aggregation' || absType === 'specialization')) {
      const kind: MarkerKind = absType === 'aggregation' ? 'hollow-diamond' : 'hollow-triangle'
      const mk = buildMarkerGeometry(kind, parentX, parentY, 0, markerScale)
      stemEndX = mk.backX
      markers.push({
        kind,
        points: mk.marker.points,
        active: anyActive
      })
    }

    for (const item of childCenters) {
      const sx = item.x + nodeW
      const sy = item.yCenter
      const isActive = parentActive || item.ch.id === props.highlightedSscId
      paths.push({
        d: `M ${sx} ${sy} L ${spineX} ${sy}`,
        active: isActive
      })
    }
    if (childCenters.length > 1) {
      const minY = Math.min(parentY, ...childCenters.map((c) => c.yCenter))
      const maxY = Math.max(parentY, ...childCenters.map((c) => c.yCenter))
      paths.push({
        d: `M ${spineX} ${minY} L ${spineX} ${maxY}`,
        active: anyActive
      })
    }
    paths.push({
      d: `M ${spineX} ${parentY} L ${stemEndX} ${parentY}`,
      active: anyActive
    })
    return { id: `rel-${parent.id}`, paths, markers }
  }

  function place (node: TreeNode, depth: number): { yCenter: number; x: number } {
    const colIndex = maxDepth - depth
    const x = padX + colIndex * (nodeW + colGap)
    let y: number

    if (node.children.length === 0) {
      y = padY + nextRow * (nodeH + rowGap)
      nextRow++
    } else {
      const childCenters = node.children.map((ch) => {
        const res = place(ch, depth + 1)
        return { ch, ...res }
      })
      // Align parent directly with middle child when odd count -> unbroken central tine
      const center = childCenters.length % 2 === 1
        ? childCenters[Math.floor(childCenters.length / 2)]!.yCenter
        : (childCenters[0]!.yCenter + childCenters[childCenters.length - 1]!.yCenter) / 2
      y = Math.round(center - nodeH / 2)

      relations.push(buildRelationGroup(node, x, y + nodeH / 2, childCenters))
    }

    const isHighlighted = node.id === props.highlightedSscId
    nodes.push({
      id: node.id,
      name: node.name,
      genericKey: node.genericKey,
      color: node.color,
      isLeaf: node.isLeaf,
      descriptems: node.descriptems,
      isHighlighted,
      x,
      y
    })
    return { yCenter: y + nodeH / 2, x }
  }

  for (const r of roots) {
    place(r, 0)
  }

  const width = padX * 2 + (maxDepth + 1) * nodeW + maxDepth * colGap
  const height = Math.max(46, padY * 2 + Math.max(1, nextRow) * nodeH + Math.max(0, nextRow - 1) * rowGap)
  return { nodes, relations, width, height }
})

const layoutNodes = computed(() => graphLayout.value.nodes)
const layoutRelations = computed(() => graphLayout.value.relations)
const svgWidth = computed(() => graphLayout.value.width)
const svgHeight = computed(() => graphLayout.value.height)

/**
 * Center the bounded scroll viewport of this moment graph on the highlighted
 * category node (both horizontally and vertically) so large moments (30–45+
 * nodes) immediately display the relevant local neighborhood.
 */
async function centerHighlightedNode (): Promise<void> {
  await nextTick()
  const container = wrapperRef.value
  if (!container) return
  const target = layoutNodes.value.find((n) => n.isHighlighted)
  if (!target) return

  const cx = target.x + nodeW / 2
  const cy = target.y + nodeH / 2
  const nextLeft = Math.max(0, cx - container.clientWidth / 2)
  const nextTop = Math.max(0, cy - container.clientHeight / 2)
  container.scrollTo({ left: nextLeft, top: nextTop, behavior: 'auto' })
}

onMounted(() => {
  void centerHighlightedNode()
})

watch(
  [() => props.highlightedSscId, () => props.modelId, svgWidth, svgHeight],
  () => {
    void centerHighlightedNode()
  }
)

function truncate (text: string, maxLen: number): string {
  if (!text) return ''
  return text.length > maxLen ? `${text.slice(0, maxLen - 1)}…` : text
}

function updateTooltipPos (event: MouseEvent): void {
  const w = 290
  const h = 140
  tooltipPos.x = Math.max(8, Math.min(window.innerWidth - w - 12, event.clientX + 14))
  tooltipPos.y = Math.max(8, Math.min(window.innerHeight - h - 12, event.clientY + 14))
}

function onHoverNode (event: MouseEvent, node: PositionedNode): void {
  hoveredNode.value = node
  updateTooltipPos(event)
}

function onMoveHover (event: MouseEvent): void {
  if (hoveredNode.value) {
    updateTooltipPos(event)
  }
}
</script>

<style scoped>
.moment-model-graph-wrapper {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 5px;
  padding: 6px;
  max-height: 280px;
  overflow: auto;
}

.moment-model-graph-svg {
  display: block;
  max-width: none;
}

.mgraph-edge {
  fill: none;
  stroke: #475569;
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.mgraph-edge.edge-active {
  stroke: #ca8a04;
  stroke-width: 2.2;
}

.mgraph-marker-hollow {
  fill: #ffffff;
  stroke: #475569;
  stroke-width: 1.4;
  stroke-linejoin: round;
}

.mgraph-marker-hollow.marker-active {
  stroke: #ca8a04;
  stroke-width: 1.8;
}

.mgraph-marker-solid {
  fill: #475569;
  stroke: none;
}

.mgraph-marker-solid.marker-active {
  fill: #ca8a04;
}

.mgraph-node {
  cursor: pointer;
}

.mgraph-node:hover .mgraph-rect {
  stroke: #1976d2;
  stroke-width: 2;
}

.mgraph-rect {
  fill: #ffffff;
  stroke: #64748b;
  stroke-width: 1.3;
}

.mgraph-rect.rect-no-desc {
  stroke-dasharray: 3 2;
  stroke: #d97706;
}

.mgraph-rect.rect-highlighted {
  fill: #fef08a;
  stroke: #ca8a04;
  stroke-width: 2.8;
}

.mgraph-label {
  font-size: 11px;
  fill: #1e293b;
  pointer-events: none;
}

.mgraph-label.label-highlighted {
  font-weight: 800;
  fill: #713f12;
}

.mgraph-desc-badge {
  font-size: 9.5px;
  font-weight: 700;
  fill: #0f766e;
  pointer-events: none;
}

.mgraph-promote-btn {
  cursor: pointer;
}

.promote-btn-bg {
  fill: #ffffff;
  stroke: #ca8a04;
  stroke-width: 1.2;
}

.mgraph-promote-btn:hover .promote-btn-bg {
  fill: #1976d2;
  stroke: #1976d2;
}

.promote-btn-icon {
  font-size: 11px;
  font-weight: 800;
  fill: #713f12;
  pointer-events: none;
}

.mgraph-promote-btn:hover .promote-btn-icon {
  fill: #ffffff;
}

.mgraph-floating-tooltip {
  position: fixed;
  z-index: 2800;
  width: 280px;
  max-height: 220px;
  overflow-y: auto;
  background: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  box-shadow: 0 8px 22px rgba(15, 23, 42, 0.22);
  padding: 8px 10px;
  pointer-events: none;
  font-size: 12px;
  color: #1e293b;
}

.tooltip-header {
  border-bottom: 1px solid #e2e8f0;
  padding-bottom: 4px;
}

.tooltip-count {
  font-size: 10.5px;
  color: #0f766e;
  font-weight: 700;
}

.tooltip-quotes {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.tooltip-quote {
  font-style: italic;
  font-size: 11.5px;
  line-height: 1.35;
  background: #f8fafc;
  border-left: 3px solid #94a3b8;
  padding: 3px 6px;
  border-radius: 0 3px 3px 0;
}

.tooltip-empty {
  font-style: italic;
  font-size: 11px;
  color: #64748b;
}
</style>
