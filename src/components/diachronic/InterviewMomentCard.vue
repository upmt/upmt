<template>
  <!--
    Nested ("emboîtée") specific diachronic presentation for a moment.
    Renders child moments inside the parent's `.moment-box` container via the
    `#inside` slot of `InterviewMomentContent`.
  -->
  <div
    :class="[
      'interview-moment-container',
      `moment-${momentId}`,
      { 'is-highlighted': isHighlighted }
    ]"
    :data-moment="momentId"
  >
    <!-- DropZone before moment -->
    <DropZone
      data="before"
      class="moment-edge-dropzone"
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

    <!-- Main Moment Card (children nested inside `.moment-box`) -->
    <div
      v-if="moment"
      class="moment-card-column"
      :data-moment="moment.id"
    >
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
        :is-compact-box="!showSynchronic && !moment.children.length"
        transitional-style="short"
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
      >
        <template #inside>
          <!-- Recursive Horizontal Child Moments nested inside the box -->
          <div
            v-if="moment.children.length"
            class="moment-children-row"
          >
            <InterviewMomentCard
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

          <!-- DropZone inside leaf moment -->
          <DropZone
            v-if="!moment.children.length"
            :data="`in:${momentId}`"
            class="moment-inside-dropzone"
            types="upmt/moment upmt/selection upmt/descriptem upmt/annotation"
            @moment="droppedNewMoment"
            @annotation="droppedCreatingAnnotation"
            @selection="droppedCreatingSelection"
            @descriptem="droppedCreatingDescriptem"
          />
        </template>
      </InterviewMomentContent>
    </div>

    <!-- DropZone after moment -->
    <DropZone
      data="after"
      class="moment-edge-dropzone"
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
  name: 'InterviewMomentCard'
})

const props = withDefaults(defineProps<{
  /** Active μPMT project identifier. */
  projectId: string
  /** Specific moment ID rendered by this card. */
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
.interview-moment-container {
  display: flex;
  flex-direction: row;
  align-items: stretch;
  position: relative;
}

.moment-edge-dropzone {
  display: flex;
  align-items: center;
  justify-content: center;
  align-self: stretch;
  min-width: 16px;
  padding: 2px;
  border-radius: 3px;
  transition: background-color 0.12s ease, min-width 0.12s ease;
}

.moment-edge-dropzone.is_droppable {
  background-color: rgba(25, 118, 210, 0.16);
  border: 2px dashed #1976d2;
  min-width: 24px;
}

.new-moment-button {
  opacity: 0;
  color: #64748b;
  transition: opacity 0.14s ease;
}

.moment-edge-dropzone:hover .new-moment-button {
  opacity: 1;
}

.moment-card-column {
  display: flex;
  flex-direction: column;
  min-width: var(--moment-minimum-width, 210px);
}

.moment-children-row {
  display: flex;
  flex-direction: row;
  align-items: stretch;
  margin-top: 6px;
  padding-top: 6px;
  border-top: 1px dashed rgba(0, 0, 0, 0.22);
}

.moment-inside-dropzone {
  min-height: 8px;
}
</style>
