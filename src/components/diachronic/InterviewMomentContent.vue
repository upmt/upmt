<template>
  <!--
    Reusable self-contained specific moment box (GDC banner + moment header
    with drag/drop, rename, color, menu + toggleable descriptems + synchronic
    mini-tree).

    Shared identically by both specific diachronic presentations:
    - `InterviewMomentCard.vue` (nested view — passes children via `#inside` slot)
    - `InterviewMomentStackedNode.vue` (stacked/original view — renders children
      outside and directly below this box)
  -->
  <div
    class="moment-box-wrapper"
    :class="{
      'is-highlighted': isHighlighted,
      'has-transitional': moment.isTransitional && transitionalStyle === 'short'
    }"
  >
    <!-- Top GDC Title Banner -->
    <DiachronicMomentBanner
      ref="bannerRef"
      :gdc="primaryGdcNode"
      :gdc-meta="primaryGdcMeta"
      :gdc-roots="gdcRoots"
      :gdc-map="gdcMap"
      @remove="emit('removeGdc')"
      @select-gdc="emit('selectGdc', $event)"
      @create-root-gdc="emit('createRootGdc')"
    />

    <!-- Moment Body Box -->
    <div
      class="moment-box"
      :class="{
        transitional: moment.isTransitional,
        'transitional-bar': moment.isTransitional && transitionalStyle === 'bar',
        'is-compact-box': isCompactBox
      }"
      :style="{ backgroundColor: moment.color || '#ffffff' }"
    >
      <DropZone
        data="header"
        types="upmt/descriptem upmt/annotation upmt/selection upmt/color upmt/specificsynchroniccategory upmt/genericsynchroniccategory upmt/specificsynchronicmodel upmt/genericdiachroniccategory upmt/moment"
        class="moment-header-dropzone"
        @annotation="emit('droppedAnnotation', $event)"
        @moment="emit('droppedMoment', $event)"
        @selection="emit('droppedSelection', $event)"
        @descriptem="emit('droppedDescriptem', $event)"
        @specificsynchroniccategory="emit('droppedSpecificSynchronicCategory', $event)"
        @genericsynchroniccategory="emit('droppedGenericSynchronicCategory', $event)"
        @specificsynchronicmodel="emit('droppedSpecificSynchronicModel', $event)"
        @genericdiachroniccategory="emit('droppedGenericDiachronicCategory', $event)"
        @color="emit('droppedColor', $event)"
      >
        <custom-expansion-item
          v-model="expandModel"
          class="moment-expansion-body"
          dense
          dense-toggle
          :duration="0"
          expand-icon-toggle
          switch-toggle-side
          header-class="moment-expansion-header q-pa-none"
          expand-icon-class="moment-expand-icon"
          :title="moment.note"
        >
          <template #header>
            <div class="moment-title-row row items-center no-wrap">
              <DragElement
                type="moment"
                :data="moment.id"
                class="row items-center no-wrap col min-w-0"
              >
                <q-icon
                  size="xs"
                  name="mdi-alpha-d-box-outline"
                  class="moment-d-icon q-mr-xs"
                  @click.stop="emit('highlightToggle')"
                />
                <span class="moment-name ellipsis">
                  {{ momentNameModel }}
                  <q-popup-edit v-model="momentNameModel" auto-save v-slot="scope">
                    <MomentNameInput
                      :moment="moment"
                      @change="scope.cancel"
                    />
                  </q-popup-edit>
                </span>
              </DragElement>

              <div
                class="moment-right-tools row items-center no-wrap"
                :class="{ 'is-menu-open': isMomentMenuOpen }"
              >
                <span class="moment-hover-tool">
                  <SynchronicColorPicker
                    v-model="momentColorModel"
                    mode="button"
                  />
                </span>

                <q-btn
                  size="xs"
                  flat
                  round
                  dense
                  :icon="moment.note ? 'mdi-chat' : 'mdi-chat-outline'"
                  class="moment-note-btn"
                  :class="{ 'is-empty': !moment.note }"
                  :title="t('synchronicSvg.actionNote')"
                  @click.stop="openMomentNoteDialog"
                >
                  <q-tooltip
                    v-if="moment.note"
                    class="bg-blue-grey-2 text-black"
                  >
                    <pre class="moment-note-tooltip">{{ moment.note }}</pre>
                  </q-tooltip>
                </q-btn>

                <q-btn
                  flat
                  dense
                  round
                  size="xs"
                  icon="mdi-dots-vertical"
                  class="moment-hover-tool moment-menu-trigger"
                  @click.stop
                >
                  <q-menu
                    v-model="isMomentMenuOpen"
                    anchor="bottom right"
                    self="top right"
                    class="moment-ctx-qmenu"
                  >
                    <div class="moment-ctx-menu" @click.stop>
                      <div class="moment-ctx-header row items-center justify-between no-wrap">
                        <div class="row items-center no-wrap ellipsis">
                          <q-icon
                            name="mdi-alpha-d-box-outline"
                            size="15px"
                            class="q-mr-xs text-primary"
                          />
                          <span class="moment-ctx-title ellipsis">{{ momentNameModel }}</span>
                        </div>
                        <q-btn
                          flat
                          dense
                          round
                          size="xs"
                          icon="mdi-close"
                          @click="isMomentMenuOpen = false"
                        />
                      </div>

                      <q-list dense class="moment-ctx-list">
                        <q-item
                          v-if="menuActions[0]"
                          clickable
                          @click="runMenuAction(0)"
                        >
                          <q-item-section avatar class="moment-ctx-avatar">
                            <q-icon name="mdi-graph-outline" size="16px" color="primary" />
                          </q-item-section>
                          <q-item-section>{{ menuActions[0][0] }}</q-item-section>
                        </q-item>

                        <q-item
                          v-if="menuActions[1]"
                          clickable
                          @click="runMenuAction(1)"
                        >
                          <q-item-section avatar class="moment-ctx-avatar">
                            <q-icon name="mdi-eraser" size="16px" />
                          </q-item-section>
                          <q-item-section>{{ menuActions[1][0] }}</q-item-section>
                        </q-item>

                        <q-item
                          v-if="menuActions[2]"
                          clickable
                          @click="runMenuAction(2)"
                        >
                          <q-item-section avatar class="moment-ctx-avatar">
                            <q-icon name="mdi-transition" size="16px" />
                          </q-item-section>
                          <q-item-section>{{ menuActions[2][0] }}</q-item-section>
                        </q-item>

                        <q-item
                          clickable
                          @click="onOpenGdcPickerFromMenu"
                        >
                          <q-item-section avatar class="moment-ctx-avatar">
                            <q-icon name="mdi-alpha-d-box" size="16px" color="primary" />
                          </q-item-section>
                          <q-item-section>
                            {{ t('diachronicViews.alignment.assignGdcMenuTitle') }}
                          </q-item-section>
                        </q-item>

                        <q-separator v-if="menuActions[3]" class="q-my-xs" />

                        <q-item
                          v-if="menuActions[3]"
                          clickable
                          class="text-negative"
                          @click="runMenuAction(3)"
                        >
                          <q-item-section avatar class="moment-ctx-avatar">
                            <q-icon name="mdi-delete-outline" size="16px" color="negative" />
                          </q-item-section>
                          <q-item-section>{{ menuActions[3][0] }}</q-item-section>
                        </q-item>
                      </q-list>
                    </div>
                  </q-menu>
                </q-btn>
              </div>
            </div>
          </template>

          <!-- Descriptems (toggled from top toolbar) -->
          <div
            v-if="showDescriptems"
            class="moment-descriptems-section"
          >
            <JustificationRepresentation
              :justification-id="moment.justification?.id ?? ''"
            />
          </div>

          <!-- Synchronic Mini-Tree (SVG miniature) -->
          <div
            v-if="syncGraphData && syncGraphData.nodes.length > 0"
            class="svg-mini-moment-host"
            :class="{ 'is-edited': isEditedModel }"
          >
            <div
              v-if="showSynchronic"
              class="svg-mini-moment-card"
              @click.stop="emit('editModel', moment.specificsynchronicmodel?.id || '')"
            >
              <div class="svg-mini-moment-header row items-center justify-between no-wrap">
                <span
                  class="svg-mini-moment-toggle ellipsis"
                  @click.stop="emit('toggleSynchronic', false)"
                >
                  ▾ Sync. ({{ syncGraphData.nodes.length }} cat.<template v-if="miniDescriptemCount > 0"> · {{ miniDescriptemCount }} desc.</template>)
                </span>
                <DragElement
                  v-if="moment.specificsynchronicmodel?.id"
                  type="specificsynchronicmodel"
                  :data="moment.specificsynchronicmodel.id"
                >
                  <q-btn
                    flat
                    dense
                    size="xs"
                    icon="mdi-graph-outline"
                    class="svg-mini-edit-btn"
                    @click.stop="emit('editModel', moment.specificsynchronicmodel?.id || '')"
                  />
                </DragElement>
              </div>
              <SynchronicSvgMiniPreview
                :data="syncGraphData"
                :notation="synchronicNotation ?? 'uml'"
                :max-height="96"
              />
            </div>

            <div v-else class="svg-mini-compact-bar row items-center justify-between no-wrap">
              <span
                class="svg-mini-moment-toggle ellipsis"
                @click.stop="emit('toggleSynchronic', true)"
              >
                ▸ Sync. ({{ syncGraphData.nodes.length }} cat.<template v-if="miniDescriptemCount > 0"> · {{ miniDescriptemCount }} desc.</template>) +
              </span>
              <q-btn
                flat
                dense
                size="xs"
                icon="mdi-graph-outline"
                class="svg-mini-edit-btn"
                @click.stop="emit('editModel', moment.specificsynchronicmodel?.id || '')"
              />
            </div>
          </div>
        </custom-expansion-item>
      </DropZone>

      <!-- Optional slot for nested child moments (used by InterviewMomentCard) -->
      <slot name="inside" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { useQuasar } from 'quasar'
import type Moment from 'stores/models/moment'
import { useProjectStore } from 'stores/projectStore'
import { useInterfaceStore } from 'stores/interface'
import { useHistory } from 'stores/plugins/piniaHistory'
import CustomExpansionItem from 'components/CustomExpansionItem.vue'
import DragElement from 'components/DragElement.vue'
import DropZone from 'components/DropZone.vue'
import JustificationRepresentation from 'components/JustificationRepresentation.vue'
import MomentNameInput from 'components/MomentNameInput.vue'
import type { NamedAction } from 'components/util'
import { useDiachronicI18n } from 'src/composables/useDiachronicI18n'
import type { GdcNode, GdcVisualMeta } from 'src/utils/diachronic/types'
import type { SynchronicGraphData, SynchronicNotation } from 'src/utils/synchronicGraph/types'
import SynchronicSvgMiniPreview from 'src/components/synchronicGraph/SynchronicSvgMiniPreview.vue'
import SynchronicColorPicker from 'src/components/synchronicGraph/SynchronicColorPicker.vue'
import DiachronicMomentBanner from './DiachronicMomentBanner.vue'

defineOptions({
  name: 'InterviewMomentContent'
})

const props = withDefaults(defineProps<{
  /** Specific moment model instance. */
  moment: Moment
  /** Whether this moment is currently highlighted from the transcript or sidebar. */
  isHighlighted: boolean
  /** Whether this moment's synchronic model is currently open in the editor. */
  isEditedModel: boolean
  /** Assigned primary GDC node, or null if unassigned. */
  primaryGdcNode: GdcNode | null
  /** Derived palette for the primary GDC (strictly from model color). */
  primaryGdcMeta: GdcVisualMeta
  /** Project root GDC nodes for the hierarchical assignment picker. */
  gdcRoots: GdcNode[]
  /** Project GDC map for model color resolution. */
  gdcMap: Record<string, GdcNode>
  /** Optional SVG synchronic graph data for this moment. */
  syncGraphData?: SynchronicGraphData | null | undefined
  /** Active SVG relation notation for miniatures. */
  synchronicNotation?: SynchronicNotation | undefined
  /** Whether descriptems are visible. */
  showDescriptems: boolean
  /** Whether synchronic mini-tree is expanded. */
  showSynchronic: boolean
  /** Compact height hint when leaf mini-tree is collapsed. */
  isCompactBox?: boolean
  /** Transitional indicator style: short rectangle (nested) or vertical bar (stacked). */
  transitionalStyle?: 'short' | 'bar'
  /** Bound moment expansion state. */
  expand: boolean
  /** Bound moment name. */
  momentName: string
  /** Bound moment color. */
  momentColor: string
  /** Contextual actions for ElementMenu. */
  menuActions: NamedAction[]
}>(), {
  isCompactBox: false,
  transitionalStyle: 'short'
})

const emit = defineEmits<{
  (e: 'update:expand', value: boolean): void
  (e: 'update:momentName', value: string): void
  (e: 'update:momentColor', value: string): void
  (e: 'highlightToggle'): void
  (e: 'toggleSynchronic', nextExpanded: boolean): void
  (e: 'editModel', modelId: string): void
  (e: 'removeGdc'): void
  (e: 'selectGdc', categoryId: string): void
  (e: 'createRootGdc'): void
  (e: 'droppedAnnotation', annotationId: string): void
  (e: 'droppedMoment', sourceMomentId: string): void
  (e: 'droppedSelection', selectionData: string): void
  (e: 'droppedDescriptem', descriptemId: string): void
  (e: 'droppedSpecificSynchronicCategory', sscId: string): void
  (e: 'droppedGenericSynchronicCategory', name: string): void
  (e: 'droppedSpecificSynchronicModel', ssmId: string): void
  (e: 'droppedGenericDiachronicCategory', categoryId: string): void
  (e: 'droppedColor', color: string): void
}>()

const $q = useQuasar()
const store = useProjectStore()
const istore = useInterfaceStore()
const history = useHistory()
const { t } = useDiachronicI18n()

const bannerRef = ref<{ openPicker: () => void } | null>(null)
const isMomentMenuOpen = ref(false)

const expandModel = computed({
  get: () => props.expand,
  set: (v: boolean) => emit('update:expand', v)
})

const momentNameModel = computed({
  get: () => props.momentName,
  set: (v: string) => emit('update:momentName', v)
})

const momentColorModel = computed({
  get: () => props.momentColor,
  set: (v: string) => emit('update:momentColor', v)
})

const miniDescriptemCount = computed(() => {
  if (!props.syncGraphData) return 0
  return props.syncGraphData.nodes.reduce((sum, n) => sum + (n.descriptems?.length ?? 0), 0)
})

function runMenuAction (index: number): void {
  const action = props.menuActions[index]
  isMomentMenuOpen.value = false
  if (action) {
    action[1](props.moment)
  }
}

function onOpenGdcPickerFromMenu (): void {
  isMomentMenuOpen.value = false
  void nextTick(() => {
    bannerRef.value?.openPicker()
  })
}

function openMomentNoteDialog (): void {
  $q.dialog({
    title: t('synchronicSvg.momentNoteDialogTitle'),
    message: t('synchronicSvg.momentNoteDialogPlaceholder'),
    prompt: {
      model: props.moment.note || '',
      type: 'textarea'
    },
    cancel: true
  }).onOk((val: string) => {
    history.beginTransaction(`Update note on ${props.moment.name}`)
    try {
      store.updateMoment(props.moment.id, { note: val ?? '' })
      history.commitTransaction()
      istore.setModified(true)
    } catch (err) {
      if (history.isTransactionOpen) {
        history.rollbackTransaction()
      }
      throw err
    }
  })
}
</script>

<style scoped>
.moment-box-wrapper {
  display: flex;
  flex-direction: column;
  width: 100%;
  flex: 1;
}

.moment-box-wrapper.has-transitional {
  margin-bottom: 20px;
}

.moment-box-wrapper.is-highlighted > .moment-box {
  outline: 5px solid #facc15;
  outline-offset: 2px;
  box-shadow: 0 0 0 8px rgba(250, 204, 21, 0.42), 0 4px 16px rgba(234, 179, 8, 0.32);
  z-index: 10;
}

.moment-box {
  border: 1px solid #808080;
  border-radius: 0 0 4px 4px;
  background-color: #ffffff;
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 64px;
  padding: 4px 6px 6px 6px;
  position: relative;
  transition: box-shadow 0.15s ease;
}

.moment-box:hover {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
}

.moment-box.is-compact-box {
  min-height: 44px;
}

.moment-box.transitional {
  background-color: var(--transitional-color, #bbbbbb) !important;
}

.moment-box.transitional::after {
  content: ' ';
  position: absolute;
  left: calc(50% - 7px);
  top: 100%;
  height: 18px;
  width: 14px;
  background-color: var(--transitional-color, #bbbbbb);
  z-index: 2;
}

/* Stacked/original mode: vertical transitional bar extending below the box (like MomentRepresentation.vue) */
.moment-box.transitional.transitional-bar::after {
  left: calc(50% - var(--transitional-bar-width, 10px) / 2);
  width: var(--transitional-bar-width, 10px);
  height: 80vh;
  pointer-events: none;
}

.moment-header-dropzone {
  display: flex;
  flex-direction: column;
  width: 100%;
  flex: 1;
}

.moment-expansion-body {
  width: 100%;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.moment-expansion-body :deep(.expansion-header) {
  flex-wrap: nowrap;
  align-items: center;
  gap: 4px;
  border-bottom: 1px dotted rgba(0, 0, 0, 0.2);
  padding-bottom: 3px;
  margin-bottom: 4px;
}

.moment-expansion-body :deep(.expansion-body) {
  margin-left: 0;
}

.moment-title-row {
  flex: 1;
  min-width: 0;
  gap: 3px;
}

.moment-name {
  font-weight: 700;
  font-size: 12px;
  color: #111;
}

.moment-d-icon {
  color: #222;
  flex-shrink: 0;
  cursor: pointer;
}

.moment-right-tools {
  gap: 1px;
  flex-shrink: 0;
}

.moment-note-btn.is-empty {
  opacity: 0.3;
}

.moment-note-btn:hover {
  opacity: 1;
}

.moment-note-tooltip {
  font-family: sans-serif;
  margin: 0;
  white-space: pre-wrap;
}

.moment-hover-tool {
  opacity: 0;
  transition: opacity 0.12s ease;
}

.moment-title-row:hover .moment-hover-tool,
.moment-title-row:focus-within .moment-hover-tool,
.moment-right-tools.is-menu-open .moment-hover-tool {
  opacity: 1;
}

.moment-ctx-menu {
  width: 256px;
  background: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  overflow: hidden;
  font-size: 12.5px;
}

.moment-ctx-header {
  padding: 6px 8px 6px 10px;
  background: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
}

.moment-ctx-title {
  font-weight: 700;
  font-size: 12px;
  color: #0f172a;
}

.moment-ctx-list {
  padding: 4px 0;
}

.moment-ctx-avatar {
  min-width: 28px;
}

.moment-descriptems-section {
  font-size: 11px;
  line-height: 1.3;
  margin-bottom: 5px;
}

.min-w-0 {
  min-width: 0;
}

.svg-mini-moment-host {
  margin-top: 3px;
  border-radius: 4px;
}

.svg-mini-moment-host.is-edited .svg-mini-moment-card,
.svg-mini-moment-host.is-edited .svg-mini-compact-bar {
  border-color: #2563eb;
  box-shadow: 0 0 0 1px rgba(37, 99, 235, 0.25);
}

.svg-mini-moment-card {
  border: 1px solid #cbd5e1;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.92);
  padding: 2px 3px 3px 3px;
  cursor: pointer;
}

.svg-mini-moment-card:hover {
  border-color: #60a5fa;
}

.svg-mini-moment-header {
  font-size: 9.5px;
  color: #475569;
  margin-bottom: 2px;
}

.svg-mini-compact-bar {
  border: 1px solid #cbd5e1;
  border-radius: 4px;
  background: rgba(248, 250, 252, 0.9);
  padding: 1px 4px;
  font-size: 10px;
  color: #475569;
}

.svg-mini-moment-toggle {
  cursor: pointer;
  font-weight: 600;
}

.svg-mini-edit-btn {
  min-height: 16px;
  min-width: 16px;
  padding: 0 2px;
}
</style>
