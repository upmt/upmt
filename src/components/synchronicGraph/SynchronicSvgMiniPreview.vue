<template>
  <!--
    Generic, lightweight miniature SVG preview of a Specific Synchronic Model,
    designed to embed cleanly inside Moment cards across uPMT views.
    Uses the exact same layout & SVG relation geometry engine as the full view
    (uniform miniature boxes, exact UML or Historic markers, zero clipping).
  -->
  <div
    class="synchronic-svg-mini-preview"
    :class="{ 'is-framed': framed }"
    :style="{ maxHeight: `${maxHeight}px` }"
  >
    <svg
      v-if="layout.nodes.length > 0"
      class="sg-mini-svg"
      :width="layout.width"
      :height="layout.height"
      :viewBox="`0 0 ${layout.width} ${layout.height}`"
      preserveAspectRatio="xMinYMid meet"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      :aria-label="data.title || 'Synchronic mini preview'"
    >
      <!-- Relations -->
      <g class="sg-mini-edges">
        <g
          v-for="rel in relations"
          :key="rel.id"
          :class="{ 'is-error': rel.isError }"
        >
          <path
            v-for="(d, idx) in rel.paths"
            :key="`${rel.id}-p-${idx}`"
            :d="d"
            class="sg-mini-path"
            :class="{ 'is-dashed': rel.dashed }"
            fill="none"
          />
          <polygon
            v-for="(m, idx) in rel.markers"
            :key="`${rel.id}-m-${idx}`"
            :points="m.points"
            :class="`sg-mini-marker-${m.kind}`"
          />
        </g>
      </g>

      <!-- Uniform miniature category boxes -->
      <g class="sg-mini-nodes">
        <g
          v-for="ln in layout.nodes"
          :key="ln.id"
          :data-mini-node-id="ln.id"
          :class="{
            'is-root': ln.node.isRoot,
            'is-error': Boolean(ln.node.errors?.length),
            'is-highlighted': isNodeHighlighted(ln.id)
          }"
        >
          <title>{{ ln.node.fullName || ln.node.name }}</title>
          <rect
            :x="ln.x"
            :y="ln.y"
            :width="ln.width"
            :height="ln.height"
            rx="2.5"
            class="sg-mini-rect"
            :style="ln.node.color ? { fill: ln.node.color } : undefined"
          />
          <text
            :x="ln.x + ln.width / 2"
            :y="miniTextStartY(ln)"
            text-anchor="middle"
            class="sg-mini-text"
          >
            <tspan
              v-for="(line, li) in ln.lines"
              :key="li"
              :x="ln.x + ln.width / 2"
              :dy="li === 0 ? 0 : 9"
            >
              {{ line }}
            </tspan>
          </text>
        </g>
      </g>
    </svg>

    <div v-else class="sg-mini-empty">
      {{ resolvedEmptyLabel }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useDiachronicI18n } from 'src/composables/useDiachronicI18n'
import { computeSynchronicLayout } from 'src/utils/synchronicGraph/layout'
import { computeAllRelationGeometries } from 'src/utils/synchronicGraph/edgeGeometry'
import { useSynchronicCategoryFocus } from 'src/composables/useSynchronicCategoryFocus'
import type {
  LayoutCategoryNode,
  SynchronicDirectEdgeStyle,
  SynchronicGraphData,
  SynchronicLayoutOptions,
  SynchronicNotation,
  SynchronicOrientation
} from 'src/utils/synchronicGraph/types'

defineOptions({
  name: 'SynchronicSvgMiniPreview'
})

const props = withDefaults(
  defineProps<{
    data: SynchronicGraphData
    notation?: SynchronicNotation
    orientation?: SynchronicOrientation
    directEdgeStyle?: SynchronicDirectEdgeStyle
    maxHeight?: number
    emptyLabel?: string
    /** When true, renders the standalone rounded card frame (no header/toggle bar). */
    framed?: boolean
  }>(),
  {
    notation: 'uml',
    orientation: 'horizontal',
    directEdgeStyle: 'straight',
    maxHeight: 112,
    emptyLabel: '',
    framed: false
  }
)

const { t } = useDiachronicI18n()
const { focusedSscId } = useSynchronicCategoryFocus()

const resolvedEmptyLabel = computed(() =>
  props.emptyLabel || t('synchronicSvg.emptyModel')
)

function isNodeHighlighted (nodeId: string): boolean {
  return Boolean(focusedSscId.value && focusedSscId.value === nodeId)
}

const EMPTY_SET: ReadonlySet<string> = new Set()

const layoutOptions = computed<SynchronicLayoutOptions>(() => ({
  orientation: props.orientation,
  notation: props.notation,
  descriptemsMode: 'none',
  shortenDescriptems: false,
  directEdgeStyle: props.directEdgeStyle,
  compact: true,
  mini: true,
  collapsedNodeIds: EMPTY_SET
}))

const layout = computed(() => computeSynchronicLayout(props.data, layoutOptions.value))
const relations = computed(() => computeAllRelationGeometries(layout.value, layoutOptions.value))

function miniTextStartY(ln: LayoutCategoryNode): number {
  const totalH = (ln.lines.length - 1) * 8.5
  return ln.y + ln.height / 2 - totalH / 2 + 2.3
}
</script>

<style scoped>
.synchronic-svg-mini-preview {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  overflow-x: auto;
  overflow-y: hidden;
  background: #ffffff;
  border-radius: 3px;
}

.synchronic-svg-mini-preview.is-framed {
  background: rgba(255, 255, 255, 0.94);
  border: 1px solid #cbd5e1;
  border-radius: 5px;
  padding: 3px 4px;
}

.sg-mini-svg {
  max-width: 100%;
  height: auto;
  max-height: inherit;
  display: block;
}

.sg-mini-path {
  stroke: #475569;
  stroke-width: 0.95;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.sg-mini-path.is-dashed {
  stroke-dasharray: 2 1.5;
}

.is-error .sg-mini-path {
  stroke: #dc2626;
}

.sg-mini-marker-hollow-diamond,
.sg-mini-marker-hollow-triangle {
  fill: #ffffff;
  stroke: #475569;
  stroke-width: 0.95;
  stroke-linejoin: round;
}

.sg-mini-marker-solid-triangle {
  fill: #475569;
  stroke: none;
}

.is-error .sg-mini-marker-hollow-diamond,
.is-error .sg-mini-marker-hollow-triangle {
  stroke: #dc2626;
}

.is-error .sg-mini-marker-solid-triangle {
  fill: #dc2626;
}

.sg-mini-rect {
  fill: #ffffff;
  stroke: #64748b;
  stroke-width: 0.85;
}

.is-error .sg-mini-rect {
  stroke: #dc2626;
  stroke-width: 1.2;
}

.is-highlighted .sg-mini-rect {
  fill: #fef08a !important;
  stroke: #eab308 !important;
  stroke-width: 1.8 !important;
}

.is-highlighted .sg-mini-text {
  font-weight: 700;
  fill: #78350f;
}

.sg-mini-text {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  font-size: 6.8px;
  font-weight: 500;
  fill: #0f172a;
  user-select: none;
}

.is-root .sg-mini-text {
  font-weight: 600;
}

.sg-mini-empty {
  font-size: 11px;
  color: #94a3b8;
  padding: 8px;
}
</style>
