<template>
  <!--
    Stacked / original-style specific diachronic presentation for a moment
    (faithful to `MomentRepresentation.vue`'s geometry):
    - Sibling moments sit side-by-side horizontally
    - Child moments sit directly BELOW their parent moment's box (not nested
      inside its border), reusing `InterviewMomentContent` and
      `useInterviewMomentActions`.
  -->
  <div
    :class="[
      'stacked-moment-container',
      `moment-${momentId}`,
      { 'is-highlighted': isHighlighted }
    ]"
    :data-moment="momentId"
  >
    <!-- DropZone before moment -->
    <DropZone
      data="before"
      class="stacked-edge-dropzone"
      types="upmt/moment upmt/selection upmt/descriptem upmt/annotation"
      @moment="droppedNewMoment"
      @annotation="droppedCreatingAnnotation"
      @selection="droppedCreatingSelection"
      @descriptem="droppedCreatingDescriptem"
    >
      <q-btn
        flat
        dense
        size="xs"
        class="new-moment-button"
        icon="mdi-plus"
        @click="droppedCreatingSelection('{}', 'before')"
      >
        <q-tooltip>{{ t('diachronicViews.interviews.createMomentHere') }}</q-tooltip>
      </q-btn>
    </DropZone>

    <!-- Column: Moment Box on top, Child Moments row directly underneath -->
    <div
      v-if="moment"
      class="stacked-moment-column"
      :data-moment="moment.id"
    >
      <div class="stacked-moment-self">
        <InterviewMomentContent
          v-model:expand="expand"
          v-model:moment-name="momentName"
          v-model:moment-color="momentColor"
          :moment="moment"
          :is-highlighted="isHighlighted"
          :is-edited-model="isEditedModel"
          :primary-gdc-node="primaryGdcNode"
          :primary-gdc-meta="primaryGdcMeta"
          :gdc-roots="gdcRoots"
          :gdc-map="gdcMap"
          :sync-graph-data="syncGraphData"
          :synchronic-notation="synchronicNotation"
          :show-descriptems="showDescriptems"
          :show-synchronic="showSynchronic"
          :is-compact-box="!showSynchronic"
          transitional-style="bar"
          :menu-actions="menuActions"
          @highlight-toggle="highlightToggle"
          @toggle-synchronic="emit('toggleSynchronic', $event)"
          @edit-model="editModel"
          @remove-gdc="onRemoveGdc"
          @select-gdc="onSelectGdcFromMenu"
          @create-root-gdc="onCreateRootGdc"
          @dropped-annotation="droppedAnnotation"
          @dropped-moment="droppedMoment"
          @dropped-selection="droppedSelection"
          @dropped-descriptem="droppedDescriptem"
          @dropped-specific-synchronic-category="droppedSpecificSynchronicCategory"
          @dropped-generic-synchronic-category="droppedGenericSynchronicCategory"
          @dropped-specific-synchronic-model="droppedSpecificSynchronicModel"
          @dropped-generic-diachronic-category="droppedGenericDiachronicCategory"
          @dropped-color="droppedColor"
        />
      </div>

      <!-- Child moments placed side-by-side directly BELOW the parent box -->
      <div
        v-if="moment.children.length"
        class="stacked-children-row"
      >
        <InterviewMomentStackedNode
          v-for="child in moment.children"
          :key="child.id"
          :project-id="projectId"
          :moment-id="child.id"
          :generic-graphs="genericGraphs"
          :gdc-map="gdcMap"
          :gdc-roots="gdcRoots"
          :sync-graphs-by-model="syncGraphsByModel"
          :synchronic-notation="synchronicNotation"
          :show-descriptems="showDescriptems"
          :show-synchronic="showSynchronic"
          @toggle-synchronic="emit('toggleSynchronic', $event)"
        />
      </div>

      <!-- DropZone underneath leaf moment (creates a child moment below) -->
      <DropZone
        v-if="!moment.children.length"
        :data="`in:${momentId}`"
        class="stacked-inside-dropzone"
        types="upmt/moment upmt/selection upmt/descriptem upmt/annotation"
        @moment="droppedNewMoment"
        @annotation="droppedCreatingAnnotation"
        @selection="droppedCreatingSelection"
        @descriptem="droppedCreatingDescriptem"
      />
    </div>

    <!-- DropZone after moment -->
    <DropZone
      data="after"
      class="stacked-edge-dropzone"
      types="upmt/moment upmt/selection upmt/descriptem upmt/annotation"
      @moment="droppedNewMoment"
      @annotation="droppedCreatingAnnotation"
      @selection="droppedCreatingSelection"
      @descriptem="droppedCreatingDescriptem"
    >
      <q-btn
        flat
        dense
        size="xs"
        class="new-moment-button"
        icon="mdi-plus"
        @click="droppedCreatingSelection('{}', 'after')"
      >
        <q-tooltip>{{ t('diachronicViews.interviews.createMomentHere') }}</q-tooltip>
      </q-btn>
    </DropZone>
  </div>
</template>

<script setup lang="ts">
import { computed, toRef } from 'vue'
import DropZone from 'components/DropZone.vue'
import type { GraphInfo } from 'stores/projectStore'
import { useDiachronicI18n } from 'src/composables/useDiachronicI18n'
import { useInterviewMomentActions } from 'src/composables/useInterviewMomentActions'
import type { GdcNode } from 'src/utils/diachronic/types'
import type { SynchronicGraphData, SynchronicNotation } from 'src/utils/synchronicGraph/types'
import InterviewMomentContent from './InterviewMomentContent.vue'

defineOptions({
  name: 'InterviewMomentStackedNode'
})

const props = withDefaults(defineProps<{
  /** Active μPMT project identifier. */
  projectId: string
  /** Specific moment ID rendered by this node. */
  momentId: string
  /** Project generic synchronic graph info. */
  genericGraphs: GraphInfo
  /** Project GDC hierarchy map (for banner label and model color lookup). */
  gdcMap: Record<string, GdcNode>
  /** Project root GDC tree nodes (for hierarchical assignment menu). */
  gdcRoots: GdcNode[]
  /** Optional precomputed SVG synchronic graphs indexed by SpecificSynchronicModel ID. */
  syncGraphsByModel?: Record<string, SynchronicGraphData> | undefined
  /** Active SVG relation notation for miniatures. */
  synchronicNotation?: SynchronicNotation | undefined
  /** Whether descriptems (justifications) are displayed inside moment boxes. */
  showDescriptems: boolean
  /** Whether synchronic mini-trees are expanded. */
  showSynchronic: boolean
}>(), {
  synchronicNotation: 'uml'
})

const emit = defineEmits<{
  (e: 'toggleSynchronic', nextExpanded: boolean): void
}>()

const { t } = useDiachronicI18n()

const {
  moment,
  isHighlighted,
  isEditedModel,
  primaryGdcNode,
  primaryGdcMeta,
  expand,
  momentName,
  momentColor,
  highlightToggle,
  editModel,
  onRemoveGdc,
  onSelectGdcFromMenu,
  onCreateRootGdc,
  droppedGenericDiachronicCategory,
  droppedDescriptem,
  droppedAnnotation,
  droppedSelection,
  droppedMoment,
  droppedNewMoment,
  droppedSpecificSynchronicModel,
  droppedColor,
  droppedSpecificSynchronicCategory,
  droppedGenericSynchronicCategory,
  droppedCreatingDescriptem,
  droppedCreatingAnnotation,
  droppedCreatingSelection,
  menuActions
} = useInterviewMomentActions({
  projectId: toRef(props, 'projectId'),
  momentId: toRef(props, 'momentId'),
  genericGraphs: toRef(props, 'genericGraphs'),
  gdcMap: toRef(props, 'gdcMap')
})

const syncGraphData = computed<SynchronicGraphData | null>(() => {
  const modelId = moment.value?.specificsynchronicmodel?.id
  if (!modelId || !props.syncGraphsByModel) return null
  return props.syncGraphsByModel[modelId] ?? null
})
</script>

<style scoped>
.stacked-moment-container {
  display: flex;
  flex-direction: row;
  align-items: stretch;
  position: relative;
}

.stacked-edge-dropzone {
  display: flex;
  align-items: flex-start;
  justify-content: center;
  align-self: stretch;
  min-width: 18px;
  padding: 24px 2px 4px 2px;
  border-radius: 3px;
  transition: background-color 0.12s ease, min-width 0.12s ease;
}

.stacked-edge-dropzone.is_droppable {
  background-color: rgba(25, 118, 210, 0.16);
  border: 2px dashed #1976d2;
  min-width: 26px;
}

.new-moment-button {
  opacity: 0;
  color: #64748b;
  transition: opacity 0.14s ease;
}

.stacked-edge-dropzone:hover .new-moment-button,
.stacked-edge-dropzone.is_droppable .new-moment-button {
  opacity: 1;
}

.stacked-moment-column {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  min-width: var(--moment-minimum-width, 200px);
}

.stacked-moment-self {
  display: flex;
  flex-direction: column;
  width: 100%;
}

.stacked-children-row {
  display: flex;
  flex-direction: row;
  align-items: stretch;
  margin-top: 6px;
}

.stacked-inside-dropzone {
  min-height: 16px;
  border-radius: 3px;
  transition: background-color 0.12s ease;
}

.stacked-inside-dropzone.is_droppable {
  background-color: rgba(25, 118, 210, 0.16);
  border: 2px dashed #1976d2;
  min-height: 24px;
}
</style>
