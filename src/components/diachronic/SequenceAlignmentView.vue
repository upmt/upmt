<template>
  <!--
    View 1 — Sequence Alignment:
    - Pivot GDC selector grouped dynamically by hierarchy depth
    - Sticky Delta-t ruler displaying the induced GDC hierarchy per column
    - Synchronized horizontal scroll grid with priority sorting of pivot-matching
      interviews at the top
    - Interactive manual alignment shifts (+ Shift) inserted between moments
    - Uniform compact box sizing when synchronic mini-trees are closed
  -->
  <div class="sequence-alignment-root column fit no-wrap">
    <!-- Top Bar: Title + Interview Filters -->
    <div class="view-header-bar row items-center justify-between q-px-md q-py-xs bg-white">
      <div class="row items-center q-gutter-sm">
        <q-icon name="mdi-align-horizontal-left" color="primary" size="sm" />
        <span class="text-subtitle1 text-weight-bold">
          {{ t('diachronicViews.alignment.title') }}
        </span>
      </div>
      <InterviewFilterBar
        :interviews="interviewSummaries"
        :active-ids="activeInterviewIds"
        @toggle="toggleInterviewFilter"
        @reset="resetInterviewFilters"
      />
    </div>

    <!-- Contextual Controls Toolbar -->
    <div class="view-toolbar row items-center q-px-md q-py-xs q-gutter-sm">
      <div class="row items-center q-gutter-xs">
        <q-icon name="mdi-axis-x-arrow" size="xs" color="grey-8" />
        <span class="text-caption text-weight-bold">
          {{ t('diachronicViews.alignment.pivotLabel') }}
        </span>
        <select v-model="alignmentPivotId" class="upmt-select">
          <option :value="NO_PIVOT_ID">
            {{ t('diachronicViews.alignment.noPivot') }}
          </option>
          <optgroup
            v-for="group in pivotOptionGroups"
            :key="group.depth"
            :label="t('diachronicViews.alignment.levelGroup', { level: group.depth })"
          >
            <option
              v-for="opt in group.options"
              :key="opt.id"
              :value="opt.id"
            >
              {{ opt.label }}
            </option>
          </optgroup>
        </select>
      </div>

      <div class="row items-center q-gutter-xs">
        <span class="text-caption text-weight-bold">
          {{ t('diachronicViews.alignment.colorModeLabel') }}
        </span>
        <q-btn-toggle
          v-model="colorMode"
          dense
          no-caps
          size="sm"
          unelevated
          toggle-color="primary"
          color="white"
          text-color="grey-9"
          :options="colorModeOptions"
        />
      </div>

      <q-btn
        v-if="totalManualGaps > 0"
        dense
        outline
        no-caps
        size="sm"
        color="primary"
        icon="mdi-restore"
        :label="t('diachronicViews.alignment.resetGaps', { count: totalManualGaps })"
        @click="clearAllManualGaps"
      />

      <q-space />

      <div class="row items-center q-gutter-sm">
        <span class="text-caption text-grey-7 gt-sm">
          <q-icon name="mdi-plus-circle-outline" color="primary" size="xs" />
          {{ t('diachronicViews.alignment.gapHint') }}
        </span>
        <q-checkbox
          v-model="showDescriptemsInBoxes"
          dense
          size="xs"
          :label="t('diachronicViews.alignment.showVerbatims')"
        />
        <q-checkbox
          v-model="showSynchronicInBoxes"
          dense
          size="xs"
          :label="t('diachronicViews.alignment.showSynchronic')"
        />
        <q-btn-toggle
          v-if="showSynchronicInBoxes"
          v-model="synchronicNotation"
          dense
          no-caps
          unelevated
          size="xs"
          toggle-color="primary"
          color="white"
          text-color="grey-9"
          :options="[
            { label: t('synchronicSvg.notationUml'), value: 'uml' },
            { label: t('synchronicSvg.notationHistoric'), value: 'historic' }
          ]"
        />
      </div>
    </div>

    <!-- Empty State -->
    <div
      v-if="!alignmentResult.tracks.length"
      class="col flex flex-center text-grey-6 q-pa-xl"
    >
      {{ t('diachronicViews.common.noData') }}
    </div>

    <!-- Shared Synchronized Horizontal Scroller -->
    <div v-else class="alignment-shared-scroller col">
      <div
        class="alignment-locked-grid"
        :class="{
          'compact-sync-grid': !showSynchronicInBoxes,
          'no-verbatims-grid': !showSynchronicInBoxes && !showDescriptemsInBoxes
        }"
      >
        <!-- Sticky Top Delta-t Ruler -->
        <div class="canonical-alignment-band">
          <div class="canonical-cols-track">
            <div class="ruler-gutter-spacer" />
            <template
              v-for="col in alignmentResult.columns"
              :key="`col-hdr-${col.relIndex}`"
            >
              <div
                class="canonical-col-header"
                :class="{
                  'is-pivot-col': col.isPivot,
                  'is-before-pivot': alignmentPivotId !== NO_PIVOT_ID && col.relIndex < 0,
                  'is-after-pivot': alignmentPivotId !== NO_PIVOT_ID && col.relIndex > 0
                }"
              >
                <div class="row items-center justify-between no-wrap q-gutter-xs">
                  <span
                    class="delta-pill"
                    :class="{
                      'is-pivot': col.isPivot,
                      'is-before': alignmentPivotId !== NO_PIVOT_ID && col.relIndex < 0,
                      'is-after': alignmentPivotId !== NO_PIVOT_ID && col.relIndex > 0
                    }"
                  >
                    {{ formatDeltaLabel(col.relIndex, col.isPivot) }}
                  </span>
                  <span class="col-moments-count">
                    {{ t('diachronicViews.common.momentsShort', { count: col.momentsCount }) }}
                  </span>
                </div>

                <!-- Induced Hierarchical Tree of GDCs in this Delta-t Column -->
                <div v-if="col.hierarchyRows.length" class="ruler-tree-list">
                  <div
                    v-for="hRow in col.hierarchyRows"
                    :key="hRow.key"
                    class="ruler-tree-row"
                    :class="{
                      'is-parent': hRow.depth === 0,
                      'is-child': hRow.depth > 0,
                      'is-exact-pivot': hRow.isExactPivot,
                      'is-pivot-descendant': hRow.isPivotDescendant
                    }"
                    :style="{ paddingLeft: `${hRow.depth > 0 ? (hRow.depth - 1) * 12 + 4 : 4}px` }"
                    :title="hRow.isExactPivot ? `${hRow.fullName} — ${t('diachronicViews.alignment.pivotNodeTooltip')}` : hRow.fullName"
                  >
                    <span v-if="hRow.connector" class="tree-branch-glyph">{{ hRow.connector }}</span>
                    <span
                      class="ruler-d-icon"
                      :style="{ backgroundColor: getGdcMeta(hRow.gdcId).badgeBg }"
                    >
                      D
                    </span>
                    <span class="ellipsis">{{ hRow.name }}</span>
                    <span v-if="hRow.isExactPivot" class="pivot-node-tag">
                      {{ t('diachronicViews.alignment.pivotTag') }}
                    </span>
                    <span v-if="hRow.directCount > 0" class="ruler-direct-count">
                      ({{ hRow.directCount }})
                    </span>
                  </div>
                </div>

                <div v-if="col.uncategorizedCount > 0" class="ruler-unassigned-note">
                  {{ col.hierarchyRows.length ? '+ ' : '' }}
                  {{ t('diachronicViews.alignment.unassignedMoments', { count: col.uncategorizedCount }) }}
                </div>
                <div
                  v-if="!col.hierarchyRows.length && col.uncategorizedCount === 0"
                  class="ruler-gap-note"
                >
                  {{ t('diachronicViews.alignment.alignmentGapLabel') }}
                </div>
              </div>
              <div class="ruler-gutter-spacer" />
            </template>
          </div>
        </div>

        <!-- Aligned Interview Tracks -->
        <div
          v-for="track in alignmentResult.tracks"
          :key="track.interview.id"
          class="interview-track-card"
          :class="{ 'no-pivot-track': alignmentPivotId !== NO_PIVOT_ID && !track.hasPivot }"
        >
          <div class="interview-track-header">
            <div class="interview-track-sticky-info">
              <div class="row items-center q-gutter-xs no-wrap">
                <q-icon name="mdi-comment-text-outline" color="primary" size="xs" />
                <router-link
                  class="interview-link text-weight-bold"
                  :to="{ name: 'project', params: { projectId }, query: { tab: track.interview.label } }"
                  :title="t('diachronicViews.common.openInterview')"
                >
                  {{ track.interview.name }}
                </router-link>
                <span v-if="track.interview.participantName" class="text-grey-7">
                  — {{ track.interview.participantName }}
                  <span v-if="track.interview.date">({{ track.interview.date }})</span>
                </span>
                <span class="text-caption text-grey-7 q-ml-xs">
                  • {{ t('diachronicViews.alignment.macroMomentPrefix') }}
                  <strong>{{ track.macroMoment.name }}</strong>
                </span>
              </div>

              <span class="text-caption text-grey-7">
                ({{ t('diachronicViews.common.momentsCount', { count: track.sequenceMoments.length }) }}
                <template v-if="track.manualGapsCount > 0">
                  {{ t('diachronicViews.alignment.gapsSummary', { count: track.manualGapsCount }) }}
                </template>)
              </span>

              <span
                v-if="alignmentPivotId !== NO_PIVOT_ID && track.hasPivot"
                class="pivot-presence-badge has-pivot"
              >
                {{ t('diachronicViews.alignment.hasPivotBadge') }}
              </span>
              <span
                v-else-if="alignmentPivotId !== NO_PIVOT_ID && !track.hasPivot"
                class="pivot-presence-badge missing-pivot"
              >
                {{ t('diachronicViews.alignment.missingPivotBadge') }}
              </span>
            </div>
          </div>

          <div class="interview-track-body">
            <div class="macro-moment-box">
              <div class="macro-moment-header">
                <span>−</span>
                <span class="macro-d-outline">D</span>
                <span>{{ track.macroMoment.name }}</span>
                <span
                  v-if="track.macroMoment.descriptems.length"
                  class="macro-moment-descriptem"
                >
                  ❝ {{ track.macroMoment.descriptems[0]?.text }}
                </span>
              </div>

              <div class="moments-sequence-row">
                <!-- Leading Gutter -->
                <div
                  class="slot-insert-gutter"
                  :class="{ 'is-active-gutter': track.slots[0]?.canInsertBefore !== null }"
                >
                  <button
                    v-if="track.slots[0]?.canInsertBefore"
                    type="button"
                    class="insert-gap-trigger"
                    :title="t('diachronicViews.alignment.insertGapTooltip')"
                    @click="insertManualGap(track.interview.id, track.slots[0].canInsertBefore)"
                  >
                    <span>+</span>
                    <span class="trigger-text">{{ t('diachronicViews.alignment.insertGap') }}</span>
                  </button>
                </div>

                <template v-for="slot in track.slots" :key="slot.key">
                  <div
                    class="upmt-moment-slot"
                    :class="{ 'passive-padding-slot': slot.slotType === 'passive-empty' }"
                  >
                    <!-- Passive Outside-Sequence Padding -->
                    <template v-if="slot.slotType === 'passive-empty'">
                      <span>
                        {{
                          t('diachronicViews.alignment.outsideSequence', {
                            delta: slot.relIndex > 0 ? `+${slot.relIndex}` : `${slot.relIndex}`
                          })
                        }}
                      </span>
                    </template>

                    <!-- Interactive Manual Gap Block -->
                    <template v-else-if="slot.slotType === 'manual-gap' && slot.gapId">
                      <div class="manual-gap-card">
                        <button
                          type="button"
                          class="manual-gap-remove-btn"
                          :title="t('diachronicViews.alignment.removeGapTooltip')"
                          @click="removeManualGap(track.interview.id, slot.gapId)"
                        >
                          ×
                        </button>
                        <q-icon
                          v-if="showSynchronicInBoxes"
                          name="mdi-arrow-expand-horizontal"
                          size="18px"
                          color="blue-grey-7"
                        />
                        <div class="text-weight-bold" style="font-size: 11px;">
                          {{ t('diachronicViews.alignment.alignmentGapLabel') }}
                        </div>
                        <div style="font-size: 10px; color: #64748b;">
                          Δt = {{ slot.relIndex > 0 ? `+${slot.relIndex}` : slot.relIndex }}
                        </div>
                        <button
                          v-if="showSynchronicInBoxes && slot.insertAnchorKey"
                          type="button"
                          class="gap-add-more-btn"
                          @click="insertManualGap(track.interview.id, slot.insertAnchorKey)"
                        >
                          {{ t('diachronicViews.alignment.addAnotherGap') }}
                        </button>
                      </div>
                    </template>

                    <!-- Specific Moment Box -->
                    <AlignmentMomentCard
                      v-else-if="slot.slotType === 'moment' && slot.moment"
                      :moment="slot.moment"
                      :gdc-meta="getGdcMeta(slot.moment.gdc?.id)"
                      :gdc-roots="gdcRoots"
                      :gdc-map="gdcMap"
                      :is-pivot-match="slot.isPivotMatch"
                      :color-mode="colorMode"
                      :show-descriptems="showDescriptemsInBoxes"
                      :show-synchronic="showSynchronicInBoxes"
                      :sync-graph-data="syncGraphsByMomentId[slot.moment.id] ?? null"
                      :sync-graphs-by-moment="syncGraphsByMomentId"
                      :synchronic-notation="synchronicNotation"
                      :highlighted-gdc-id="highlightedGdcId"
                      @toggle-synchronic="showSynchronicInBoxes = $event"
                      @drop-gdc="onDropGdcOnMoment"
                      @remove-gdc="onRemoveGdcFromMoment"
                      @select-gdc="onSelectGdcFromMenu"
                      @create-root-gdc="onCreateRootGdcForMoment"
                    />
                  </div>

                  <!-- Trailing Gutter after Slot -->
                  <div
                    class="slot-insert-gutter"
                    :class="{ 'is-active-gutter': slot.canInsertAfter !== null }"
                  >
                    <button
                      v-if="slot.canInsertAfter"
                      type="button"
                      class="insert-gap-trigger"
                      :title="t('diachronicViews.alignment.insertGapTooltip')"
                      @click="insertManualGap(track.interview.id, slot.canInsertAfter)"
                    >
                      <span>+</span>
                      <span class="trigger-text">{{ t('diachronicViews.alignment.insertGap') }}</span>
                    </button>
                  </div>
                </template>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, reactive, ref, toRef } from 'vue'
import { useQuasar } from 'quasar'
import { useProjectStore } from 'stores/projectStore'
import { useHistory } from 'stores/plugins/piniaHistory'
import { useDiachronicI18n } from 'src/composables/useDiachronicI18n'
import { useDiachronicHighlight } from 'src/composables/useDiachronicHighlight'
import { useDiachronicMutations } from 'src/composables/useDiachronicMutations'
import { useDiachronicProjectData } from 'src/composables/useDiachronicProjectData'
import { buildPivotOptionGroups } from 'src/utils/diachronic/gdcTree'
import {
  NO_PIVOT_ID,
  computeSequenceAlignment,
  countTotalManualGaps
} from 'src/utils/diachronic/sequenceAlignment'
import type { ManualGapsByInterview, ParsedMoment } from 'src/utils/diachronic/types'
import { buildGraphFromSpecificModel } from 'src/utils/synchronicGraph/adapters'
import type { SynchronicGraphData, SynchronicNotation } from 'src/utils/synchronicGraph/types'
import AlignmentMomentCard from './AlignmentMomentCard.vue'
import InterviewFilterBar from './InterviewFilterBar.vue'

defineOptions({
  name: 'SequenceAlignmentView'
})

const props = defineProps<{
  /** Active μPMT project identifier. */
  projectId: string
}>()

const $q = useQuasar()
const store = useProjectStore()
const history = useHistory()
const { t } = useDiachronicI18n()
const { highlightedGdcId, clearHighlightedGdc } = useDiachronicHighlight()
const {
  assignGdcToMoment,
  removeGdcFromMoment,
  replaceMomentGdc,
  createAndAssignRootGdc
} = useDiachronicMutations()

const {
  gdcMap,
  gdcRoots,
  getGdcMeta,
  parsedInterviews,
  activeInterviewIds,
  activeParsedInterviews,
  toggleInterviewFilter,
  resetInterviewFilters
} = useDiachronicProjectData(toRef(props, 'projectId'))

const alignmentPivotId = ref<string>(NO_PIVOT_ID)
const colorMode = ref<'gdc' | 'moment'>('gdc')
const showDescriptemsInBoxes = ref(true)
const showSynchronicInBoxes = ref(true)
const synchronicNotation = ref<SynchronicNotation>('uml')

const syncGraphsByMomentId = computed<Record<string, SynchronicGraphData>>(() => {
  const genericGraphs = store.getGenericSynchronicGraphs(props.projectId)
  const allSscs = store.getSpecificSynchronicCategoriesByProject(props.projectId)
  const categoriesById = Object.fromEntries(allSscs.map((c) => [c.id, c]))
  const models = store.getSpecificSynchronicModels(props.projectId)
  const result: Record<string, SynchronicGraphData> = {}
  for (const model of models) {
    if (!model.momentId || !model.categories?.length) continue
    result[model.momentId] = buildGraphFromSpecificModel(model, {
      title: model.moment?.name || model.name || model.id,
      genericGraphs,
      categoriesById
    })
  }
  return result
})

const manualGapsByInterview = reactive<ManualGapsByInterview>({})
let gapIdSeq = 1

const interviewSummaries = computed(() =>
  parsedInterviews.value.map((pi) => pi.interview)
)

const pivotOptionGroups = computed(() => buildPivotOptionGroups(gdcRoots.value))

const colorModeOptions = computed(() => [
  { label: t('diachronicViews.alignment.colorByGdc'), value: 'gdc' },
  { label: t('diachronicViews.alignment.colorByMoment'), value: 'moment' }
])

const totalManualGaps = computed(() => countTotalManualGaps(manualGapsByInterview))

const alignmentResult = computed(() =>
  computeSequenceAlignment(
    activeParsedInterviews.value,
    alignmentPivotId.value,
    manualGapsByInterview,
    gdcRoots.value,
    gdcMap.value
  )
)

/**
 * Format the relative time column pill according to whether a pivot is active.
 */
function formatDeltaLabel (relIndex: number, isPivot: boolean): string {
  if (alignmentPivotId.value === NO_PIVOT_ID) {
    return t('diachronicViews.alignment.deltaStart', { delta: relIndex })
  }
  if (isPivot) {
    return t('diachronicViews.alignment.deltaPivot')
  }
  if (relIndex < 0) {
    return t('diachronicViews.alignment.deltaBefore', { delta: relIndex })
  }
  return t('diachronicViews.alignment.deltaAfter', { delta: relIndex })
}

/**
 * Insert a manual alignment shift before a specific moment (or at `'END'`).
 */
function insertManualGap (interviewId: string, anchorKey: string): void {
  if (!anchorKey) return
  if (!manualGapsByInterview[interviewId]) {
    manualGapsByInterview[interviewId] = {}
  }
  const intMap = manualGapsByInterview[interviewId]
  if (!intMap[anchorKey]) {
    intMap[anchorKey] = []
  }
  intMap[anchorKey].push(`manual_gap_${gapIdSeq++}`)
}

/**
 * Remove a specific manual alignment shift from an interview track.
 */
function removeManualGap (interviewId: string, gapId: string): void {
  const intMap = manualGapsByInterview[interviewId]
  if (!intMap) return
  for (const anchorKey of Object.keys(intMap)) {
    const arr = intMap[anchorKey]
    if (!arr) continue
    const idx = arr.indexOf(gapId)
    if (idx > -1) {
      arr.splice(idx, 1)
      return
    }
  }
}

/**
 * Remove all manual alignment shifts across all interviews.
 */
function clearAllManualGaps (): void {
  for (const k of Object.keys(manualGapsByInterview)) {
    delete manualGapsByInterview[k]
  }
}

/**
 * Handle dropping a Generic Diachronic Category from the left sidebar onto a
 * moment card. Associates immediately if the moment has no GDC; asks for
 * confirmation before atomically replacing when the moment already has a
 * different GDC. All mutations are recorded in μPMT's Undo / Redo history.
 */
function onDropGdcOnMoment (moment: ParsedMoment, categoryId: string): void {
  const targetGdc = gdcMap.value[categoryId]
  if (!targetGdc) return

  if (!moment.gdc) {
    assignGdcToMoment(categoryId, moment.id)
    $q.notify({
      type: 'positive',
      message: t('diachronicViews.alignment.gdcAssignedNotify', {
        category: targetGdc.name,
        moment: moment.name
      }),
      timeout: 2200
    })
    return
  }

  if (moment.gdc.id === categoryId) {
    return
  }

  const currentGdc = moment.gdc
  $q.dialog({
    title: t('diachronicViews.alignment.replaceGdcTitle'),
    message: t('diachronicViews.alignment.replaceGdcMessage', {
      moment: moment.name,
      current: currentGdc.fullName,
      next: targetGdc.fullName
    }),
    cancel: true,
    persistent: true
  }).onOk(() => {
    const rawMoment = store.getMoment(moment.id)
    const existingIds = rawMoment?.genericdiachroniccategories?.length
      ? rawMoment.genericdiachroniccategories.map((g) => g.id)
      : [currentGdc.id]
    replaceMomentGdc(existingIds, categoryId, moment.id, moment.name, targetGdc.name)
    $q.notify({
      type: 'positive',
      message: t('diachronicViews.alignment.gdcReplacedNotify', {
        moment: moment.name,
        category: targetGdc.name
      }),
      timeout: 2200
    })
  })
}

/**
 * Remove the Generic Diachronic Category currently associated with a moment.
 * Recorded in μPMT's native Undo / Redo history.
 */
function onRemoveGdcFromMoment (moment: ParsedMoment): void {
  if (!moment.gdc) return
  const removedName = moment.gdc.name
  removeGdcFromMoment(moment.gdc.id, moment.id)
  $q.notify({
    type: 'info',
    message: t('diachronicViews.alignment.gdcRemovedNotify', {
      category: removedName,
      moment: moment.name
    }),
    timeout: 2200
  })
}

/**
 * Assign or replace a moment's GDC directly from the hierarchical banner menu.
 */
function onSelectGdcFromMenu (moment: ParsedMoment, categoryId: string): void {
  const targetGdc = gdcMap.value[categoryId]
  if (!targetGdc) return
  if (moment.gdc?.id === categoryId) return

  if (!moment.gdc) {
    assignGdcToMoment(categoryId, moment.id)
    $q.notify({
      type: 'positive',
      message: t('diachronicViews.alignment.gdcAssignedNotify', {
        category: targetGdc.name,
        moment: moment.name
      }),
      timeout: 2200
    })
    return
  }

  const rawMoment = store.getMoment(moment.id)
  const existingIds = rawMoment?.genericdiachroniccategories?.length
    ? rawMoment.genericdiachroniccategories.map((g) => g.id)
    : [moment.gdc.id]
  replaceMomentGdc(existingIds, categoryId, moment.id, moment.name, targetGdc.name)
  $q.notify({
    type: 'positive',
    message: t('diachronicViews.alignment.gdcReplacedNotify', {
      moment: moment.name,
      category: targetGdc.name
    }),
    timeout: 2200
  })
}

/**
 * Prompt for a new root GDC name under Model and atomically create & assign it.
 */
function onCreateRootGdcForMoment (moment: ParsedMoment): void {
  $q.dialog({
    title: t('diachronicViews.alignment.createNewRootGdcTitle'),
    message: t('diachronicViews.alignment.createNewRootGdcMessage'),
    prompt: {
      model: '',
      type: 'text'
    },
    cancel: true,
    persistent: true
  }).onOk((newName: string) => {
    const trimmed = (newName || '').trim()
    if (!trimmed) return
    const rawMoment = store.getMoment(moment.id)
    const existingIds = rawMoment?.genericdiachroniccategories?.length
      ? rawMoment.genericdiachroniccategories.map((g) => g.id)
      : []
    const createdId = createAndAssignRootGdc(
      trimmed,
      props.projectId,
      moment.id,
      moment.name,
      existingIds
    )
    if (createdId) {
      $q.notify({
        type: 'positive',
        message: t('diachronicViews.alignment.gdcCreatedAndAssignedNotify', {
          category: trimmed,
          moment: moment.name
        }),
        timeout: 2200
      })
    }
  })
}

/**
 * Support standard Undo (Ctrl/Cmd+Z) and Redo (Ctrl/Cmd+Shift+Z or Ctrl+Y)
 * keyboard shortcuts when focus is not inside an editable input.
 */
function onKeydownUndoRedo (event: KeyboardEvent): void {
  const target = event.target as HTMLElement | null
  if (
    target &&
    (target.tagName === 'INPUT' ||
      target.tagName === 'TEXTAREA' ||
      target.isContentEditable)
  ) {
    return
  }
  const mod = event.metaKey || event.ctrlKey
  if (!mod) return
  const key = event.key.toLowerCase()
  if (key === 'z' && !event.shiftKey) {
    if (history.canUndo) {
      event.preventDefault()
      history.undo()
    }
  } else if ((key === 'z' && event.shiftKey) || (key === 'y' && !event.metaKey)) {
    if (history.canRedo) {
      event.preventDefault()
      history.redo()
    }
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeydownUndoRedo)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeydownUndoRedo)
  clearHighlightedGdc()
})
</script>

<style scoped>
.sequence-alignment-root {
  --align-col-width: 222px;
  --align-gutter-width: 16px;
  background-color: #fafafa;
  height: calc(100vh - 50px);
  overflow: hidden;
}

.view-header-bar {
  border-bottom: 1px solid #dcdcdc;
  min-height: 42px;
}

.view-toolbar {
  background: #f5f7fa;
  border-bottom: 1px solid #e2e8f0;
  min-height: 40px;
}

.upmt-select {
  font-family: inherit;
  font-size: 12.5px;
  padding: 4px 8px;
  border: 1px solid #b0bec5;
  border-radius: 4px;
  background: #fff;
  color: #111;
  cursor: pointer;
  max-width: 300px;
}

.alignment-shared-scroller {
  overflow: auto;
  padding: 0 14px 18px 14px;
  position: relative;
}

.alignment-locked-grid {
  display: inline-flex;
  flex-direction: column;
  min-width: max-content;
  padding-bottom: 8px;
}

.canonical-alignment-band {
  position: sticky;
  top: 0;
  z-index: 30;
  background: #eef4fb;
  border: 1px solid #b6d4fe;
  border-top: none;
  border-radius: 0 0 5px 5px;
  padding: 8px 11px;
  margin-bottom: 12px;
  box-shadow: 0 2px 6px rgba(13, 71, 161, 0.08);
}

.canonical-cols-track {
  display: flex;
  flex-direction: row;
  align-items: stretch;
}

.ruler-gutter-spacer {
  width: var(--align-gutter-width);
  min-width: var(--align-gutter-width);
  max-width: var(--align-gutter-width);
  flex-shrink: 0;
}

.canonical-col-header {
  width: var(--align-col-width);
  min-width: var(--align-col-width);
  max-width: var(--align-col-width);
  padding: 6px 8px;
  border-radius: 5px;
  background: #fff;
  border: 1px solid #cfd8dc;
  font-size: 11.5px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex-shrink: 0;
}

.canonical-col-header.is-before-pivot {
  border-top: 3px solid #64748b;
  background: #fafcfe;
}

.canonical-col-header.is-after-pivot {
  border-top: 3px solid #0284c7;
  background: #fafcfe;
}

.canonical-col-header.is-pivot-col {
  background: linear-gradient(180deg, #dbeafe 0%, #eff6ff 100%);
  border: 2.5px solid #0d47a1;
  box-shadow: 0 3px 12px rgba(13, 71, 161, 0.24);
}

.delta-pill {
  display: inline-flex;
  align-items: center;
  font-weight: 700;
  font-size: 11px;
  padding: 2px 7px;
  border-radius: 10px;
  background: #f1f5f9;
  color: #334155;
  border: 1px solid #cbd5e1;
}

.delta-pill.is-pivot {
  background: #0d47a1;
  color: #fff;
  border-color: #0d47a1;
}

.delta-pill.is-after {
  background: #e0f2fe;
  color: #0369a1;
  border-color: #7dd3fc;
}

.col-moments-count {
  font-size: 10.5px;
  color: #475569;
  font-weight: 600;
}

.ruler-tree-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin-top: 2px;
}

.ruler-tree-row {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  line-height: 1.25;
  padding: 2px 5px;
  border-radius: 3px;
  white-space: nowrap;
  overflow: hidden;
  border: 1px solid transparent;
}

.ruler-tree-row.is-parent {
  font-weight: 700;
  color: #1e293b;
  background: rgba(241, 245, 249, 0.9);
  border-color: #e2e8f0;
}

.ruler-tree-row.is-child {
  font-weight: 600;
  color: #0f172a;
}

.ruler-tree-row.is-exact-pivot {
  background: #fef08a !important;
  border: 1.5px solid #d97706 !important;
  color: #78350f !important;
  font-weight: 800 !important;
}

.ruler-tree-row.is-pivot-descendant {
  background: rgba(254, 240, 138, 0.38);
  border-left: 3px solid #d97706;
  font-weight: 700;
}

.ruler-d-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 12px;
  height: 12px;
  font-size: 8.5px;
  font-weight: 700;
  border-radius: 2px;
  color: #fff;
  flex-shrink: 0;
}

.pivot-node-tag {
  background: #b45309;
  color: #fff;
  font-size: 9px;
  font-weight: 800;
  padding: 0 4px;
  border-radius: 3px;
  flex-shrink: 0;
}

.tree-branch-glyph {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  color: #64748b;
  font-size: 11px;
  flex-shrink: 0;
}

.ruler-direct-count {
  margin-left: auto;
  font-size: 10px;
  color: #334155;
  font-weight: 700;
}

.ruler-unassigned-note {
  font-size: 10.5px;
  color: #64748b;
  font-style: italic;
}

.ruler-gap-note {
  font-size: 10.5px;
  color: #94a3b8;
  font-style: italic;
}

.interview-track-card {
  background: #fff;
  border: 1px solid #dcdcdc;
  border-radius: 4px;
  margin-bottom: 12px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
  width: 100%;
}

.interview-track-card.no-pivot-track {
  border-style: dashed;
  border-color: #cbd5e1;
  background: #fcfdfe;
}

.interview-track-header {
  background: #f2f4f7;
  border-bottom: 1px solid #e0e0e0;
  padding: 5px 12px;
}

.interview-track-sticky-info {
  position: sticky;
  left: 12px;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.interview-link {
  color: #0d47a1;
  text-decoration: none;
}

.interview-link:hover {
  text-decoration: underline;
}

.pivot-presence-badge {
  display: inline-flex;
  align-items: center;
  font-size: 11px;
  font-weight: 700;
  padding: 1px 8px;
  border-radius: 10px;
}

.pivot-presence-badge.has-pivot {
  background: #dbeafe;
  color: #0d47a1;
  border: 1px solid #93c5fd;
}

.pivot-presence-badge.missing-pivot {
  background: #fef3c7;
  color: #92400e;
  border: 1px solid #fcd34d;
}

.interview-track-body {
  padding: 5px 5px 18px 5px;
}

.macro-moment-box {
  border: 1px solid #9e9e9e;
  background: #fafafa;
  padding: 5px;
}

.macro-moment-header {
  display: flex;
  align-items: center;
  gap: 5px;
  font-weight: 700;
  font-size: 12px;
  margin-bottom: 6px;
  padding-bottom: 4px;
  border-bottom: 1px dotted #bdbdbd;
}

.macro-d-outline {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 14px;
  height: 14px;
  font-size: 9.5px;
  border: 1.5px solid #222;
  background: #fff;
  border-radius: 2px;
}

.macro-moment-descriptem {
  font-weight: 400;
  font-style: italic;
  color: #475569;
  font-size: 11px;
  margin-left: 6px;
}

.moments-sequence-row {
  display: flex;
  flex-direction: row;
  align-items: stretch;
}

.slot-insert-gutter {
  width: var(--align-gutter-width);
  min-width: var(--align-gutter-width);
  max-width: var(--align-gutter-width);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  flex-shrink: 0;
}

.insert-gap-trigger {
  position: relative;
  z-index: 6;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 3px;
  width: 16px;
  height: 24px;
  border-radius: 10px;
  border: 1px solid #b0bec5;
  background: #f8fafc;
  color: #475569;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  padding: 0;
  transition: all 0.14s ease;
  white-space: nowrap;
}

.insert-gap-trigger .trigger-text {
  display: none;
  font-size: 10.5px;
}

.slot-insert-gutter.is-active-gutter:hover .insert-gap-trigger,
.insert-gap-trigger:focus {
  width: auto;
  padding: 0 8px;
  background: #1976d2;
  border-color: #0d47a1;
  color: #fff;
}

.slot-insert-gutter.is-active-gutter:hover .insert-gap-trigger .trigger-text,
.insert-gap-trigger:focus .trigger-text {
  display: inline;
}

.upmt-moment-slot {
  width: var(--align-col-width);
  min-width: var(--align-col-width);
  max-width: var(--align-col-width);
  display: flex;
  flex-direction: column;
  position: relative;
  flex-shrink: 0;
}

.upmt-moment-slot.passive-padding-slot {
  min-height: 110px;
  border: 1px dashed #e2e8f0;
  border-radius: 4px;
  background: repeating-linear-gradient(
    -45deg,
    rgba(248, 250, 252, 0.5),
    rgba(248, 250, 252, 0.5) 8px,
    rgba(255, 255, 255, 0.7) 8px,
    rgba(255, 255, 255, 0.7) 16px
  );
  display: flex;
  align-items: center;
  justify-content: center;
  color: #94a3b8;
  font-size: 11px;
  font-style: italic;
  text-align: center;
  padding: 8px;
}

.manual-gap-card {
  flex: 1;
  min-height: 115px;
  border: 1.5px dashed #64748b;
  border-radius: 4px;
  background: repeating-linear-gradient(
    -45deg,
    #f1f5f9,
    #f1f5f9 8px,
    #f8fafc 8px,
    #f8fafc 16px
  );
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 8px;
  position: relative;
  color: #334155;
  gap: 5px;
}

.manual-gap-remove-btn {
  position: absolute;
  top: 4px;
  right: 4px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  border: 1px solid #94a3b8;
  background: #fff;
  color: #b91c1c;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
}

.gap-add-more-btn {
  font-size: 10.5px;
  padding: 2px 7px;
  border: 1px solid #94a3b8;
  border-radius: 4px;
  background: #fff;
  cursor: pointer;
}

/* Uniform compact box sizing when synchronic mini-trees are closed */
.alignment-locked-grid.compact-sync-grid .interview-track-card {
  margin-bottom: 8px;
}

.alignment-locked-grid.compact-sync-grid .interview-track-body {
  padding: 5px 5px 12px 5px;
}

.alignment-locked-grid.compact-sync-grid .upmt-moment-slot {
  height: auto;
  min-height: 92px;
}

.alignment-locked-grid.compact-sync-grid.no-verbatims-grid .upmt-moment-slot {
  height: auto;
  min-height: 60px;
}

.alignment-locked-grid.compact-sync-grid .upmt-moment-slot.passive-padding-slot {
  height: auto;
  min-height: 92px;
  padding: 4px 6px;
}

.alignment-locked-grid.compact-sync-grid.no-verbatims-grid .upmt-moment-slot.passive-padding-slot {
  height: auto;
  min-height: 60px;
}

.alignment-locked-grid.compact-sync-grid .manual-gap-card {
  min-height: 0;
  height: 100%;
  padding: 4px 6px;
  gap: 2px;
}

.alignment-locked-grid.compact-sync-grid :deep(.upmt-moment) {
  min-height: 0;
  padding: 2px 5px 4px 5px;
}

.alignment-locked-grid.compact-sync-grid :deep(.upmt-moment-header) {
  padding: 1px 2px 2px 2px;
  margin-bottom: 2px;
  font-size: 11.5px;
}

.alignment-locked-grid.compact-sync-grid :deep(.descriptem-line) {
  padding: 1px 4px;
  font-size: 10.5px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>
