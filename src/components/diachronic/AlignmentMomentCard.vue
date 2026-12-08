<template>
  <!--
    Renders a single μPMT specific moment box inside the Sequence Alignment grid:
    - Top GDC banner (or Unassigned dashed banner) with optional Pivot badge
    - Moment name & verbatims (descriptems)
    - Collapsible mini synchronic tree (or compact bottom summary bar)
    - Nested child sub-moments
  -->
  <div
    class="moment-card-wrapper"
    :class="{ 'is-gdc-drop-target': isGdcDropTarget }"
    @dragenter="onDragEnter"
    @dragover="onDragOver"
    @dragleave="onDragLeave"
    @drop="onDrop"
  >
    <DiachronicMomentBanner
      :gdc="moment.gdc"
      :gdc-meta="gdcMeta"
      :gdc-roots="gdcRoots"
      :gdc-map="gdcMap"
      :is-pivot-match="isPivotMatch"
      @remove="emit('removeGdc', moment)"
      @select-gdc="emit('selectGdc', moment, $event)"
      @create-root-gdc="emit('createRootGdc', moment)"
    />

    <div
      class="upmt-moment"
      :class="{
        transitional: moment.isTransitional,
        'is-pivot-match': isPivotMatch,
        'is-gdc-highlighted': isMomentHighlighted
      }"
      :style="{ backgroundColor: boxBackground }"
    >
      <div class="upmt-moment-header">
        <span>−</span>
        <span class="upmt-box-icon d-outline">D</span>
        <span class="moment-title-text" :title="moment.name">{{ moment.name }}</span>
        <span
          v-if="moment.gdc"
          class="upmt-box-icon d-filled"
          :style="{ backgroundColor: gdcMeta.badgeBg }"
          :title="moment.gdc.fullName"
        >
          D
        </span>
      </div>

      <!-- Verbatims (Descriptems) -->
      <div
        v-if="showDescriptems && moment.descriptems.length"
        class="upmt-moment-descriptems"
      >
        <div
          v-for="d in visibleDescriptems"
          :key="d.id"
          class="descriptem-line"
          :title="d.text"
        >
          <q-icon name="mdi-format-quote-open" size="12px" color="grey-9" />
          <span>{{ truncateText(d.text, showSynchronic ? 68 : 48) }}</span>
        </div>
      </div>

      <!-- Standalone Mini Synchronic Graph (barless SVG miniature, identical at every hierarchy level) -->
      <div
        v-if="showSynchronic && syncGraphData && syncGraphData.nodes.length > 0"
        class="moment-svg-mini-slot"
      >
        <SynchronicSvgMiniPreview
          :data="syncGraphData"
          :notation="synchronicNotation ?? 'uml'"
          :max-height="96"
          framed
        />
      </div>

      <!-- Nested Sub-moments (always visible regardless of synchronic mini-tree toggle) -->
      <div
        v-if="moment.children.length"
        class="nested-children-row"
      >
        <div
          v-for="sub in moment.children"
          :key="sub.id"
          class="nested-child-moment"
          :class="{ 'is-gdc-highlighted': Boolean(highlightedGdcId && sub.gdc?.id === highlightedGdcId) }"
        >
          <div class="nested-child-title">
            <span class="upmt-box-icon d-outline mini-d">D</span>
            <span>{{ sub.name }}</span>
          </div>
          <div
            v-if="showDescriptems && sub.descriptems.length"
            class="nested-child-verbatim"
          >
            ❝ {{ truncateText(sub.descriptems[0]?.text || '', 55) }}
          </div>
          <div
            v-if="showSynchronic && syncGraphsByMoment?.[sub.id]?.nodes.length"
            class="moment-svg-mini-slot"
          >
            <SynchronicSvgMiniPreview
              :data="syncGraphsByMoment[sub.id]!"
              :notation="synchronicNotation ?? 'uml'"
              :max-height="64"
              framed
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { truncateText } from 'src/utils/diachronic/gdcTree'
import type { GdcNode, GdcVisualMeta, ParsedMoment } from 'src/utils/diachronic/types'
import type { SynchronicGraphData, SynchronicNotation } from 'src/utils/synchronicGraph/types'
import SynchronicSvgMiniPreview from 'src/components/synchronicGraph/SynchronicSvgMiniPreview.vue'
import DiachronicMomentBanner from './DiachronicMomentBanner.vue'

const GDC_MIME_TYPE = 'upmt/genericdiachroniccategory'

defineOptions({
  name: 'AlignmentMomentCard'
})

const props = defineProps<{
  /** Specific moment rendered in this slot. */
  moment: ParsedMoment
  /** Visual palette derived for the moment's GDC. */
  gdcMeta: GdcVisualMeta
  /** Project root GDC tree nodes (for hierarchical assignment menu). */
  gdcRoots: GdcNode[]
  /** Project GDC lookup map (for model colors inside picker). */
  gdcMap: Record<string, GdcNode>
  /** Whether this moment matches the active alignment pivot at Δt = 0. */
  isPivotMatch: boolean
  /** Active coloring mode ('gdc' or 'moment'). */
  colorMode: 'gdc' | 'moment'
  /** Whether verbatim descriptems are displayed inside moment boxes. */
  showDescriptems: boolean
  /** Whether synchronic mini-trees are expanded. */
  showSynchronic: boolean
  /** Optional SVG synchronic graph data for this moment. */
  syncGraphData?: SynchronicGraphData | null | undefined
  /** Optional lookup of SVG synchronic graphs by moment ID (for nested sub-moments). */
  syncGraphsByMoment?: Record<string, SynchronicGraphData> | undefined
  /** Active SVG relation notation (UML vs Historic). */
  synchronicNotation?: SynchronicNotation | undefined
  /** Optional GDC ID highlighted from the left sidebar count pill. */
  highlightedGdcId?: string | null | undefined
}>()

const emit = defineEmits<{
  (e: 'toggleSynchronic', nextState: boolean): void
  (e: 'dropGdc', moment: ParsedMoment, categoryId: string): void
  (e: 'removeGdc', moment: ParsedMoment): void
  (e: 'selectGdc', moment: ParsedMoment, categoryId: string): void
  (e: 'createRootGdc', moment: ParsedMoment): void
}>()

const dragDepth = ref(0)
const isGdcDropTarget = ref(false)

function isGdcDragEvent (event: DragEvent): boolean {
  const types = event.dataTransfer?.types
  if (!types) return false
  return Array.from(types).includes(GDC_MIME_TYPE)
}

function onDragEnter (event: DragEvent): void {
  if (!isGdcDragEvent(event)) return
  event.preventDefault()
  dragDepth.value += 1
  isGdcDropTarget.value = true
}

function onDragOver (event: DragEvent): void {
  if (!isGdcDragEvent(event)) return
  event.preventDefault()
  if (event.dataTransfer) {
    event.dataTransfer.dropEffect = 'copy'
  }
  isGdcDropTarget.value = true
}

function onDragLeave (event: DragEvent): void {
  if (!isGdcDropTarget.value) return
  if (!isGdcDragEvent(event)) return
  dragDepth.value = Math.max(0, dragDepth.value - 1)
  if (dragDepth.value === 0) {
    isGdcDropTarget.value = false
  }
}

function onDrop (event: DragEvent): void {
  dragDepth.value = 0
  isGdcDropTarget.value = false
  const categoryId = event.dataTransfer?.getData(GDC_MIME_TYPE)
  if (!categoryId) return
  event.preventDefault()
  emit('dropGdc', props.moment, categoryId)
}

const visibleDescriptems = computed(() =>
  props.showSynchronic ? props.moment.descriptems : props.moment.descriptems.slice(0, 1)
)

const isMomentHighlighted = computed(() =>
  Boolean(props.highlightedGdcId && props.moment.gdc?.id === props.highlightedGdcId)
)

const boxBackground = computed(() => {
  if (props.moment.isTransitional) return '#bbbbbb'
  if (props.colorMode === 'moment') {
    return props.moment.color || '#ffffff'
  }
  if (props.moment.gdc) {
    return props.gdcMeta.momentBg || '#ffffff'
  }
  return props.moment.color || '#ffffff'
})
</script>

<style scoped>
.moment-card-wrapper {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
  border-radius: 4px;
  transition: box-shadow 0.12s, outline 0.12s;
}

.moment-card-wrapper.is-gdc-drop-target {
  outline: 2px dashed #1976d2;
  outline-offset: 2px;
  box-shadow: 0 0 0 4px rgba(25, 118, 210, 0.16);
}

.upmt-box-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 14px;
  height: 14px;
  font-size: 9.5px;
  font-weight: 700;
  border-radius: 2px;
  flex-shrink: 0;
  line-height: 1;
}

.upmt-box-icon.d-filled {
  background: rgba(0, 0, 0, 0.28);
  color: #fff;
}

.upmt-box-icon.d-filled.unassigned-d {
  background: #475569;
  color: #fff;
}

.upmt-box-icon.d-outline {
  border: 1.5px solid #222;
  color: #222;
  background: #fff;
}

.upmt-box-icon.mini-d {
  width: 11px;
  height: 11px;
  font-size: 7.5px;
}

.gdc-tag-banner {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 3px 6px;
  font-size: 11px;
  font-weight: 700;
  border: 1px solid rgba(0, 0, 0, 0.25);
  border-bottom: none;
  border-radius: 3px 3px 0 0;
  user-select: none;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.gdc-tag-banner.unassigned {
  background: #f1f3f5;
  color: #666;
  font-weight: 400;
  font-style: italic;
  border-style: dashed;
}

.gdc-banner-label {
  overflow: hidden;
  text-overflow: ellipsis;
  flex: 1;
}

.pivot-match-pill {
  background: #fef08a;
  color: #78350f;
  font-size: 9px;
  font-weight: 800;
  padding: 0 4px;
  border-radius: 3px;
  flex-shrink: 0;
}

.gdc-banner-menu-btn {
  opacity: 0;
  color: #fff;
  width: 18px;
  height: 18px;
  min-width: 18px;
  min-height: 18px;
  padding: 0;
  flex-shrink: 0;
  transition: opacity 0.12s ease;
}

.gdc-tag-banner:hover .gdc-banner-menu-btn,
.gdc-tag-banner:focus-within .gdc-banner-menu-btn,
.gdc-tag-banner.menu-open .gdc-banner-menu-btn {
  opacity: 1;
}

.upmt-moment {
  border: 1px solid #808080;
  background-color: #fff;
  display: flex;
  flex-direction: column;
  width: 100%;
  flex: 1;
  min-height: 70px;
  position: relative;
  padding: 3px 5px 6px 5px;
  transition: box-shadow 0.15s, border-color 0.15s;
}

.upmt-moment:hover {
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.14);
}

.upmt-moment.is-pivot-match {
  border: 2.5px solid #d97706 !important;
  box-shadow: 0 0 0 3px rgba(217, 119, 6, 0.28);
}

.upmt-moment.is-gdc-highlighted,
.nested-child-moment.is-gdc-highlighted {
  outline: 3px solid #facc15;
  outline-offset: 1px;
  box-shadow: 0 0 0 6px rgba(250, 204, 21, 0.36);
  position: relative;
  z-index: 6;
}

.upmt-moment.transitional {
  background-color: #bbb !important;
}

.upmt-moment.transitional::after {
  content: ' ';
  position: absolute;
  left: calc(50% - 7px);
  top: 100%;
  height: 16px;
  width: 14px;
  background-color: #bbb;
  z-index: 2;
}

.upmt-moment-header {
  font-weight: 700;
  font-size: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 2px 2px 4px 2px;
  border-bottom: 1px dotted rgba(0, 0, 0, 0.2);
  margin-bottom: 4px;
}

.moment-title-text {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.upmt-moment-descriptems {
  font-size: 11px;
  line-height: 1.3;
  color: #111;
  margin-bottom: 5px;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.descriptem-line {
  display: flex;
  align-items: flex-start;
  gap: 3px;
  background: rgba(255, 255, 255, 0.6);
  padding: 2px 4px;
  border-radius: 2px;
}

.ssm-mini-tree {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 4px;
  background: rgba(255, 255, 255, 0.45);
  border-top: 1px dotted rgba(0, 0, 0, 0.2);
  margin-top: 2px;
}

.ssm-mini-tree-toggle {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 9.5px;
  font-weight: 700;
  color: #334155;
  background: rgba(255, 255, 255, 0.78);
  border: 1px solid rgba(0, 0, 0, 0.18);
  border-radius: 2px;
  padding: 1px 5px;
  cursor: pointer;
  user-select: none;
}

.ssm-mini-tree-toggle:hover {
  background: #e3f2fd;
  border-color: #1976d2;
  color: #0d47a1;
}

.compact-bottom-bar {
  margin-top: 2px;
  display: flex;
  align-items: center;
  gap: 4px;
  overflow: hidden;
}

.compact-toggle {
  flex: 1;
}

.ssm-branch-row {
  display: flex;
  align-items: center;
  gap: 3px;
  font-size: 9.5px;
  flex-wrap: wrap;
}

.ssm-connector {
  font-size: 9px;
  color: #333;
}

.ssm-node-box {
  border: 1px solid #000;
  background: rgba(255, 255, 255, 0.85);
  padding: 0 4px;
  height: 15px;
  line-height: 13px;
  font-size: 9px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 72px;
}

.ssm-node-box.leaf {
  font-weight: 700;
}

.compact-submoments-inline {
  display: flex;
  align-items: center;
  gap: 3px;
  font-size: 9.5px;
  color: #1e293b;
  background: rgba(255, 255, 255, 0.75);
  border: 1px dashed #64748b;
  border-radius: 2px;
  padding: 1px 4px;
  white-space: nowrap;
}

.nested-children-row {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-top: 5px;
  padding-top: 4px;
  border-top: 1px dashed rgba(0, 0, 0, 0.3);
}

.nested-child-moment {
  border: 1px solid #666;
  background: rgba(255, 255, 255, 0.85);
  padding: 3px 5px;
  font-size: 11px;
}

.nested-child-title {
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 4px;
}

.nested-child-verbatim {
  font-size: 10px;
  color: #333;
  margin-top: 2px;
}

.moment-svg-mini-slot {
  margin-top: 3px;
}

.nested-child-leaves {
  display: flex;
  flex-wrap: wrap;
  gap: 2px;
  margin-top: 3px;
}
</style>
