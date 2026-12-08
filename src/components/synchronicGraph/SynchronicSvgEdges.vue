<template>
  <!--
    Pure SVG layer rendering synchronic relations (rakes, direct arrows,
    descriptem links, cross-edges, exact polygon markers, criteria pills,
    and multiplicity badges).
  -->
  <g class="sg-edges-layer">
    <g
      v-for="rel in relations"
      :key="rel.id"
      class="sg-relation"
      :class="{
        'is-descriptem': rel.kind === 'descriptem',
        'is-cross': rel.kind === 'cross',
        'is-cycle': rel.kind === 'cycle',
        'is-error': rel.isError,
        'is-warning': rel.isWarning
      }"
      @click.stop="emit('relationClick', rel, $event)"
      @contextmenu.prevent.stop="emit('relationClick', rel, $event)"
      @mouseleave="emit('hoverEnd')"
    >
      <!-- Wider transparent hit-area so clicking/hovering thin edges is effortless -->
      <path
        v-for="(d, pIdx) in rel.paths"
        :key="`${rel.id}-hit-${pIdx}`"
        :d="d"
        class="sg-edge-hit"
        fill="none"
        @mouseenter="emit('relationHover', rel, rel.pathChildIds?.[pIdx] ?? rel.childId, $event)"
        @mousemove="emit('relationHover', rel, rel.pathChildIds?.[pIdx] ?? rel.childId, $event)"
      />

      <!-- Relation paths (already trimmed to exact marker rear connection points) -->
      <path
        v-for="(d, pIdx) in rel.paths"
        :key="`${rel.id}-p-${pIdx}`"
        :d="d"
        class="sg-edge-path"
        :class="{ 'is-dashed': rel.dashed }"
        fill="none"
      />

      <!-- Exact geometric markers (tip touches target border, zero overlap) -->
      <template v-for="(m, mIdx) in rel.markers" :key="`${rel.id}-m-${mIdx}`">
        <path
          v-if="m.d"
          :d="m.d"
          class="sg-marker"
          :class="`sg-marker-${m.kind}`"
          fill="none"
        />
        <polygon
          v-else
          :points="m.points"
          class="sg-marker"
          :class="`sg-marker-${m.kind}`"
        />
      </template>

      <!-- Labels: criteria pills, multiplicity counts, cycle indicators -->
      <g
        v-for="(lbl, lIdx) in rel.labels"
        :key="`${rel.id}-l-${lIdx}`"
        class="sg-edge-label"
        :class="`sg-label-${lbl.kind}`"
      >
        <rect
          :x="lbl.x - lbl.width / 2"
          :y="lbl.y - lbl.height / 2"
          :width="lbl.width"
          :height="lbl.height"
          rx="4"
          class="sg-label-pill"
        />
        <text
          :x="lbl.x"
          :y="lbl.y - ((lbl.lines.length - 1) * 12) / 2 + 3.5"
          text-anchor="middle"
          class="sg-label-text"
        >
          <tspan
            v-for="(line, li) in lbl.lines"
            :key="li"
            :x="lbl.x"
            :dy="li === 0 ? 0 : 12"
          >
            {{ line }}
          </tspan>
        </text>
      </g>
    </g>
  </g>
</template>

<script setup lang="ts">
import type { RenderedRelation } from 'src/utils/synchronicGraph/types'

defineOptions({
  name: 'SynchronicSvgEdges'
})

defineProps<{
  relations: RenderedRelation[]
}>()

const emit = defineEmits<{
  (e: 'relationClick', relation: RenderedRelation, event: MouseEvent): void
  (e: 'relationHover', relation: RenderedRelation, childId: string | undefined, event: MouseEvent): void
  (e: 'hoverEnd'): void
}>()
</script>

<style scoped>
.sg-relation {
  cursor: pointer;
}

.sg-edge-hit {
  stroke: transparent;
  stroke-width: 12;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.sg-edge-path {
  stroke: #334155;
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: stroke 0.12s ease, stroke-width 0.12s ease;
}

.sg-relation:hover .sg-edge-path {
  stroke: #2563eb;
  stroke-width: 2;
}

.sg-edge-path.is-dashed {
  stroke-dasharray: 4 3;
}

.sg-relation.is-descriptem .sg-edge-path {
  stroke: #64748b;
  stroke-width: 1.25;
}

.sg-relation.is-cross .sg-edge-path {
  stroke: #d97706;
  stroke-width: 1.3;
  opacity: 0.75;
}

/* Error & cycle relations MUST always stay red, even on hover */
.sg-relation.is-cycle .sg-edge-path,
.sg-relation.is-error .sg-edge-path {
  stroke: #dc2626;
  stroke-width: 1.75;
}

.sg-relation.is-cycle:hover .sg-edge-path,
.sg-relation.is-error:hover .sg-edge-path {
  stroke: #dc2626;
  stroke-width: 2.25;
}

/* Exact geometric markers */
.sg-marker-hollow-diamond,
.sg-marker-hollow-triangle {
  fill: #ffffff;
  stroke: #334155;
  stroke-width: 1.5;
  stroke-linejoin: round;
}

.sg-marker-solid-triangle {
  fill: #334155;
  stroke: none;
}

.sg-marker-open-arrow {
  fill: none;
  stroke: #64748b;
  stroke-width: 1.4;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.sg-relation:hover .sg-marker-hollow-diamond,
.sg-relation:hover .sg-marker-hollow-triangle {
  stroke: #2563eb;
}

.sg-relation:hover .sg-marker-solid-triangle {
  fill: #2563eb;
}

.sg-relation.is-descriptem .sg-marker-solid-triangle {
  fill: #64748b;
}

.sg-relation.is-cross .sg-marker-hollow-diamond,
.sg-relation.is-cross .sg-marker-hollow-triangle {
  stroke: #d97706;
}

.sg-relation.is-cross .sg-marker-solid-triangle {
  fill: #d97706;
}

.sg-relation.is-error .sg-marker-hollow-diamond,
.sg-relation.is-error .sg-marker-hollow-triangle,
.sg-relation.is-error:hover .sg-marker-hollow-diamond,
.sg-relation.is-error:hover .sg-marker-hollow-triangle,
.sg-relation.is-cycle .sg-marker-hollow-diamond,
.sg-relation.is-cycle .sg-marker-hollow-triangle,
.sg-relation.is-cycle:hover .sg-marker-hollow-diamond,
.sg-relation.is-cycle:hover .sg-marker-hollow-triangle {
  stroke: #dc2626;
}

.sg-relation.is-error .sg-marker-solid-triangle,
.sg-relation.is-error:hover .sg-marker-solid-triangle,
.sg-relation.is-cycle .sg-marker-solid-triangle,
.sg-relation.is-cycle:hover .sg-marker-solid-triangle {
  fill: #dc2626;
}

/* Labels */
.sg-label-pill {
  fill: #f8fafc;
  stroke: #cbd5e1;
  stroke-width: 1;
}

.sg-label-cycle .sg-label-pill {
  fill: #fef2f2;
  stroke: #fca5a5;
}

.sg-label-text {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  font-size: 10px;
  fill: #475569;
  user-select: none;
}

.sg-label-count .sg-label-text {
  font-size: 9.5px;
  font-weight: 600;
  fill: #64748b;
}

.sg-label-cycle .sg-label-text {
  fill: #b91c1c;
  font-weight: 600;
}
</style>
