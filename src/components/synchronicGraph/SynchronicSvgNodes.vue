<template>
  <!--
    Pure SVG layer rendering synchronic category boxes (S-in-square icon,
    multi-line text, color, root styling, error highlight, existing comment icon,
    descriptem/instance badges, 3-dots menu trigger in edit mode, collapse toggle)
    and attached verbatim descriptem boxes (horizontal or -90deg rotated).
  -->
  <g class="sg-nodes-layer">
    <!-- Descriptem boxes -->
    <g
      v-for="desc in descriptems"
      :key="desc.id"
      class="sg-descriptem-box"
      :class="{ 'is-desc-highlighted': Boolean(highlightedDescriptemId && desc.descriptemId === highlightedDescriptemId) }"
      @click.stop="emit('descriptemClick', desc, $event)"
      @mouseenter="emit('descriptemHover', desc, $event)"
      @mouseleave="emit('hoverEnd')"
    >
      <rect
        :x="desc.x"
        :y="desc.y"
        :width="desc.width"
        :height="desc.height"
        rx="4"
        class="sg-desc-rect"
      />
      <!-- Horizontal descriptem: large quote icon (mdi-format-quote-close-outline) + italic text -->
      <template v-if="!desc.rotated">
        <g
          class="sg-desc-quote-icon"
          :transform="`translate(${desc.x + 5}, ${desc.y + desc.height / 2 - 7}) scale(0.58)`"
        >
          <path
            d="M14,17H17L19,13V7H13V13H16L14,17M15,9H17V12.76L15.76,15H15.24L16.5,12.5V11H15V9M6,17H9L11,13V7H5V13H8L6,17M7,9H9V12.76L7.76,15H7.24L8.5,12.5V11H7V9Z"
            class="sg-desc-quote-path"
          />
        </g>
        <text
          :x="desc.x + 22"
          :y="descTextStartY(desc)"
          text-anchor="start"
          class="sg-desc-text"
        >
          <tspan
            v-for="(line, li) in desc.lines"
            :key="li"
            :x="desc.x + 22"
            :dy="li === 0 ? 0 : descLineHeight"
          >
            {{ line }}
          </tspan>
        </text>
      </template>
      <!-- Rotated (-90deg) vertical descriptem: large quote icon + italic text -->
      <g
        v-else
        :transform="`translate(${desc.x + desc.width / 2}, ${desc.y + desc.height / 2}) rotate(-90)`"
      >
        <g
          class="sg-desc-quote-icon"
          :transform="`translate(${-desc.height / 2 + 5}, -7) scale(0.58)`"
        >
          <path
            d="M14,17H17L19,13V7H13V13H16L14,17M15,9H17V12.76L15.76,15H15.24L16.5,12.5V11H15V9M6,17H9L11,13V7H5V13H8L6,17M7,9H9V12.76L7.76,15H7.24L8.5,12.5V11H7V9Z"
            class="sg-desc-quote-path"
          />
        </g>
        <text
          :x="-desc.height / 2 + 22"
          :y="rotatedDescTextStartY(desc)"
          text-anchor="start"
          class="sg-desc-text"
        >
          <tspan
            v-for="(line, li) in desc.lines"
            :key="li"
            :x="-desc.height / 2 + 22"
            :dy="li === 0 ? 0 : descLineHeight"
          >
            {{ line }}
          </tspan>
        </text>
      </g>
    </g>

    <!-- Category nodes -->
    <g
      v-for="ln in nodes"
      :key="ln.id"
      class="sg-category-node"
      :class="{
        'is-root': ln.node.isRoot,
        'is-leaf': ln.isLeaf,
        'is-error': Boolean(ln.node.errors?.length),
        'is-selected': selectedNodeId === ln.id,
        'is-focused': focusedNodeId === ln.id,
        'is-highlighted': highlightedNodeId === ln.id,
        'is-editable': editable,
        'is-drag-source': dragSourceId === ln.id,
        'is-drop-target': dropTargetId === ln.id
      }"
      @pointerdown="emit('nodePointerDown', ln, $event)"
      @click.stop="emit('nodeClick', ln, $event)"
      @dblclick.stop="emit('nodeDblClick', ln, $event)"
      @contextmenu.prevent.stop="emit('nodeContextMenu', ln, $event)"
      @mouseenter="emit('nodeHover', ln, $event)"
      @mouseleave="emit('hoverEnd')"
    >
      <rect
        :x="ln.x"
        :y="ln.y"
        :width="ln.width"
        :height="ln.height"
        rx="6"
        class="sg-node-rect"
        :style="nodeRectStyle(ln)"
      />

      <!-- S-in-a-square icon (outline for Specific, filled for Generic) -->
      <g
        class="sg-s-icon"
        :transform="`translate(${ln.x + 7}, ${ln.y + ln.height / 2 - 6})`"
      >
        <rect
          x="0"
          y="0"
          width="12"
          height="12"
          rx="2"
          :class="ln.node.isGeneric ? 'sg-s-box-generic' : 'sg-s-box-specific'"
        />
        <text
          x="6"
          y="9.2"
          text-anchor="middle"
          :class="ln.node.isGeneric ? 'sg-s-letter-generic' : 'sg-s-letter-specific'"
        >
          S
        </text>
      </g>

      <!-- Category label (centered in the space between S-icon and right edge/menu) -->
      <text
        :x="nodeTextCenterX(ln)"
        :y="nodeTextStartY(ln)"
        text-anchor="middle"
        class="sg-node-text"
        :class="{ 'is-compact': compact }"
      >
        <tspan
          v-for="(line, li) in ln.lines"
          :key="li"
          :x="nodeTextCenterX(ln)"
          :dy="li === 0 ? 0 : nodeLineHeight"
        >
          {{ line }}
        </tspan>
      </text>

      <!-- Right-side action chrome (coherent with Moment cards): Brush -> Comment -> 3-dots -->
      <!-- 1. Brush icon (color picker) in editable mode -->
      <g
        v-if="editable"
        class="sg-action-btn sg-brush-btn"
        :transform="`translate(${ln.x + ln.width - 40}, ${ln.y + ln.height / 2})`"
        @pointerdown.stop
        @click.stop="emit('nodeColorClick', ln, $event)"
      >
        <rect x="-8" y="-10" width="16" height="20" rx="4" class="sg-menu-hit" />
        <g transform="translate(-6, -6) scale(0.5)">
          <path
            d="M20.71,4.63L19.37,3.29C19,2.9 18.35,2.9 17.96,3.29L9,12.25L11.75,15L20.71,6.04C21.1,5.65 21.1,5 20.71,4.63M7,14A3,3 0 0,0 4,17C4,18.31 2.84,19 2,19C2.92,20.22 4.5,21 6,21A4,4 0 0,0 10,17A3,3 0 0,0 7,14Z"
            class="sg-action-icon-path"
          />
        </g>
      </g>

      <!-- 2. Comment icon (mdi-chat when filled, mdi-chat-outline faint when empty) right to the left of 3-dots -->
      <g
        v-if="editable || ln.node.note"
        class="sg-action-btn sg-note-indicator"
        :class="{ 'is-empty-note': !ln.node.note }"
        :transform="`translate(${ln.x + ln.width - (editable ? 24 : 14)}, ${ln.y + ln.height / 2})`"
        @pointerdown.stop
        @click.stop="editable ? emit('nodeNoteClick', ln) : undefined"
      >
        <rect x="-8" y="-10" width="16" height="20" rx="4" class="sg-menu-hit" />
        <g transform="translate(-6, -6) scale(0.5)">
          <path
            v-if="ln.node.note"
            d="M12,3C17.5,3 22,6.58 22,11C22,15.42 17.5,19 12,19C10.76,19 9.57,18.82 8.47,18.5C5.55,21 2,21 2,21C4.33,18.67 4.7,17.1 4.75,16.5C3.05,15.07 2,13.13 2,11C2,6.58 6.5,3 12,3Z"
            class="sg-comment-icon-path"
          />
          <path
            v-else
            d="M12,3C6.5,3 2,6.58 2,11C2.05,13.15 3.06,15.17 4.75,16.5C4.75,17.1 4.33,18.67 2,21C4.37,20.89 6.64,20 8.47,18.5C9.61,18.83 10.81,19 12,19C17.5,19 22,15.42 22,11C22,6.58 17.5,3 12,3M12,17C7.58,17 4,14.31 4,11C4,7.69 7.58,5 12,5C16.42,5 20,7.69 20,11C20,14.31 16.42,17 12,17Z"
            class="sg-comment-icon-path"
          />
        </g>
      </g>

      <!-- 3. 3-vertical-dots menu button (ElementMenu style) in editable mode -->
      <g
        v-if="editable"
        class="sg-menu-btn"
        :transform="`translate(${ln.x + ln.width - 9}, ${ln.y + ln.height / 2})`"
        @pointerdown.stop
        @click.stop="emit('nodeMenuClick', ln, $event)"
      >
        <rect x="-7" y="-10" width="14" height="20" rx="4" class="sg-menu-hit" />
        <circle cx="0" cy="-4.2" r="1.35" class="sg-menu-dot" />
        <circle cx="0" cy="0" r="1.35" class="sg-menu-dot" />
        <circle cx="0" cy="4.2" r="1.35" class="sg-menu-dot" />
      </g>

      <!-- Descriptem count badge (bottom-right) when descriptems exist -->
      <g
        v-if="ln.node.descriptems.length > 0"
        class="sg-badge-group"
        :transform="`translate(${ln.x + ln.width - 14}, ${ln.y + ln.height})`"
      >
        <rect x="-11" y="-7" width="22" height="14" rx="7" class="sg-desc-badge-bg" />
        <text x="0" y="3.5" text-anchor="middle" class="sg-badge-text">
          “{{ ln.node.descriptems.length }}”
        </text>
      </g>

      <!-- Instance count badge (top-right) for generic graphs -->
      <g
        v-if="ln.node.isGeneric && (ln.node.instanceCount ?? 0) > 1"
        class="sg-badge-group"
        :transform="`translate(${ln.x + ln.width - 12}, ${ln.y + 1})`"
      >
        <rect x="-12" y="-7" width="24" height="14" rx="7" class="sg-inst-badge-bg" />
        <text x="0" y="3.5" text-anchor="middle" class="sg-inst-badge-text">
          {{ ln.node.instanceCount }}×
        </text>
      </g>

      <!-- Collapse / expand toggle button on non-leaf nodes (top-left corner) -->
      <g
        v-if="!ln.isLeaf"
        class="sg-collapse-btn"
        :transform="collapseBtnTransform(ln)"
        @pointerdown.stop
        @click.stop="emit('toggleCollapse', ln.id)"
      >
        <rect
          :x="ln.isCollapsed ? -14 : -8"
          y="-8"
          :width="ln.isCollapsed ? 28 : 16"
          height="16"
          rx="8"
          class="sg-collapse-bg"
          :class="{ 'is-collapsed': ln.isCollapsed }"
        />
        <text x="0" y="3.5" text-anchor="middle" class="sg-collapse-text">
          {{ ln.isCollapsed ? `+${ln.hiddenDescendantCount}` : '−' }}
        </text>
      </g>
    </g>
  </g>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type {
  LayoutCategoryNode,
  LayoutDescriptemBox,
  SynchronicOrientation
} from 'src/utils/synchronicGraph/types'

defineOptions({
  name: 'SynchronicSvgNodes'
})

const props = defineProps<{
  nodes: LayoutCategoryNode[]
  descriptems: LayoutDescriptemBox[]
  orientation: SynchronicOrientation
  compact: boolean
  editable?: boolean
  selectedNodeId?: string | null
  focusedNodeId?: string | null
  highlightedNodeId?: string | null
  highlightedDescriptemId?: string | null
  dragSourceId?: string | null
  dropTargetId?: string | null
}>()

const emit = defineEmits<{
  (e: 'nodePointerDown', node: LayoutCategoryNode, event: PointerEvent): void
  (e: 'nodeClick', node: LayoutCategoryNode, event: MouseEvent): void
  (e: 'nodeDblClick', node: LayoutCategoryNode, event: MouseEvent): void
  (e: 'nodeMenuClick', node: LayoutCategoryNode, event: MouseEvent): void
  (e: 'nodeColorClick', node: LayoutCategoryNode, event: MouseEvent): void
  (e: 'nodeNoteClick', node: LayoutCategoryNode): void
  (e: 'nodeContextMenu', node: LayoutCategoryNode, event: MouseEvent): void
  (e: 'toggleCollapse', nodeId: string): void
  (e: 'nodeHover', node: LayoutCategoryNode, event: MouseEvent): void
  (e: 'descriptemClick', desc: LayoutDescriptemBox, event: MouseEvent): void
  (e: 'descriptemHover', desc: LayoutDescriptemBox, event: MouseEvent): void
  (e: 'hoverEnd'): void
}>()

const nodeLineHeight = computed(() => (props.compact ? 15 : 17))
const descLineHeight = computed(() => (props.compact ? 13.5 : 15))

function nodeTextCenterX(ln: LayoutCategoryNode): number {
  const leftReserve = 22
  const rightReserve = props.editable ? 48 : (ln.node.note ? 22 : 8)
  return ln.x + leftReserve + (ln.width - leftReserve - rightReserve) / 2
}

function nodeTextStartY(ln: LayoutCategoryNode): number {
  const totalTextH = (ln.lines.length - 1) * nodeLineHeight.value
  return ln.y + ln.height / 2 - totalTextH / 2 + 4
}

function descTextStartY(desc: LayoutDescriptemBox): number {
  const totalTextH = (desc.lines.length - 1) * descLineHeight.value
  return desc.y + desc.height / 2 - totalTextH / 2 + 3.5
}

function rotatedDescTextStartY(desc: LayoutDescriptemBox): number {
  const totalTextH = (desc.lines.length - 1) * descLineHeight.value
  return -totalTextH / 2 + 3.5
}

function nodeRectStyle(ln: LayoutCategoryNode): Record<string, string> | undefined {
  if (props.dragSourceId === ln.id) {
    return undefined
  }
  if (ln.node.color) {
    return { fill: ln.node.color }
  }
  return undefined
}

function collapseBtnTransform(ln: LayoutCategoryNode): string {
  return `translate(${ln.x + 14}, ${ln.y})`
}
</script>

<style scoped>
.sg-category-node {
  cursor: pointer;
}

.sg-category-node.is-editable {
  cursor: grab;
}

.sg-node-rect {
  fill: #ffffff;
  stroke: #475569;
  stroke-width: 1.4;
  transition: stroke 0.12s ease, stroke-width 0.12s ease, fill 0.12s ease;
}

.sg-category-node.is-selected .sg-node-rect,
.sg-category-node.is-highlighted .sg-node-rect {
  stroke: #1d4ed8;
  stroke-width: 2.2;
}

.sg-category-node:hover .sg-node-rect {
  stroke: #2563eb;
}

/* Error nodes MUST always stay red, even when hovered or selected */
.sg-category-node.is-error .sg-node-rect,
.sg-category-node.is-error:hover .sg-node-rect,
.sg-category-node.is-error.is-selected .sg-node-rect,
.sg-category-node.is-error.is-highlighted .sg-node-rect {
  stroke: #dc2626;
  stroke-width: 2.2;
}

/* Source node turns clearly grey while being dragged */
.sg-category-node.is-drag-source .sg-node-rect {
  fill: #e2e8f0 !important;
  stroke: #94a3b8 !important;
  stroke-dasharray: 4 3;
}

.sg-category-node.is-drag-source .sg-node-text {
  fill: #64748b;
}

.sg-category-node.is-drop-target .sg-node-rect {
  stroke: #2563eb;
  stroke-width: 2.6;
  stroke-dasharray: 5 3;
  fill: #dbeafe;
}

/* S-in-square icon */
.sg-s-icon {
  pointer-events: none;
}

.sg-s-box-specific {
  fill: #ffffff;
  stroke: #334155;
  stroke-width: 1.2;
}

.sg-s-box-generic {
  fill: #334155;
  stroke: #334155;
  stroke-width: 1;
}

.sg-s-letter-specific {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  font-size: 8.5px;
  font-weight: 700;
  fill: #334155;
  user-select: none;
}

.sg-s-letter-generic {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  font-size: 8.5px;
  font-weight: 700;
  fill: #ffffff;
  user-select: none;
}

.sg-node-text {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  font-size: 12px;
  font-weight: 500;
  fill: #0f172a;
  user-select: none;
  pointer-events: none;
}

.sg-node-text.is-compact {
  font-size: 11px;
}

.sg-category-node.is-root .sg-node-text {
  font-weight: 600;
}

/* Action icons (brush + comment) */
.sg-action-btn {
  cursor: pointer;
  transition: opacity 0.12s ease;
}

.sg-brush-btn {
  opacity: 0;
}

.sg-category-node:hover .sg-brush-btn,
.sg-category-node.is-selected .sg-brush-btn,
.sg-brush-btn:hover {
  opacity: 0.9;
}

.sg-note-indicator.is-empty-note {
  opacity: 0.28;
}

.sg-category-node:hover .sg-note-indicator.is-empty-note,
.sg-note-indicator:hover {
  opacity: 1;
}

.sg-action-icon-path,
.sg-comment-icon-path {
  fill: #475569;
}

.sg-action-btn:hover .sg-action-icon-path,
.sg-note-indicator:hover .sg-comment-icon-path {
  fill: #1d4ed8;
}

.sg-action-btn:hover .sg-menu-hit {
  fill: rgba(37, 99, 235, 0.12);
}

/* 3-dots menu button */
.sg-menu-btn {
  cursor: pointer;
  opacity: 0.45;
  transition: opacity 0.12s ease;
}

.sg-category-node:hover .sg-menu-btn,
.sg-category-node.is-selected .sg-menu-btn,
.sg-menu-btn:hover {
  opacity: 1;
}

.sg-menu-hit {
  fill: transparent;
}

.sg-menu-btn:hover .sg-menu-hit {
  fill: rgba(37, 99, 235, 0.12);
}

.sg-menu-dot {
  fill: #334155;
}

.sg-menu-btn:hover .sg-menu-dot {
  fill: #1d4ed8;
}

/* Strong yellow highlight when focused from the interview transcript */
.sg-category-node.is-focused .sg-node-rect {
  fill: #fef08a !important;
  stroke: #eab308 !important;
  stroke-width: 3 !important;
  filter: drop-shadow(0 0 6px rgba(250, 204, 21, 0.7));
}

/* Descriptem boxes */
.sg-descriptem-box {
  cursor: pointer;
}

.sg-desc-rect {
  fill: #f8fafc;
  stroke: #94a3b8;
  stroke-width: 1;
  stroke-dasharray: 3 2;
}

.sg-descriptem-box.is-desc-highlighted .sg-desc-rect {
  fill: #fef08a;
  stroke: #eab308;
  stroke-width: 2;
  stroke-dasharray: none;
}

.sg-descriptem-box:hover .sg-desc-rect {
  fill: #f1f5f9;
  stroke: #475569;
}

.sg-desc-text {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  font-size: 11px;
  font-style: italic;
  fill: #1e293b;
  user-select: none;
  pointer-events: none;
}

.sg-desc-quote-icon {
  pointer-events: none;
}

.sg-desc-quote-path {
  fill: #64748b;
}

/* Badges */
.sg-desc-badge-bg {
  fill: #e2e8f0;
  stroke: #94a3b8;
  stroke-width: 0.8;
}

.sg-badge-text {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  font-size: 9px;
  font-weight: 600;
  fill: #334155;
  user-select: none;
  pointer-events: none;
}

.sg-inst-badge-bg {
  fill: #dbeafe;
  stroke: #60a5fa;
  stroke-width: 0.8;
}

.sg-inst-badge-text {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  font-size: 9px;
  font-weight: 700;
  fill: #1e40af;
  user-select: none;
  pointer-events: none;
}

/* Collapse button */
.sg-collapse-btn {
  cursor: pointer;
  opacity: 0.75;
  transition: opacity 0.12s ease;
}

.sg-category-node:hover .sg-collapse-btn,
.sg-collapse-btn:hover {
  opacity: 1;
}

.sg-collapse-bg {
  fill: #ffffff;
  stroke: #64748b;
  stroke-width: 1.2;
}

.sg-collapse-bg.is-collapsed {
  fill: #fef3c7;
  stroke: #d97706;
}

.sg-collapse-text {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  font-size: 9.5px;
  font-weight: 700;
  fill: #334155;
  user-select: none;
  pointer-events: none;
}
</style>
