<template>
  <!--
    Generic, reusable SVG Synchronic Graph component.
    Provides:
    - Exact 1:1 pixel layout & geometrically exact SVG relations (UML or Historic)
    - Smooth native viewBox pan / mouse-wheel zoom / Fit-to-view / 100% reset
    - Subtree collapse/expand
    - Rich hover tooltip for verbatims, criteria, and structural errors
    - Standalone SVG export with embedded styles
  -->
  <div
    ref="viewportRef"
    class="synchronic-svg-viewport"
    :class="{
      'is-panning': isPanning,
      'is-external-drop-canvas': externalDropState.onCanvas
    }"
    @wheel.prevent="onWheel"
    @pointerdown="onPointerDown"
    @pointermove="onPointerMove"
    @pointerup="onPointerUp"
    @pointerleave="onPointerUp"
    @click="emit('canvasClick')"
    @dragenter.prevent="onExternalDragOver"
    @dragover.prevent="onExternalDragOver"
    @dragleave="onExternalDragLeave"
    @drop.prevent="onExternalDrop"
  >
    <!-- Empty state (also acts as a drop target when editable) -->
    <div v-if="layout.nodes.length === 0" class="sg-empty-state">
      <q-icon name="mdi-graph-outline" size="36px" color="grey-5" />
      <div class="q-mt-xs text-grey-6">{{ emptyLabel }}</div>
      <div v-if="editable" class="q-mt-xs text-caption text-grey-5">
        {{ t('synchronicSvg.emptyDropHint') }}
      </div>
    </div>

    <!-- Main SVG canvas -->
    <svg
      v-else
      ref="svgRef"
      class="sg-canvas"
      :viewBox="viewBoxString"
      preserveAspectRatio="xMidYMid meet"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      :aria-label="data.title || 'Synchronic graph'"
    >
      <SynchronicSvgEdges
        :relations="relations"
        @relation-click="onRelationClick"
        @relation-hover="onRelationHover"
        @hover-end="onHoverEnd"
      />
      <SynchronicSvgNodes
        :nodes="layout.nodes"
        :descriptems="layout.descriptems"
        :orientation="orientation ?? 'horizontal'"
        :compact="compact ?? false"
        :editable="editable ?? false"
        :selected-node-id="selectedNodeId ?? null"
        :focused-node-id="focusedNodeId ?? null"
        :highlighted-node-id="hoveredNodeId ?? null"
        :highlighted-descriptem-id="highlightedDescriptemId ?? null"
        :drag-source-id="dragState.active ? dragState.sourceId : null"
        :drop-target-id="activeDropTargetId"
        @node-pointer-down="onNodePointerDown"
        @node-click="onNodeClick"
        @node-dbl-click="onNodeDblClick"
        @node-menu-click="onNodeMenuClick"
        @node-color-click="onNodeColorClick"
        @node-note-click="onNodeNoteClick"
        @node-context-menu="onNodeContextMenu"
        @toggle-collapse="toggleCollapse"
        @node-hover="onNodeHover"
        @descriptem-click="onDescriptemClick"
        @descriptem-hover="onDescriptemHover"
        @hover-end="onHoverEnd"
      />
      <!-- Floating ghost copy of the dragged category following the pointer -->
      <g
        v-if="dragState.active && dragGhostNode"
        class="sg-drag-ghost"
        :transform="`translate(${dragState.ghostX}, ${dragState.ghostY})`"
      >
        <rect
          x="0"
          y="0"
          :width="dragGhostNode.width"
          :height="dragGhostNode.height"
          rx="6"
          class="sg-ghost-rect"
          :class="{ 'is-new-root': dragState.dropAsNewRoot }"
        />
        <g :transform="`translate(7, ${dragGhostNode.height / 2 - 6})`">
          <rect x="0" y="0" width="12" height="12" rx="2" class="sg-ghost-s-box" />
          <text x="6" y="9.2" text-anchor="middle" class="sg-ghost-s-letter">S</text>
        </g>
        <text
          :x="22 + (dragGhostNode.width - 30) / 2"
          :y="dragGhostNode.height / 2 - ((dragGhostNode.lines.length - 1) * (compact ? 15 : 17)) / 2 + 4"
          text-anchor="middle"
          class="sg-ghost-text"
        >
          <tspan
            v-for="(line, li) in dragGhostNode.lines"
            :key="li"
            :x="22 + (dragGhostNode.width - 30) / 2"
            :dy="li === 0 ? 0 : (compact ? 15 : 17)"
          >
            {{ line }}
          </tspan>
        </text>
        <!-- Visual cue when hovering outside graph bounds to create a new root tree -->
        <g
          v-if="dragState.dropAsNewRoot"
          :transform="`translate(${dragGhostNode.width / 2}, ${dragGhostNode.height + 12})`"
        >
          <rect x="-46" y="-9" width="92" height="18" rx="9" class="sg-new-root-pill" />
          <text x="0" y="3.5" text-anchor="middle" class="sg-new-root-text">
            {{ t('synchronicSvg.dropNewRootBadge') }}
          </text>
        </g>
      </g>
    </svg>

    <!-- Vertical floating zoom / fit / collapse controls (top-left) -->
    <div v-if="showControls && layout.nodes.length > 0" class="sg-floating-controls">
      <q-btn
        flat
        dense
        round
        size="sm"
        icon="mdi-plus"
        :title="t('synchronicSvg.zoomIn')"
        @click.stop="zoomBy(1.25)"
      />
      <q-btn
        flat
        dense
        round
        size="sm"
        icon="mdi-minus"
        :title="t('synchronicSvg.zoomOut')"
        @click.stop="zoomBy(1 / 1.25)"
      />
      <q-separator class="q-my-xs full-width" />
      <q-btn
        flat
        dense
        round
        size="sm"
        icon="mdi-fit-to-screen-outline"
        :title="t('synchronicSvg.fitToView')"
        @click.stop="fitToView()"
      />
      <q-btn
        flat
        dense
        round
        size="sm"
        icon="mdi-magnify-remove-outline"
        :title="t('synchronicSvg.resetZoom')"
        @click.stop="resetZoom()"
      />
      <q-btn
        v-if="collapsedIds.size > 0"
        flat
        dense
        round
        size="sm"
        icon="mdi-unfold-more-horizontal"
        :title="t('synchronicSvg.expandAll')"
        @click.stop="expandAll()"
      />
      <q-btn
        v-if="hasCollapsibleNodes"
        flat
        dense
        round
        size="sm"
        icon="mdi-unfold-less-horizontal"
        :title="t('synchronicSvg.collapseAll')"
        @click.stop="collapseAll()"
      />
    </div>

    <!-- Dynamic notation legend (bottom-left) -->
    <div v-if="showLegend && layout.nodes.length > 0" class="sg-legend">
      <template v-if="notation === 'uml'">
        <span class="sg-legend-item">
          <svg width="26" height="12" viewBox="0 0 26 12">
            <line x1="0" y1="6" x2="12" y2="6" stroke="#334155" stroke-width="1.5" />
            <polygon points="25,6 18.5,1.5 12,6 18.5,10.5" fill="#fff" stroke="#334155" stroke-width="1.4" />
          </svg>
          {{ t('synchronicSvg.legendAggregation') }}
        </span>
        <span class="sg-legend-item">
          <svg width="24" height="12" viewBox="0 0 24 12">
            <line x1="0" y1="6" x2="12" y2="6" stroke="#334155" stroke-width="1.5" />
            <polygon points="23,6 12,1.5 12,10.5" fill="#fff" stroke="#334155" stroke-width="1.4" />
          </svg>
          {{ t('synchronicSvg.legendSpecialization') }}
        </span>
        <span class="sg-legend-item">
          <svg width="24" height="12" viewBox="0 0 24 12">
            <line x1="0" y1="6" x2="22" y2="6" stroke="#64748b" stroke-width="1.3" stroke-dasharray="4 3" />
            <path d="M 15 2 L 22 6 L 15 10" fill="none" stroke="#64748b" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          {{ t('synchronicSvg.legendDescriptem') }}
        </span>
      </template>
      <template v-else>
        <span class="sg-legend-item">
          <svg width="28" height="12" viewBox="0 0 28 12">
            <line x1="9" y1="6" x2="27" y2="6" stroke="#334155" stroke-width="1.5" />
            <line x1="17" y1="1.5" x2="17" y2="10.5" stroke="#334155" stroke-width="1.5" />
            <polygon points="1,6 10,2 10,10" fill="#334155" />
          </svg>
          {{ t('synchronicSvg.legendAggregationHistoric') }}
        </span>
        <span class="sg-legend-item">
          <svg width="24" height="12" viewBox="0 0 24 12">
            <line x1="1" y1="6" x2="15" y2="6" stroke="#334155" stroke-width="1.5" />
            <polygon points="23,6 14,2 14,10" fill="#334155" />
          </svg>
          {{ t('synchronicSvg.legendSpecializationHistoric') }}
        </span>
        <span class="sg-legend-item">
          <svg width="24" height="12" viewBox="0 0 24 12">
            <line x1="9" y1="6" x2="23" y2="6" stroke="#64748b" stroke-width="1.3" />
            <polygon points="1,6 10,2 10,10" fill="#64748b" />
          </svg>
          {{ t('synchronicSvg.legendDescriptemHistoric') }}
        </span>
      </template>
    </div>

    <!-- Hover tooltip (verbatims, criterion, errors) -->
    <Teleport to="body">
      <div
        v-if="tooltip"
        class="sg-floating-tooltip"
        :style="{ left: `${tooltip.x}px`, top: `${tooltip.y}px` }"
      >
        <div class="sg-tt-title">{{ tooltip.title }}</div>
        <div v-if="tooltip.subtitle" class="sg-tt-sub">{{ tooltip.subtitle }}</div>
        <div v-if="tooltip.errors.length" class="sg-tt-errors">
          <div v-for="(err, i) in tooltip.errors" :key="i">⚠ {{ err }}</div>
        </div>
        <div v-if="tooltip.quotes.length" class="sg-tt-quotes">
          <div v-for="(q, i) in tooltip.quotes.slice(0, 5)" :key="i" class="sg-tt-quote">
            “{{ q }}”
          </div>
          <div v-if="tooltip.quotes.length > 5" class="sg-tt-more">
            +{{ tooltip.quotes.length - 5 }} …
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import { useDiachronicI18n } from 'src/composables/useDiachronicI18n'
import { computeSynchronicLayout } from 'src/utils/synchronicGraph/layout'
import { computeAllRelationGeometries } from 'src/utils/synchronicGraph/edgeGeometry'
import type {
  LayoutCategoryNode,
  LayoutDescriptemBox,
  RenderedRelation,
  SynchronicDescriptemsMode,
  SynchronicDirectEdgeStyle,
  SynchronicGraphData,
  SynchronicLayoutOptions,
  SynchronicNotation,
  SynchronicOrientation
} from 'src/utils/synchronicGraph/types'
import SynchronicSvgEdges from './SynchronicSvgEdges.vue'
import SynchronicSvgNodes from './SynchronicSvgNodes.vue'

defineOptions({
  name: 'SynchronicSvgGraph'
})

const props = withDefaults(
  defineProps<{
    data: SynchronicGraphData
    orientation?: SynchronicOrientation
    notation?: SynchronicNotation
    descriptemsMode?: SynchronicDescriptemsMode
    shortenDescriptems?: boolean
    verticalDescriptems?: boolean
    directEdgeStyle?: SynchronicDirectEdgeStyle
    compact?: boolean
    editable?: boolean
    showControls?: boolean
    showLegend?: boolean
    selectedNodeId?: string | null
    focusedNodeId?: string | null
    highlightedDescriptemId?: string | null
    emptyLabel?: string
  }>(),
  {
    orientation: 'horizontal',
    notation: 'uml',
    descriptemsMode: 'leaves',
    shortenDescriptems: false,
    verticalDescriptems: false,
    directEdgeStyle: 'straight',
    compact: false,
    editable: false,
    showControls: true,
    showLegend: true,
    selectedNodeId: null,
    focusedNodeId: null,
    highlightedDescriptemId: null,
    emptyLabel: 'Empty synchronic graph'
  }
)

const emit = defineEmits<{
  (e: 'nodeClick', node: LayoutCategoryNode, event: MouseEvent): void
  (e: 'nodeDblClick', node: LayoutCategoryNode, event: MouseEvent): void
  (e: 'nodeMenuClick', node: LayoutCategoryNode, event: MouseEvent): void
  (e: 'nodeColorClick', node: LayoutCategoryNode, event: MouseEvent): void
  (e: 'nodeNoteClick', node: LayoutCategoryNode): void
  (e: 'nodeContextMenu', node: LayoutCategoryNode, event: MouseEvent): void
  (e: 'descriptemClick', desc: LayoutDescriptemBox, event: MouseEvent): void
  (e: 'relationClick', relation: RenderedRelation, event: MouseEvent): void
  (e: 'reparentNode', sourceId: string, targetParentId: string | null): void
  (e: 'externalDrop', payload: { type: string; payload: string; targetNodeId: string | null }): void
  (e: 'canvasClick'): void
}>()

const { t } = useDiachronicI18n()

const viewportRef = ref<HTMLElement | null>(null)
const svgRef = ref<SVGSVGElement | null>(null)

const collapsedIds = ref<Set<string>>(new Set())
const hoveredNodeId = ref<string | null>(null)

const layoutOptions = computed<SynchronicLayoutOptions>(() => ({
  orientation: props.orientation,
  notation: props.notation,
  descriptemsMode: props.descriptemsMode,
  shortenDescriptems: props.shortenDescriptems,
  verticalDescriptems: props.verticalDescriptems,
  directEdgeStyle: props.directEdgeStyle,
  compact: props.compact,
  collapsedNodeIds: collapsedIds.value
}))

const layout = computed(() => computeSynchronicLayout(props.data, layoutOptions.value))
const relations = computed(() => computeAllRelationGeometries(layout.value, layoutOptions.value))

// --- Native SVG viewBox pan & zoom ---
const viewBox = reactive({ x: 0, y: 0, w: 800, h: 500 })
const zoomScale = ref(1)
const isPanning = ref(false)
let panStartClient = { x: 0, y: 0 }
let panStartView = { x: 0, y: 0 }

const viewBoxString = computed(
  () => `${viewBox.x.toFixed(1)} ${viewBox.y.toFixed(1)} ${Math.max(40, viewBox.w).toFixed(1)} ${Math.max(40, viewBox.h).toFixed(1)}`
)

function fitToView(): void {
  const el = viewportRef.value
  const contentW = Math.max(120, layout.value.width)
  const contentH = Math.max(80, layout.value.height)

  if (!el || el.clientWidth === 0 || el.clientHeight === 0) {
    viewBox.x = 0
    viewBox.y = 0
    viewBox.w = contentW
    viewBox.h = contentH
    zoomScale.value = 1
    return
  }

  const vpW = el.clientWidth
  const vpH = el.clientHeight
  const fitScale = Math.min(1.15, Math.min((vpW - 24) / contentW, (vpH - 24) / contentH))
  const scale = Math.max(0.08, fitScale)

  const vbW = vpW / scale
  const vbH = vpH / scale
  viewBox.w = vbW
  viewBox.h = vbH
  viewBox.x = (contentW - vbW) / 2
  viewBox.y = (contentH - vbH) / 2
  zoomScale.value = scale
}

function resetZoom(): void {
  const el = viewportRef.value
  const contentW = Math.max(120, layout.value.width)
  const contentH = Math.max(80, layout.value.height)
  const vpW = el?.clientWidth || contentW
  const vpH = el?.clientHeight || contentH
  viewBox.w = vpW
  viewBox.h = vpH
  viewBox.x = (contentW - vpW) / 2
  viewBox.y = (contentH - vpH) / 2
  zoomScale.value = 1
}

function zoomBy(factor: number, clientX?: number, clientY?: number): void {
  const el = viewportRef.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  const nextScale = Math.min(4, Math.max(0.06, zoomScale.value * factor))
  const actualFactor = nextScale / zoomScale.value
  if (Math.abs(actualFactor - 1) < 0.0001) return

  const relX = clientX !== undefined ? (clientX - rect.left) / rect.width : 0.5
  const relY = clientY !== undefined ? (clientY - rect.top) / rect.height : 0.5

  const focusX = viewBox.x + relX * viewBox.w
  const focusY = viewBox.y + relY * viewBox.h

  const nextW = viewBox.w / actualFactor
  const nextH = viewBox.h / actualFactor

  viewBox.x = focusX - relX * nextW
  viewBox.y = focusY - relY * nextH
  viewBox.w = nextW
  viewBox.h = nextH
  zoomScale.value = nextScale
}

function onWheel(e: WheelEvent): void {
  const factor = e.deltaY < 0 ? 1.14 : 1 / 1.14
  zoomBy(factor, e.clientX, e.clientY)
}

// --- Tooltip ---
const tooltip = ref<{
  x: number
  y: number
  title: string
  subtitle: string
  errors: string[]
  quotes: string[]
} | null>(null)

// --- Drag-to-reparent with ghost card & drop-outside-to-new-root ---
const dragState = reactive({
  pending: false,
  active: false,
  sourceId: '',
  sourceIsRoot: false,
  targetId: null as string | null,
  dropAsNewRoot: false,
  startClientX: 0,
  startClientY: 0,
  grabOffsetX: 0,
  grabOffsetY: 0,
  ghostX: 0,
  ghostY: 0
})
let suppressNextClick = false

const dragGhostNode = computed<LayoutCategoryNode | null>(() =>
  dragState.active && dragState.sourceId ? (layout.value.nodeById[dragState.sourceId] ?? null) : null
)

const graphContentBounds = computed(() => {
  let minX = Infinity
  let minY = Infinity
  let maxX = -Infinity
  let maxY = -Infinity
  for (const n of layout.value.nodes) {
    minX = Math.min(minX, n.x)
    minY = Math.min(minY, n.y)
    maxX = Math.max(maxX, n.x + n.width)
    maxY = Math.max(maxY, n.y + n.height)
  }
  for (const d of layout.value.descriptems) {
    minX = Math.min(minX, d.x)
    minY = Math.min(minY, d.y)
    maxX = Math.max(maxX, d.x + d.width)
    maxY = Math.max(maxY, d.y + d.height)
  }
  return { minX, minY, maxX, maxY }
})

function clientToSvgPoint(clientX: number, clientY: number): { x: number; y: number } {
  const el = viewportRef.value
  if (!el || el.clientWidth === 0 || el.clientHeight === 0) {
    return { x: 0, y: 0 }
  }
  const rect = el.getBoundingClientRect()
  const rx = (clientX - rect.left) / rect.width
  const ry = (clientY - rect.top) / rect.height
  return {
    x: viewBox.x + rx * viewBox.w,
    y: viewBox.y + ry * viewBox.h
  }
}

function findNodeAtSvgPoint(sx: number, sy: number, excludeId: string): string | null {
  for (const n of layout.value.nodes) {
    if (n.id === excludeId) continue
    if (sx >= n.x && sx <= n.x + n.width && sy >= n.y && sy <= n.y + n.height) {
      return n.id
    }
  }
  return null
}

function isOutsideGraphBounds(sx: number, sy: number): boolean {
  const b = graphContentBounds.value
  if (!Number.isFinite(b.minX)) return false
  return sx < b.minX || sx > b.maxX || sy < b.minY || sy > b.maxY
}

function onWindowDragMove(e: PointerEvent): void {
  if (!dragState.pending && !dragState.active) return
  const dist = Math.hypot(e.clientX - dragState.startClientX, e.clientY - dragState.startClientY)
  if (!dragState.active && dist >= 5) {
    dragState.active = true
    tooltip.value = null
  }
  if (dragState.active) {
    const pt = clientToSvgPoint(e.clientX, e.clientY)
    dragState.ghostX = pt.x - dragState.grabOffsetX
    dragState.ghostY = pt.y - dragState.grabOffsetY
    const hitId = findNodeAtSvgPoint(pt.x, pt.y, dragState.sourceId)
    dragState.targetId = hitId
    dragState.dropAsNewRoot = !hitId && !dragState.sourceIsRoot && isOutsideGraphBounds(pt.x, pt.y)
  }
}

function onWindowDragUp(): void {
  window.removeEventListener('pointermove', onWindowDragMove)
  window.removeEventListener('pointerup', onWindowDragUp)
  if (dragState.active) {
    const sourceId = dragState.sourceId
    const targetId = dragState.targetId
    const asNewRoot = dragState.dropAsNewRoot
    suppressNextClick = true
    if (targetId && targetId !== sourceId) {
      emit('reparentNode', sourceId, targetId)
    } else if (asNewRoot) {
      emit('reparentNode', sourceId, null)
    }
  }
  dragState.pending = false
  dragState.active = false
  dragState.sourceId = ''
  dragState.sourceIsRoot = false
  dragState.targetId = null
  dragState.dropAsNewRoot = false
}

function detachDragWindowListeners(): void {
  window.removeEventListener('pointermove', onWindowDragMove)
  window.removeEventListener('pointerup', onWindowDragUp)
}

function onNodePointerDown(ln: LayoutCategoryNode, e: PointerEvent): void {
  if (!props.editable || e.button !== 0) return
  const target = e.target as HTMLElement | null
  if (
    target?.closest('.sg-collapse-btn') ||
    target?.closest('.sg-menu-btn') ||
    target?.closest('.sg-action-btn') ||
    target?.closest('.sg-note-indicator')
  ) {
    return
  }
  e.stopPropagation()
  const pt = clientToSvgPoint(e.clientX, e.clientY)
  dragState.pending = true
  dragState.active = false
  dragState.sourceId = ln.id
  dragState.sourceIsRoot = Boolean(ln.node.isRoot)
  dragState.targetId = null
  dragState.dropAsNewRoot = false
  dragState.startClientX = e.clientX
  dragState.startClientY = e.clientY
  dragState.grabOffsetX = pt.x - ln.x
  dragState.grabOffsetY = pt.y - ln.y
  dragState.ghostX = ln.x
  dragState.ghostY = ln.y
  window.addEventListener('pointermove', onWindowDragMove)
  window.addEventListener('pointerup', onWindowDragUp)
}

function onPointerDown(e: PointerEvent): void {
  if (e.button !== 0) return
  const target = e.target as HTMLElement | null
  if (
    target?.closest('.sg-floating-controls') ||
    target?.closest('.sg-collapse-btn') ||
    target?.closest('.sg-menu-btn')
  ) {
    return
  }
  isPanning.value = true
  panStartClient = { x: e.clientX, y: e.clientY }
  panStartView = { x: viewBox.x, y: viewBox.y }
}

function onPointerMove(e: PointerEvent): void {
  if (dragState.pending || dragState.active) return
  if (!isPanning.value) return
  const el = viewportRef.value
  if (!el || el.clientWidth === 0 || el.clientHeight === 0) return
  const dx = ((e.clientX - panStartClient.x) / el.clientWidth) * viewBox.w
  const dy = ((e.clientY - panStartClient.y) / el.clientHeight) * viewBox.h
  viewBox.x = panStartView.x - dx
  viewBox.y = panStartView.y - dy
}

function onPointerUp(): void {
  isPanning.value = false
}

// --- Collapse / Expand (anchored so the clicked node never jumps on screen) ---
function toggleCollapse(nodeId: string): void {
  const before = layout.value.nodeById[nodeId]
  const beforeX = before?.x ?? 0
  const beforeY = before?.y ?? 0

  const next = new Set(collapsedIds.value)
  if (next.has(nodeId)) {
    next.delete(nodeId)
  } else {
    next.add(nodeId)
  }
  collapsedIds.value = next

  if (before) {
    const after = layout.value.nodeById[nodeId]
    if (after) {
      viewBox.x += after.x - beforeX
      viewBox.y += after.y - beforeY
    }
  }
}

const hasCollapsibleNodes = computed(() => props.data.edges.length > 0)

function expandAll(): void {
  collapsedIds.value = new Set()
  void nextTick(() => fitToView())
}

function collapseAll(): void {
  const parentIds = new Set<string>()
  for (const edge of props.data.edges) {
    parentIds.add(edge.parentId)
  }
  collapsedIds.value = parentIds
  void nextTick(() => fitToView())
}

function positionTooltip(e: MouseEvent): { x: number; y: number } {
  const pad = 14
  const maxX = window.innerWidth - 310
  const maxY = window.innerHeight - 180
  return {
    x: Math.min(maxX, e.clientX + pad),
    y: Math.min(maxY, e.clientY + pad)
  }
}

function onNodeHover(ln: LayoutCategoryNode, e: MouseEvent): void {
  hoveredNodeId.value = ln.id
  const pos = positionTooltip(e)
  const parts: string[] = []
  if (ln.node.abstractionType) parts.push(ln.node.abstractionType)
  if (ln.node.criterion) parts.push(`criterion: ${ln.node.criterion}`)
  if (ln.node.instanceCount) parts.push(`${ln.node.instanceCount} instance(s)`)
  tooltip.value = {
    x: pos.x,
    y: pos.y,
    title: ln.node.fullName || ln.node.name,
    subtitle: parts.join(' · '),
    errors: ln.node.errors ?? [],
    quotes: ln.node.descriptems.map((d) => d.text)
  }
}

function onDescriptemHover(desc: LayoutDescriptemBox, e: MouseEvent): void {
  const pos = positionTooltip(e)
  tooltip.value = {
    x: pos.x,
    y: pos.y,
    title: t('synchronicSvg.descriptemTooltipTitle'),
    subtitle: desc.interviewLabel
      ? t('synchronicSvg.descriptemInterview', { interview: desc.interviewLabel })
      : '',
    errors: [],
    quotes: [desc.fullText]
  }
}

function formatRelationTypeLabel(rel: RenderedRelation): string {
  if (rel.kind === 'cycle') {
    return t('synchronicSvg.relationTypeCycle')
  }
  if (rel.abstractionType === 'aggregation') {
    return t('synchronicSvg.legendAggregation')
  }
  if (rel.abstractionType === 'specialization') {
    return t('synchronicSvg.legendSpecialization')
  }
  return t('synchronicSvg.absGeneric')
}

function onRelationHover(
  rel: RenderedRelation,
  childId: string | undefined,
  e: MouseEvent
): void {
  if (rel.kind === 'descriptem') return
  const pos = positionTooltip(e)
  const parentNode = layout.value.nodeById[rel.parentId]?.node
  const parentName = parentNode ? (parentNode.fullName || parentNode.name) : rel.parentId
  const typeLabel = formatRelationTypeLabel(rel)

  let subtitle = ''
  if (childId) {
    const childNode = layout.value.nodeById[childId]?.node
    const childName = childNode ? (childNode.fullName || childNode.name) : childId
    subtitle = `${childName} → ${parentName}`
  } else if (rel.childIds && rel.childIds.length > 0) {
    const childNames = rel.childIds.map((cid) => {
      const cn = layout.value.nodeById[cid]?.node
      return cn ? (cn.fullName || cn.name) : cid
    })
    const preview = childNames.length > 4
      ? `${childNames.slice(0, 4).join(', ')} (+${childNames.length - 4})`
      : childNames.join(', ')
    subtitle = `${preview} → ${parentName}`
  } else {
    subtitle = parentName
  }

  tooltip.value = {
    x: pos.x,
    y: pos.y,
    title: typeLabel,
    subtitle,
    errors: rel.isError ? [t('synchronicSvg.relationConflictWarning')] : [],
    quotes: []
  }
}

function onHoverEnd(): void {
  hoveredNodeId.value = null
  tooltip.value = null
}

function onNodeClick(ln: LayoutCategoryNode, e: MouseEvent): void {
  if (suppressNextClick) {
    suppressNextClick = false
    return
  }
  tooltip.value = null
  emit('nodeClick', ln, e)
}

function onNodeDblClick(ln: LayoutCategoryNode, e: MouseEvent): void {
  tooltip.value = null
  emit('nodeDblClick', ln, e)
}

function onNodeMenuClick(ln: LayoutCategoryNode, e: MouseEvent): void {
  tooltip.value = null
  emit('nodeMenuClick', ln, e)
}

function onNodeColorClick(ln: LayoutCategoryNode, e: MouseEvent): void {
  tooltip.value = null
  emit('nodeColorClick', ln, e)
}

function onNodeNoteClick(ln: LayoutCategoryNode): void {
  tooltip.value = null
  emit('nodeNoteClick', ln)
}

function onNodeContextMenu(ln: LayoutCategoryNode, e: MouseEvent): void {
  tooltip.value = null
  emit('nodeContextMenu', ln, e)
}

// --- HTML5 External Drag & Drop (from Generic sidebar, transcript selections, annotations, descriptems) ---
const ACCEPTED_UPMT_DRAG_TYPES = [
  'upmt/genericsynchroniccategory',
  'upmt/specificsynchroniccategory',
  'upmt/descriptem',
  'upmt/annotation',
  'upmt/selection',
  'upmt/color'
]

const externalDropState = reactive({
  targetNodeId: null as string | null,
  onCanvas: false
})

const activeDropTargetId = computed<string | null>(() => {
  if (dragState.active) return dragState.targetId
  return externalDropState.targetNodeId
})

function hasAcceptedExternalDrag(e: DragEvent): boolean {
  if (!props.editable || !e.dataTransfer) return false
  const types = Array.from(e.dataTransfer.types)
  return types.some((t) => ACCEPTED_UPMT_DRAG_TYPES.includes(t))
}

function onExternalDragOver(e: DragEvent): void {
  if (!hasAcceptedExternalDrag(e)) return
  if (e.dataTransfer) {
    e.dataTransfer.dropEffect = 'copy'
  }
  const pt = clientToSvgPoint(e.clientX, e.clientY)
  const hitId = layout.value.nodes.length > 0 ? findNodeAtSvgPoint(pt.x, pt.y, '') : null
  externalDropState.targetNodeId = hitId
  externalDropState.onCanvas = !hitId
}

function onExternalDragLeave(e: DragEvent): void {
  const el = viewportRef.value
  const related = e.relatedTarget as Node | null
  if (el && related && el.contains(related)) return
  externalDropState.targetNodeId = null
  externalDropState.onCanvas = false
}

function onExternalDrop(e: DragEvent): void {
  const targetNodeId = externalDropState.targetNodeId
  externalDropState.targetNodeId = null
  externalDropState.onCanvas = false
  if (!props.editable || !e.dataTransfer) return

  const dt = e.dataTransfer
  for (const dragType of Array.from(dt.types)) {
    if (ACCEPTED_UPMT_DRAG_TYPES.includes(dragType)) {
      const payload = dt.getData(dragType)
      const itemType = dragType.replace('upmt/', '')
      emit('externalDrop', { type: itemType, payload, targetNodeId })
      break
    }
  }
}

/**
 * Ensure a specific node is visible in the viewport (panning smoothly to center
 * it if it is currently clipped or off-screen).
 */
function focusNode(nodeId: string): void {
  const ln = layout.value.nodeById[nodeId]
  if (!ln) return
  const pad = 28
  const fullyInside =
    ln.x >= viewBox.x + pad &&
    ln.x + ln.width <= viewBox.x + viewBox.w - pad &&
    ln.y >= viewBox.y + pad &&
    ln.y + ln.height <= viewBox.y + viewBox.h - pad
  if (fullyInside) return
  viewBox.x = ln.x + ln.width / 2 - viewBox.w / 2
  viewBox.y = ln.y + ln.height / 2 - viewBox.h / 2
}

function onDescriptemClick(desc: LayoutDescriptemBox, e: MouseEvent): void {
  emit('descriptemClick', desc, e)
}

function onRelationClick(rel: RenderedRelation, e: MouseEvent): void {
  tooltip.value = null
  emit('relationClick', rel, e)
}

/**
 * Serialize a clean, standalone SVG string with embedded CSS styles and full
 * bounding-box viewBox, ready for download or publication.
 */
function exportSvgMarkup(): string {
  const el = svgRef.value
  if (!el) return ''
  const clone = el.cloneNode(true) as SVGSVGElement
  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg')
  clone.setAttribute('width', String(layout.value.width))
  clone.setAttribute('height', String(layout.value.height))
  clone.setAttribute('viewBox', `0 0 ${layout.value.width} ${layout.value.height}`)

  const styleEl = document.createElementNS('http://www.w3.org/2000/svg', 'style')
  styleEl.textContent = `
    .sg-edge-path { stroke: #334155; stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; fill: none; }
    .sg-edge-path.is-dashed { stroke-dasharray: 4 3; }
    .sg-relation.is-descriptem .sg-edge-path { stroke: #64748b; stroke-width: 1.25; }
    .sg-relation.is-cross .sg-edge-path { stroke: #d97706; stroke-width: 1.3; opacity: 0.75; }
    .sg-relation.is-cycle .sg-edge-path, .sg-relation.is-error .sg-edge-path { stroke: #dc2626; stroke-width: 1.75; }
    .sg-marker-hollow-diamond, .sg-marker-hollow-triangle { fill: #ffffff; stroke: #334155; stroke-width: 1.5; stroke-linejoin: round; }
    .sg-marker-solid-triangle { fill: #334155; stroke: none; }
    .sg-marker-open-arrow { fill: none; stroke: #64748b; stroke-width: 1.4; stroke-linecap: round; stroke-linejoin: round; }
    .sg-relation.is-descriptem .sg-marker-solid-triangle { fill: #64748b; }
    .sg-node-rect { fill: #ffffff; stroke: #475569; stroke-width: 1.4; }
    .sg-category-node.is-error .sg-node-rect { stroke: #dc2626; stroke-width: 2; }
    .sg-node-text { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 12.5px; font-weight: 500; fill: #0f172a; }
    .sg-category-node.is-root .sg-node-text { font-weight: 600; }
    .sg-desc-rect { fill: #f8fafc; stroke: #94a3b8; stroke-width: 1; stroke-dasharray: 3 2; }
    .sg-desc-text { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 11px; font-style: italic; fill: #1e293b; }
    .sg-desc-quote-path { fill: #64748b; }
    .sg-label-pill { fill: #f8fafc; stroke: #cbd5e1; stroke-width: 1; }
    .sg-label-text { font-family: sans-serif; font-size: 10px; fill: #475569; }
    .sg-desc-badge-bg { fill: #e2e8f0; stroke: #94a3b8; stroke-width: 0.8; }
    .sg-badge-text { font-family: sans-serif; font-size: 9px; font-weight: 600; fill: #334155; }
    .sg-inst-badge-bg { fill: #dbeafe; stroke: #60a5fa; stroke-width: 0.8; }
    .sg-inst-badge-text { font-family: sans-serif; font-size: 9px; font-weight: 700; fill: #1e40af; }
    .sg-s-box-specific { fill: #ffffff; stroke: #334155; stroke-width: 1.2; }
    .sg-s-box-generic { fill: #334155; stroke: #334155; stroke-width: 1; }
    .sg-s-letter-specific { font-family: sans-serif; font-size: 8.5px; font-weight: 700; fill: #334155; }
    .sg-s-letter-generic { font-family: sans-serif; font-size: 8.5px; font-weight: 700; fill: #ffffff; }
    .sg-comment-icon-path { fill: #475569; }
    .sg-collapse-btn, .sg-menu-btn, .sg-brush-btn, .sg-note-indicator.is-empty-note, .sg-drag-ghost { display: none; }
  `
  clone.insertBefore(styleEl, clone.firstChild)
  return new XMLSerializer().serializeToString(clone)
}

defineExpose({
  fitToView,
  resetZoom,
  expandAll,
  collapseAll,
  focusNode,
  exportSvgMarkup
})

// Auto-fit when graph data or orientation changes
watch(
  () => [props.data, props.orientation, props.descriptemsMode, props.verticalDescriptems, props.compact],
  () => {
    void nextTick(() => fitToView())
  }
)

watch(
  () => props.data,
  () => {
    collapsedIds.value = new Set()
    hoveredNodeId.value = null
    tooltip.value = null
  }
)

onBeforeUnmount(() => {
  detachDragWindowListeners()
  hoveredNodeId.value = null
  tooltip.value = null
})

onMounted(() => {
  void nextTick(() => fitToView())
})
</script>

<style scoped>
.synchronic-svg-viewport {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 360px;
  background: radial-gradient(circle at 1px 1px, #e2e8f0 1px, transparent 0) 0 0 / 20px 20px, #ffffff;
  overflow: hidden;
  cursor: grab;
  user-select: none;
}

.synchronic-svg-viewport.is-panning {
  cursor: grabbing;
}

.synchronic-svg-viewport.is-external-drop-canvas {
  outline: 2px dashed #2563eb;
  outline-offset: -4px;
  background-color: #eff6ff;
}

.sg-canvas {
  width: 100%;
  height: 100%;
  display: block;
}

.sg-drag-ghost {
  pointer-events: none;
  filter: drop-shadow(0 6px 14px rgba(15, 23, 42, 0.22));
}

.sg-ghost-rect {
  fill: rgba(255, 255, 255, 0.94);
  stroke: #2563eb;
  stroke-width: 1.8;
}

.sg-ghost-rect.is-new-root {
  fill: rgba(236, 253, 245, 0.96);
  stroke: #059669;
  stroke-width: 2;
}

.sg-ghost-s-box {
  fill: #ffffff;
  stroke: #2563eb;
  stroke-width: 1.2;
}

.sg-ghost-s-letter {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  font-size: 8.5px;
  font-weight: 700;
  fill: #2563eb;
}

.sg-ghost-text {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  font-size: 12px;
  font-weight: 600;
  fill: #0f172a;
}

.sg-new-root-pill {
  fill: #059669;
}

.sg-new-root-text {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  font-size: 10px;
  font-weight: 700;
  fill: #ffffff;
}

.sg-empty-state {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.sg-floating-controls {
  position: absolute;
  top: 10px;
  left: 10px;
  z-index: 20;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: 6px 4px;
  background: rgba(255, 255, 255, 0.94);
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.08);
}

.sg-legend {
  position: absolute;
  left: 12px;
  bottom: 12px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  padding: 5px 10px;
  background: rgba(255, 255, 255, 0.94);
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font-size: 11px;
  color: #334155;
  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.06);
}

.sg-legend-item {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.sg-floating-tooltip {
  position: fixed;
  z-index: 9999;
  max-width: 300px;
  padding: 8px 10px;
  background: rgba(15, 23, 42, 0.96);
  color: #f8fafc;
  border-radius: 6px;
  font-size: 11.5px;
  line-height: 1.4;
  pointer-events: none;
  box-shadow: 0 6px 20px rgba(15, 23, 42, 0.28);
}

.sg-tt-title {
  font-weight: 700;
  font-size: 12px;
}

.sg-tt-sub {
  color: #94a3b8;
  font-size: 10.5px;
  margin-top: 2px;
}

.sg-tt-errors {
  margin-top: 5px;
  color: #fca5a5;
  font-size: 11px;
}

.sg-tt-quotes {
  margin-top: 6px;
  padding-top: 5px;
  border-top: 1px solid rgba(148, 163, 184, 0.25);
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.sg-tt-quote {
  font-style: italic;
  color: #e2e8f0;
}

.sg-tt-more {
  color: #94a3b8;
  font-size: 10.5px;
}
</style>
