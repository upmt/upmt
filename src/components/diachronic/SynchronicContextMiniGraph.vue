<template>
  <!--
    Reusable interactive SVG neighborhood graph centered on a Generic Synchronic
    Category, oriented Leaves (left) -> Roots (right) to match μPMT's horizontal
    synchronic grammar:
    Children on the left with aggregation (◊) / specialization (△) markers,
    Selected Category in the center, and Parents / [Root] on the right.
    Clicking any child or parent node navigates directly to that category.
  -->
  <div class="context-mini-graph-wrapper">
    <div class="row items-center justify-between q-mb-xs">
      <span class="mini-graph-caption">
        {{ t('diachronicViews.synchronicOrganizer.contextGraphTitle') }}
      </span>
      <span class="mini-graph-legend row items-center q-gutter-xs">
        <template v-if="activeNotation === 'uml'">
          <span class="legend-item row items-center no-wrap">
            <svg width="20" height="10" viewBox="0 0 20 10" class="q-mr-xs">
              <line x1="0" y1="5" x2="8" y2="5" stroke="#475569" stroke-width="1.3" />
              <polygon points="19,5 13.5,1.2 8,5 13.5,8.8" fill="#fff" stroke="#475569" stroke-width="1.2" />
            </svg>
            {{ t('diachronicViews.synchronicOrganizer.legendAggregation') }}
          </span>
          <span class="legend-item row items-center no-wrap">
            <svg width="18" height="10" viewBox="0 0 18 10" class="q-mr-xs">
              <line x1="0" y1="5" x2="8" y2="5" stroke="#475569" stroke-width="1.3" />
              <polygon points="17,5 8,1.2 8,8.8" fill="#fff" stroke="#475569" stroke-width="1.2" />
            </svg>
            {{ t('diachronicViews.synchronicOrganizer.legendSpecialization') }}
          </span>
        </template>
        <template v-else>
          <span class="legend-item row items-center no-wrap">
            <svg width="20" height="10" viewBox="0 0 20 10" class="q-mr-xs">
              <line x1="7" y1="5" x2="19" y2="5" stroke="#475569" stroke-width="1.3" />
              <line x1="13" y1="1.5" x2="13" y2="8.5" stroke="#475569" stroke-width="1.3" />
              <polygon points="1,5 8,1.8 8,8.2" fill="#475569" />
            </svg>
            {{ t('diachronicViews.synchronicOrganizer.legendAggregation') }}
          </span>
          <span class="legend-item row items-center no-wrap">
            <svg width="18" height="10" viewBox="0 0 18 10" class="q-mr-xs">
              <line x1="1" y1="5" x2="11" y2="5" stroke="#475569" stroke-width="1.3" />
              <polygon points="17,5 10,1.8 10,8.2" fill="#475569" />
            </svg>
            {{ t('diachronicViews.synchronicOrganizer.legendSpecialization') }}
          </span>
        </template>
      </span>
    </div>

    <div class="context-mini-graph-scroll">
      <svg
        class="context-mini-graph-svg"
        :width="svgWidth"
        :height="svgHeight"
        :viewBox="`0 0 ${svgWidth} ${svgHeight}`"
        role="img"
        :aria-label="node.displayName"
      >
        <!-- Left Relations: Children / [Leaf] (left) -> Center (UML or Historic) -->
        <g>
          <path
            v-for="(seg, idx) in leftRelations.paths"
            :key="`lpath-${idx}`"
            :d="seg.d"
            class="graph-edge"
            :class="seg.cls"
          />
          <polygon
            v-for="(mk, idx) in leftRelations.markers"
            :key="`lmk-${idx}`"
            :points="mk.points"
            :class="[
              mk.kind === 'solid-triangle' ? 'relation-shape-solid' : 'relation-shape',
              mk.cls
            ]"
          />
          <text
            v-for="lbl in leftRelations.counts"
            :key="`lcnt-${lbl.id}`"
            :x="lbl.x"
            :y="lbl.y"
            class="edge-count-label"
            text-anchor="middle"
          >
            {{ lbl.text }}
          </text>
        </g>

        <!-- Right Relations: Center -> Parents / [Root] (right) -->
        <g>
          <path
            v-for="(seg, idx) in rightRelations.paths"
            :key="`rpath-${idx}`"
            :d="seg.d"
            class="graph-edge"
            :class="seg.cls"
          />
          <text
            v-for="lbl in rightRelations.counts"
            :key="`rcnt-${lbl.id}`"
            :x="lbl.x"
            :y="lbl.y"
            class="edge-count-label"
            text-anchor="middle"
          >
            {{ lbl.text }}
          </text>
        </g>

        <!-- Cycle Back-Edge (if category participates in a cycle) -->
        <g v-if="hasCycle">
          <path
            :d="`M ${centerX + nodeW / 2} ${centerY} C ${centerX + nodeW / 2} ${Math.max(4, centerY - 34)}, ${centerX - 46} ${Math.max(4, centerY - 34)}, ${centerX} ${centerY + 6}`"
            class="graph-edge edge-cycle"
          />
          <text
            :x="centerX - 20"
            :y="Math.max(12, centerY - 14)"
            class="cycle-label"
            text-anchor="end"
          >
            ↺ cycle
          </text>
        </g>

        <!-- Left Column Nodes: Children + optional empty [Leaf] placeholder -->
        <g
          v-for="ch in leftChildNodes"
          :key="`node-ch-${ch.id}`"
          :class="ch.isLeafPlaceholder ? 'graph-node-static' : 'graph-node-clickable'"
          @click="!ch.isLeafPlaceholder && emit('selectCategory', ch.key)"
        >
          <rect
            :x="ch.x"
            :y="ch.y"
            :width="nodeW"
            :height="nodeH"
            rx="4"
            class="node-rect"
            :class="ch.isLeafPlaceholder ? 'rect-leaf-placeholder' : 'rect-child'"
          />
          <text
            v-if="!ch.isLeafPlaceholder"
            :x="ch.x + nodeW / 2"
            :y="ch.y + nodeH / 2 + 4"
            class="node-text"
            text-anchor="middle"
          >
            {{ truncate(ch.label, 20) }}
          </text>
          <title>
            {{ ch.isLeafPlaceholder
              ? `${t('diachronicViews.synchronicOrganizer.leafNodeLabel')} (${ch.count}×)`
              : `${ch.label} (${ch.count}×)` }}
          </title>
        </g>

        <text
          v-if="hiddenChildrenCount > 0"
          :x="leftX + nodeW / 2"
          :y="svgHeight - 6"
          class="overflow-label"
          text-anchor="middle"
        >
          +{{ hiddenChildrenCount }} {{ t('diachronicViews.synchronicOrganizer.moreLabel') }}
        </text>

        <!-- Center Node: Selected Category -->
        <g class="graph-node-center">
          <rect
            :x="centerX"
            :y="centerY"
            :width="nodeW"
            :height="nodeH"
            rx="5"
            class="node-rect rect-center"
            :class="centerSeverityClass"
            :style="node.color ? { fill: node.color } : undefined"
          />
          <text
            :x="centerX + nodeW / 2"
            :y="centerY + nodeH / 2 + 4"
            class="node-text node-text-center"
            text-anchor="middle"
          >
            {{ truncate(node.displayName, 20) }}
          </text>
          <title>{{ node.displayName }}</title>
        </g>

        <!-- Right Column Nodes: Parents + optional [Root] indicator (roots on the right) -->
        <g
          v-for="p in rightParentNodes"
          :key="`node-p-${p.id}`"
          :class="p.isRootPlaceholder ? 'graph-node-static' : 'graph-node-clickable'"
          @click="!p.isRootPlaceholder && emit('selectCategory', p.key)"
        >
          <rect
            :x="p.x"
            :y="p.y"
            :width="nodeW"
            :height="nodeH"
            rx="4"
            class="node-rect"
            :class="p.isRootPlaceholder ? 'rect-root-placeholder' : 'rect-neighbor'"
          />
          <text
            :x="p.x + nodeW / 2"
            :y="p.y + nodeH / 2 + 4"
            class="node-text"
            :class="{ 'text-root-placeholder': p.isRootPlaceholder }"
            text-anchor="middle"
          >
            {{ truncate(p.label, 20) }}
          </text>
          <title>{{ p.label }} ({{ p.count }}×)</title>
        </g>

        <text
          v-if="hiddenParentsCount > 0"
          :x="rightX + nodeW / 2"
          :y="svgHeight - 6"
          class="overflow-label"
          text-anchor="middle"
        >
          +{{ hiddenParentsCount }} {{ t('diachronicViews.synchronicOrganizer.moreLabel') }}
        </text>
      </svg>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useDiachronicI18n } from 'src/composables/useDiachronicI18n'
import type { GenericSynchronicAuditNode } from 'src/utils/diachronic/synchronicAudit'
import { buildMarkerGeometry } from 'src/utils/synchronicGraph/edgeGeometry'
import type { MarkerKind, SynchronicNotation } from 'src/utils/synchronicGraph/types'

interface ParentGraphNode {
  id: string
  key: string
  label: string
  count: number
  isRootPlaceholder: boolean
  x: number
  y: number
}

interface ChildGraphNode {
  id: string
  key: string
  label: string
  count: number
  isLeafPlaceholder: boolean
  abstractionType: '' | 'aggregation' | 'specialization'
  x: number
  y: number
}

defineOptions({
  name: 'SynchronicContextMiniGraph'
})

const props = withDefaults(defineProps<{
  /** Currently inspected generic synchronic category node. */
  node: GenericSynchronicAuditNode
  /** Active SVG relation notation (UML vs Historic). */
  notation?: SynchronicNotation
}>(), {
  notation: 'uml'
})

const emit = defineEmits<{
  (e: 'selectCategory', key: string): void
}>()

const { t } = useDiachronicI18n()

const MAX_VISIBLE = 5
const svgWidth = 560
const nodeW = 148
const nodeH = 26
const rowGap = 8
const padY = 24
const leftX = 12
const centerX = 206
const rightX = 400

const rawParentEntries = computed(() => {
  const entries: Array<{ id: string; key: string; label: string; count: number; isRootPlaceholder: boolean }> = []
  if (props.node.rootCount > 0) {
    entries.push({
      id: '__root__',
      key: '',
      label: `[${t('diachronicViews.synchronicOrganizer.rootBadge')}]`,
      count: props.node.rootCount,
      isRootPlaceholder: true
    })
  }
  for (const p of props.node.parents) {
    entries.push({
      id: p.name,
      key: p.name,
      label: p.name,
      count: p.count,
      isRootPlaceholder: false
    })
  }
  return entries
})

const visibleParentEntries = computed(() => rawParentEntries.value.slice(0, MAX_VISIBLE))
const hiddenParentsCount = computed(() => Math.max(0, rawParentEntries.value.length - MAX_VISIBLE))

const rawChildEntries = computed(() => {
  const entries: Array<{
    id: string
    key: string
    label: string
    count: number
    isLeafPlaceholder: boolean
    abstractionType: '' | 'aggregation' | 'specialization'
  }> = []
  const leafCount = props.node.instances.filter((i) => i.childrenGenericNames.length === 0).length
  if (leafCount > 0) {
    entries.push({
      id: '__leaf__',
      key: '',
      label: '',
      count: leafCount,
      isLeafPlaceholder: true,
      abstractionType: ''
    })
  }
  const childCounts = new Map<string, number>()
  const childAbsCounts = new Map<string, { agg: number; spec: number }>()
  for (const inst of props.node.instances) {
    for (const ch of inst.childrenGenericNames) {
      childCounts.set(ch, (childCounts.get(ch) ?? 0) + 1)
      const acc = childAbsCounts.get(ch) ?? { agg: 0, spec: 0 }
      if (inst.abstractionType === 'aggregation') acc.agg++
      else if (inst.abstractionType === 'specialization') acc.spec++
      childAbsCounts.set(ch, acc)
    }
  }
  const sortedChildren = [...props.node.childrenNames].sort(
    (a, b) => (childCounts.get(b) ?? 0) - (childCounts.get(a) ?? 0) || a.localeCompare(b)
  )
  for (const name of sortedChildren) {
    const abs = childAbsCounts.get(name)
    let abstractionType: '' | 'aggregation' | 'specialization' = ''
    if (abs && (abs.agg > 0 || abs.spec > 0)) {
      abstractionType = abs.agg >= abs.spec ? 'aggregation' : 'specialization'
    }
    entries.push({
      id: name,
      key: name,
      label: name,
      count: childCounts.get(name) ?? 0,
      isLeafPlaceholder: false,
      abstractionType
    })
  }
  return entries
})

const visibleChildEntries = computed(() => rawChildEntries.value.slice(0, MAX_VISIBLE))
const hiddenChildrenCount = computed(() => Math.max(0, rawChildEntries.value.length - MAX_VISIBLE))

const maxRows = computed(() =>
  Math.max(1, visibleParentEntries.value.length, visibleChildEntries.value.length)
)

const svgHeight = computed(() => {
  const contentH = maxRows.value * nodeH + Math.max(0, maxRows.value - 1) * rowGap
  const extraBottom = hiddenParentsCount.value > 0 || hiddenChildrenCount.value > 0 ? 18 : 0
  return Math.max(96, padY * 2 + contentH + extraBottom)
})

const centerY = computed(() => Math.round((svgHeight.value - nodeH) / 2))

function columnY (index: number, count: number): number {
  const colH = count * nodeH + Math.max(0, count - 1) * rowGap
  const startY = Math.round((svgHeight.value - colH) / 2)
  return startY + index * (nodeH + rowGap)
}

const leftChildNodes = computed<ChildGraphNode[]>(() =>
  visibleChildEntries.value.map((entry, idx) => ({
    ...entry,
    x: leftX,
    y: columnY(idx, visibleChildEntries.value.length)
  }))
)

const rightParentNodes = computed<ParentGraphNode[]>(() =>
  visibleParentEntries.value.map((entry, idx) => ({
    ...entry,
    x: rightX,
    y: columnY(idx, visibleParentEntries.value.length)
  }))
)

const activeNotation = computed<SynchronicNotation>(() => props.notation ?? 'uml')

const hasAbstractionConflict = computed(() =>
  props.node.issues.some((i) => i.type === 'abstraction_conflict')
)

const hasCycle = computed(() =>
  props.node.issues.some((i) => i.type === 'cycle')
)

const leftRelations = computed(() => {
  const paths: Array<{ d: string; cls: string }> = []
  const markers: Array<{ kind: MarkerKind; points: string; cls: string }> = []
  const counts: Array<{ id: string; x: number; y: number; text: string }> = []

  const cy = centerY.value + nodeH / 2
  const childRight = leftX + nodeW
  const spineX = Math.round(childRight + (centerX - childRight) * 0.52)
  const leafPlaceholder = leftChildNodes.value.find((c) => c.isLeafPlaceholder)
  const realChildren = leftChildNodes.value.filter((c) => !c.isLeafPlaceholder)

  // Optional [Leaf] dashed orthogonal connector
  if (leafPlaceholder) {
    const ly = leafPlaceholder.y + nodeH / 2
    const leafSpineX = spineX - 10
    paths.push({
      d: `M ${childRight} ${ly} L ${leafSpineX} ${ly} L ${leafSpineX} ${cy} L ${centerX} ${cy}`,
      cls: 'edge-dashed-leaf'
    })
    counts.push({
      id: leafPlaceholder.id,
      x: Math.round((childRight + leafSpineX) / 2),
      y: ly - 4,
      text: `${leafPlaceholder.count}×`
    })
  }

  if (realChildren.length === 0) {
    return { paths, markers, counts }
  }

  const errCls = hasAbstractionConflict.value ? 'edge-error' : ''
  const mkErrCls = hasAbstractionConflict.value ? 'marker-error' : ''
  const distinctTypes = new Set(realChildren.map((c) => c.abstractionType))
  const uniformType = distinctTypes.size === 1 ? realChildren[0]!.abstractionType : ''
  const markerScale = 0.85

  if (activeNotation.value === 'historic' && uniformType === 'specialization' && !hasAbstractionConflict.value) {
    // Historic Specialization: direct straight arrows with solid triangles entering Center
    for (const ch of realChildren) {
      const sy = ch.y + nodeH / 2
      const angle = Math.atan2(cy - sy, centerX - childRight)
      const mk = buildMarkerGeometry('solid-triangle', centerX, cy, angle, markerScale)
      paths.push({
        d: `M ${childRight} ${sy} L ${mk.backX} ${mk.backY}`,
        cls: errCls
      })
      markers.push({
        kind: 'solid-triangle',
        points: mk.marker.points,
        cls: mkErrCls
      })
      counts.push({
        id: ch.id,
        x: Math.round(childRight + (centerX - childRight) * 0.36),
        y: Math.round(sy + (cy - sy) * 0.36) - 4,
        text: `${ch.count}×`
      })
    }
    return { paths, markers, counts }
  }

  if (activeNotation.value === 'historic' && uniformType === 'aggregation' && !hasAbstractionConflict.value) {
    // Historic Aggregation: orthogonal rake from Center + solid triangles pointing LEFT into children
    paths.push({ d: `M ${centerX} ${cy} L ${spineX} ${cy}`, cls: errCls })
    if (realChildren.length > 1) {
      const minY = Math.min(cy, ...realChildren.map((c) => c.y + nodeH / 2))
      const maxY = Math.max(cy, ...realChildren.map((c) => c.y + nodeH / 2))
      paths.push({ d: `M ${spineX} ${minY} L ${spineX} ${maxY}`, cls: errCls })
    }
    for (const ch of realChildren) {
      const sy = ch.y + nodeH / 2
      const mk = buildMarkerGeometry('solid-triangle', childRight, sy, Math.PI, markerScale)
      paths.push({ d: `M ${spineX} ${sy} L ${mk.backX} ${mk.backY}`, cls: errCls })
      markers.push({ kind: 'solid-triangle', points: mk.marker.points, cls: mkErrCls })
      counts.push({
        id: ch.id,
        x: Math.round((mk.backX + spineX) / 2),
        y: sy - 4,
        text: `${ch.count}×`
      })
    }
    return { paths, markers, counts }
  }

  // UML (or mixed/conflicting types): clean orthogonal rake into Center
  let stemEndX = centerX
  if (activeNotation.value === 'uml' && (uniformType === 'aggregation' || uniformType === 'specialization')) {
    const kind: MarkerKind = uniformType === 'aggregation' ? 'hollow-diamond' : 'hollow-triangle'
    const mk = buildMarkerGeometry(kind, centerX, cy, 0, markerScale)
    stemEndX = mk.backX
    markers.push({ kind, points: mk.marker.points, cls: mkErrCls })
  }

  for (const ch of realChildren) {
    const sy = ch.y + nodeH / 2
    paths.push({ d: `M ${childRight} ${sy} L ${spineX} ${sy}`, cls: errCls })
    counts.push({
      id: ch.id,
      x: Math.round((childRight + spineX) / 2),
      y: sy - 4,
      text: `${ch.count}×`
    })
  }
  if (realChildren.length > 1) {
    const minY = Math.min(cy, ...realChildren.map((c) => c.y + nodeH / 2))
    const maxY = Math.max(cy, ...realChildren.map((c) => c.y + nodeH / 2))
    paths.push({ d: `M ${spineX} ${minY} L ${spineX} ${maxY}`, cls: errCls })
  }
  paths.push({ d: `M ${spineX} ${cy} L ${stemEndX} ${cy}`, cls: errCls })

  return { paths, markers, counts }
})

const rightRelations = computed(() => {
  const paths: Array<{ d: string; cls: string }> = []
  const counts: Array<{ id: string; x: number; y: number; text: string }> = []
  if (rightParentNodes.value.length === 0) return { paths, counts }

  const startX = centerX + nodeW
  const cy = centerY.value + nodeH / 2
  const spineX = Math.round(startX + (rightX - startX) * 0.48)
  const isMultiParent = rightParentNodes.value.length > 1

  for (const p of rightParentNodes.value) {
    const py = p.y + nodeH / 2
    const cls = p.isRootPlaceholder
      ? 'edge-dashed'
      : isMultiParent
        ? 'edge-warning'
        : ''
    paths.push({
      d: `M ${startX} ${cy} L ${spineX} ${cy} L ${spineX} ${py} L ${rightX} ${py}`,
      cls
    })
    counts.push({
      id: p.id,
      x: Math.round((spineX + rightX) / 2),
      y: py - 4,
      text: `${p.count}×`
    })
  }
  return { paths, counts }
})

const centerSeverityClass = computed(() => {
  if (props.node.maxSeverity === 'error') return 'rect-severity-error'
  if (props.node.maxSeverity === 'warning') return 'rect-severity-warning'
  if (props.node.maxSeverity === 'info') return 'rect-severity-info'
  return 'rect-severity-clean'
})

function truncate (text: string, maxLen: number): string {
  if (!text) return ''
  return text.length > maxLen ? `${text.slice(0, maxLen - 1)}…` : text
}
</script>

<style scoped>
.context-mini-graph-wrapper {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  padding: 6px 8px;
  margin-bottom: 8px;
}

.mini-graph-caption {
  font-size: 11px;
  font-weight: 700;
  color: #475569;
}

.mini-graph-legend {
  font-size: 10.5px;
  color: #64748b;
}

.legend-item {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 3px;
  padding: 0 5px;
}

.context-mini-graph-scroll {
  overflow-x: auto;
  display: flex;
  justify-content: center;
}

.context-mini-graph-svg {
  display: block;
  flex-shrink: 0;
}

.graph-edge {
  fill: none;
  stroke: #475569;
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.edge-dashed {
  stroke-dasharray: 4 3;
  stroke: #d97706;
}

.edge-dashed-leaf {
  stroke-dasharray: 4 3;
  stroke: #94a3b8;
}

.edge-warning {
  stroke: #ea580c;
}

.edge-error {
  stroke: #dc2626;
  stroke-dasharray: 4 2;
}

.edge-cycle {
  stroke: #dc2626;
  stroke-width: 2;
  stroke-dasharray: 5 3;
}

.edge-count-label {
  font-size: 9.5px;
  font-weight: 700;
  fill: #64748b;
}

.relation-shape {
  fill: #ffffff;
  stroke: #475569;
  stroke-width: 1.4;
  stroke-linejoin: round;
}

.relation-shape.marker-error {
  stroke: #dc2626;
}

.relation-shape-solid {
  fill: #475569;
  stroke: none;
}

.relation-shape-solid.marker-error {
  fill: #dc2626;
}

.cycle-label {
  font-size: 10px;
  font-weight: 700;
  fill: #dc2626;
}

.graph-node-clickable {
  cursor: pointer;
}

.graph-node-clickable:hover .node-rect {
  stroke: #1976d2;
  stroke-width: 2;
  fill: #e3f2fd;
}

.node-rect {
  stroke-width: 1.4;
}

.rect-neighbor {
  fill: #ffffff;
  stroke: #64748b;
}

.rect-child {
  fill: #eff6ff;
  stroke: #3b82f6;
}

.rect-root-placeholder {
  fill: #fffbeb;
  stroke: #d97706;
  stroke-dasharray: 4 3;
}

.rect-leaf-placeholder {
  fill: #f8fafc;
  stroke: #cbd5e1;
  stroke-dasharray: 3 3;
}

.rect-center {
  fill: #ffffff;
  stroke-width: 2.2;
}

.rect-severity-error {
  stroke: #dc2626;
}

.rect-severity-warning {
  stroke: #d97706;
}

.rect-severity-info {
  stroke: #0284c7;
}

.rect-severity-clean {
  stroke: #1976d2;
}

.node-text {
  font-size: 11px;
  fill: #1e293b;
  pointer-events: none;
}

.node-text-center {
  font-weight: 700;
}

.text-root-placeholder {
  fill: #92400e;
  font-weight: 700;
}

.text-leaf-placeholder {
  fill: #94a3b8;
  font-style: italic;
}

.overflow-label {
  font-size: 10px;
  fill: #64748b;
  font-style: italic;
}
</style>
