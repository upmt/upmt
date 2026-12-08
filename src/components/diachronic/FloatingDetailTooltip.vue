<template>
  <!--
    Floating dark detail tooltip shared by the Transition Graph (arc intermediate
    unassigned moments) and the Diachronic × Synchronic Matrix (cell verbatims).
  -->
  <div
    v-if="tooltip.visible"
    class="floating-detail-tooltip"
    :style="{ left: `${tooltip.x}px`, top: `${tooltip.y}px` }"
  >
    <div class="tt-title">{{ tooltip.title }}</div>
    <div v-if="tooltip.subtitle" class="tt-subtitle">
      {{ tooltip.subtitle }}
    </div>
    <div
      v-for="(item, idx) in tooltip.items"
      :key="idx"
      class="tt-moment-item"
    >
      <div class="tt-moment-header">
        [D] {{ item.momentName }}
        <span class="tt-interview-label">— {{ item.interviewLabel }}</span>
      </div>
      <div
        v-for="(verbatim, vIdx) in item.verbatims"
        :key="vIdx"
        class="tt-verbatim"
      >
        ❝ {{ verbatim }} ❞
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { FloatingTooltipState } from 'src/utils/diachronic/types'

defineOptions({
  name: 'FloatingDetailTooltip'
})

defineProps<{
  /** Reactive tooltip visibility, screen coordinates, and content items. */
  tooltip: FloatingTooltipState
}>()
</script>

<style scoped>
.floating-detail-tooltip {
  position: fixed;
  z-index: 3000;
  pointer-events: none;
  max-width: 360px;
  max-height: 280px;
  overflow: hidden;
  background: rgba(15, 23, 42, 0.96);
  color: #f8fafc;
  border: 1px solid #334155;
  border-radius: 6px;
  padding: 8px 10px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
  font-size: 11.5px;
  line-height: 1.35;
}

.tt-title {
  font-weight: 700;
  color: #93c5fd;
  margin-bottom: 3px;
}

.tt-subtitle {
  font-size: 11px;
  color: #cbd5e1;
  margin-bottom: 4px;
}

.tt-moment-item {
  border-top: 1px solid rgba(148, 163, 184, 0.25);
  padding-top: 4px;
  margin-top: 4px;
}

.tt-moment-header {
  font-weight: 700;
  color: #fde68a;
  font-size: 11.5px;
}

.tt-interview-label {
  font-weight: 400;
  color: #cbd5e1;
}

.tt-verbatim {
  font-style: italic;
  color: #f1f5f9;
  font-size: 11px;
  margin-top: 2px;
}
</style>
