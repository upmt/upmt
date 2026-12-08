<template>
  <!--
    View 3 — Diachronic × Synchronic Matrix:
    - Columns: Generic Diachronic Categories in natural tree pre-order (selectable
      hierarchy depth, contiguous parent group headers, manual drag-and-drop &
      arrow reordering, plus Unassigned column and row totals)
    - Rows: Foldable Generic Synchronic hierarchy with explicit cell summaries of
      masked descendant subcategories whenever a parent row is folded
    - Smooth CSS-variable zoom (buttons + mouse wheel) preserving readable sticky headers
  -->
  <div class="matrix-view-root column fit no-wrap">
    <!-- Top Bar: Title + Interview Filters -->
    <div class="view-header-bar row items-center justify-between q-px-md q-py-xs bg-white">
      <div class="row items-center q-gutter-sm">
        <q-icon name="mdi-grid" color="primary" size="sm" />
        <span class="text-subtitle1 text-weight-bold">
          {{ t('diachronicViews.matrix.title') }}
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
      <!-- Diachronic Column Depth -->
      <div class="row items-center q-gutter-xs">
        <q-icon name="mdi-table-column" size="xs" color="grey-8" />
        <span class="text-caption text-weight-bold">
          {{ t('diachronicViews.matrix.diachronicColsLabel') }}
        </span>
        <q-btn
          v-for="lvl in gdcDepthLevels"
          :key="`gdc-lvl-${lvl}`"
          dense
          no-caps
          size="xs"
          :unelevated="matrixHierarchyLevel === lvl"
          :outline="matrixHierarchyLevel !== lvl"
          :color="matrixHierarchyLevel === lvl ? 'primary' : 'grey-8'"
          :label="t('diachronicViews.common.level', { level: lvl })"
          @click="setMatrixLevel(lvl)"
        />
      </div>

      <!-- Synchronic Row Depth -->
      <div class="row items-center q-gutter-xs">
        <q-icon name="mdi-file-tree" size="xs" color="grey-8" />
        <span class="text-caption text-weight-bold">
          {{ t('diachronicViews.matrix.synchronicRowsLabel') }}
        </span>
        <q-btn
          v-for="lvl in syncDepthLevels"
          :key="`sync-lvl-${lvl}`"
          dense
          no-caps
          size="xs"
          :unelevated="currentSyncLevel === lvl"
          :outline="currentSyncLevel !== lvl"
          :color="currentSyncLevel === lvl ? 'primary' : 'grey-8'"
          :label="formatSyncLevelLabel(lvl)"
          @click="setSyncHierarchyLevel(lvl)"
        />
      </div>

      <!-- Smooth Zoom Controls -->
      <div class="row items-center q-gutter-xs">
        <q-icon name="mdi-magnify" size="xs" color="grey-8" />
        <span class="text-caption text-weight-bold">
          {{ t('diachronicViews.matrix.zoomLabel') }}
        </span>
        <div
          class="zoom-controls-pill"
          :title="t('diachronicViews.matrix.zoomTooltip')"
        >
          <button
            type="button"
            class="zoom-step-btn"
            :disabled="matrixZoom <= 0.55"
            :title="t('diachronicViews.matrix.zoomOutTooltip')"
            @click="adjustMatrixZoom(-0.15)"
          >
            −
          </button>
          <span
            class="zoom-pct-display"
            :title="t('diachronicViews.matrix.zoomResetTooltip')"
            @click="resetMatrixZoom"
          >
            {{ Math.round(matrixZoom * 100) }}%
          </span>
          <button
            type="button"
            class="zoom-step-btn"
            :disabled="matrixZoom >= 1.6"
            :title="t('diachronicViews.matrix.zoomInTooltip')"
            @click="adjustMatrixZoom(0.15)"
          >
            +
          </button>
        </div>
        <q-btn
          v-if="Math.abs(matrixZoom - 1) > 0.01"
          dense
          flat
          no-caps
          size="xs"
          color="primary"
          :label="t('diachronicViews.matrix.resetZoom')"
          @click="resetMatrixZoom"
        />
      </div>

      <q-btn
        v-if="isMatrixOrderCustomized"
        dense
        outline
        no-caps
        size="xs"
        color="primary"
        icon="mdi-restore"
        :label="t('diachronicViews.matrix.resetOrder')"
        @click="resetMatrixColumnOrder"
      />

      <q-btn
        dense
        outline
        no-caps
        size="xs"
        color="grey-8"
        icon="mdi-download"
        :label="t('diachronicViews.common.exportCsv')"
        :disable="!visibleRows.length"
        @click="exportMatrixCsv"
      />

      <q-space />

      <q-checkbox
        v-model="inheritParentGdcInMatrix"
        dense
        size="xs"
        :label="t('diachronicViews.matrix.inheritedSubmoments')"
      >
        <q-tooltip>{{ t('diachronicViews.matrix.inheritedSubmomentsTooltip') }}</q-tooltip>
      </q-checkbox>
    </div>

    <!-- Empty State -->
    <div
      v-if="!visibleRows.length"
      class="col flex flex-center text-grey-6 q-pa-xl"
    >
      {{
        genericSynchronicTree.length
          ? t('diachronicViews.common.noData')
          : t('diachronicViews.matrix.noSynchronicModel')
      }}
    </div>

    <!-- Zoomable Sticky-Header Matrix Table -->
    <div v-else class="col matrix-canvas q-pa-sm">
      <div class="matrix-card" @wheel.prevent="onMatrixWheel($event)">
        <table class="upmt-matrix-table" :style="{ '--mz': matrixZoom }">
          <thead class="sticky-matrix-thead">
            <!-- Row 1: Parent Category Group Headers -->
            <tr>
              <th class="matrix-corner-th" rowspan="2">
                <div class="text-weight-bold">
                  {{ t('diachronicViews.matrix.cornerTitle') }}
                </div>
                <div class="corner-hint">
                  {{ t('diachronicViews.matrix.cornerHint', { zoom: Math.round(matrixZoom * 100) }) }}
                </div>
              </th>

              <th
                v-for="(grp, gIdx) in headerGroups"
                :key="grp.key"
                :colspan="grp.colspan"
                class="matrix-group-th"
                :class="{ 'drag-over': dragOverGroupIdx === gIdx }"
                :style="{
                  backgroundColor: grp.meta.bg,
                  color: grp.meta.text,
                  borderBottom: `2px solid ${grp.meta.border}`
                }"
                draggable="true"
                :title="t('diachronicViews.matrix.dragGroupTooltip')"
                @dragstart="onGroupDragStart(gIdx, $event)"
                @dragover.prevent="dragOverGroupIdx = gIdx"
                @dragleave="dragOverGroupIdx = null"
                @drop="onGroupDrop(gIdx)"
                @dragend="clearDragState"
              >
                <div class="col-header-controls">
                  <button
                    type="button"
                    class="col-move-btn"
                    :disabled="gIdx === 0"
                    :title="t('diachronicViews.matrix.moveGroupLeft')"
                    @click.stop="moveMatrixGroup(gIdx, -1)"
                  >
                    ◀
                  </button>
                  <div class="row items-center justify-center no-wrap q-gutter-xs text-weight-bold">
                    <span
                      v-if="grp.gdcId"
                      class="d-box-icon"
                      :style="{ backgroundColor: grp.meta.badgeBg }"
                    >
                      D
                    </span>
                    <q-icon v-else name="mdi-folder-outline" size="14px" />
                    <span>{{ grp.label }}</span>
                  </div>
                  <button
                    type="button"
                    class="col-move-btn"
                    :disabled="gIdx === headerGroups.length - 1"
                    :title="t('diachronicViews.matrix.moveGroupRight')"
                    @click.stop="moveMatrixGroup(gIdx, 1)"
                  >
                    ▶
                  </button>
                </div>
              </th>

              <th rowspan="2" class="unassigned-col-th">
                <div>{{ t('diachronicViews.matrix.unassignedColTitle') }}</div>
                <small class="unassigned-col-sub">
                  {{ t('diachronicViews.matrix.unassignedColSub') }}
                </small>
              </th>
              <th rowspan="2" class="total-col-th">
                {{ t('diachronicViews.matrix.totalColTitle') }}
              </th>
            </tr>

            <!-- Row 2: Individual Reorderable Diachronic Category Columns -->
            <tr>
              <th
                v-for="(col, colIdx) in orderedColumns"
                :key="col.colKey"
                class="matrix-col-th"
                :class="{ 'drag-over': dragOverColIdx === colIdx }"
                :style="{ backgroundColor: getGdcMeta(col.gdcId).bg }"
                draggable="true"
                :title="t('diachronicViews.matrix.dragColTooltip')"
                @dragstart="onColDragStart(colIdx, $event)"
                @dragover.prevent="dragOverColIdx = colIdx"
                @dragleave="dragOverColIdx = null"
                @drop="onColDrop(colIdx)"
                @dragend="clearDragState"
              >
                <div class="col-header-controls">
                  <button
                    type="button"
                    class="col-move-btn"
                    :disabled="colIdx === 0"
                    :title="t('diachronicViews.matrix.moveColLeft')"
                    @click.stop="moveMatrixColumn(colIdx, -1)"
                  >
                    ◀
                  </button>
                  <div class="row items-center justify-center no-wrap q-gutter-xs text-weight-bold">
                    <span
                      class="d-box-icon"
                      :style="{ backgroundColor: getGdcMeta(col.gdcId).badgeBg }"
                    >
                      D
                    </span>
                    <span>{{ col.label }}</span>
                  </div>
                  <button
                    type="button"
                    class="col-move-btn"
                    :disabled="colIdx === orderedColumns.length - 1"
                    :title="t('diachronicViews.matrix.moveColRight')"
                    @click.stop="moveMatrixColumn(colIdx, 1)"
                  >
                    ▶
                  </button>
                </div>
                <div class="col-moments-sub">
                  {{ t('diachronicViews.common.momentsCount', { count: getColMomentCount(col) }) }}
                </div>
              </th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="row in visibleRows" :key="row.name">
              <!-- Sticky Left Synchronic Tree Row Header -->
              <td
                class="matrix-row-header"
                :style="{
                  paddingLeft: `calc(${row.depth * 16 + 8}px * var(--mz))`,
                  fontWeight: row.depth < 2 ? '700' : '400',
                  backgroundColor: row.isFoldedParent ? '#fffbeb' : row.depth === 0 ? '#f8fafc' : '#fff'
                }"
                @click="row.hasChildren ? toggleSyncRowExpand(row.name) : undefined"
              >
                <div class="row items-center no-wrap q-gutter-xs">
                  <span v-if="row.depth > 0" class="text-grey-6">└</span>
                  <button
                    v-if="row.hasChildren"
                    type="button"
                    class="sync-fold-btn"
                    @click.stop="toggleSyncRowExpand(row.name)"
                  >
                    {{ row.isExpanded ? '−' : '+' }}
                  </button>
                  <span v-else class="sync-leaf-spacer" />
                  <span class="s-box-icon">S</span>
                  <span v-if="row.abstractionType === 'aggregation'" title="Aggregation">◊</span>
                  <span v-if="row.abstractionType === 'specialization'" title="Specialization">△</span>
                  <span>{{ row.name }}</span>
                  <span v-if="row.isFoldedParent" class="row-folded-pill">
                    {{ t('diachronicViews.matrix.foldedNodesBadge', { count: row.totalDescendantNodesCount }) }}
                  </span>
                </div>
              </td>

              <!-- Diachronic Column Cells -->
              <td
                v-for="col in orderedColumns"
                :key="`${row.name}__${col.colKey}`"
                class="matrix-cell"
                :class="{
                  'is-folded-cell': row.isFoldedParent && getFoldedInfo(row, col.colKey).hiddenLeafOccurrences > 0,
                  'selected-cell': pinnedCell?.rowName === row.name && pinnedCell?.colKey === col.colKey
                }"
                :style="getCellStyle(row, col.colKey, col.gdcId)"
                @mouseenter="onHoverCell(row, col.colKey, col.label, $event)"
                @mousemove="moveTooltip($event)"
                @mouseleave="hideTooltip"
                @click="onClickCell(row, col.colKey, col.label)"
              >
                <template v-if="row.isFoldedParent">
                  <template v-if="getFoldedInfo(row, col.colKey).hiddenLeafOccurrences > 0">
                    <div>
                      <span class="cell-count-badge">
                        {{ t('diachronicViews.matrix.foldedOccBadge', { count: getFoldedInfo(row, col.colKey).hiddenLeafOccurrences }) }}
                      </span>
                    </div>
                    <div class="folded-loss-badge">
                      {{
                        t('diachronicViews.matrix.foldedMaskedBadge', {
                          active: getFoldedInfo(row, col.colKey).activeLeavesCount,
                          total: row.totalDescendantLeavesCount
                        })
                      }}
                    </div>
                    <div class="folded-subcats-preview">
                      {{ getFoldedInfo(row, col.colKey).summaryNames }}
                    </div>
                    <div class="cell-interview-tags">
                      <span
                        v-for="intLabel in getFoldedInfo(row, col.colKey).interviews"
                        :key="intLabel"
                        class="mini-int-tag"
                      >
                        {{ intLabel }}
                      </span>
                    </div>
                  </template>
                  <template v-else>
                    <span class="empty-cell-dash">
                      — <small>(0/{{ row.totalDescendantLeavesCount }})</small>
                    </span>
                  </template>
                </template>

                <template v-else>
                  <template v-if="getCell(row.name, col.colKey).count > 0">
                    <span class="cell-count-badge">
                      {{ getCell(row.name, col.colKey).count }}
                    </span>
                    <div class="cell-interview-tags">
                      <span
                        v-for="intLabel in getCell(row.name, col.colKey).interviews"
                        :key="intLabel"
                        class="mini-int-tag"
                      >
                        {{ intLabel }}
                      </span>
                    </div>
                    <div
                      v-if="getCell(row.name, col.colKey).sampleVerbatim && matrixZoom >= 0.72"
                      class="cell-verbatim-preview"
                    >
                      ❝ {{ getCell(row.name, col.colKey).sampleVerbatim }}
                    </div>
                  </template>
                  <template v-else>
                    <span class="empty-cell-dash">—</span>
                  </template>
                </template>
              </td>

              <!-- Unassigned Column Cell -->
              <td
                class="matrix-cell"
                :class="{
                  'is-folded-cell': row.isFoldedParent && getFoldedInfo(row, UNCATEGORIZED_COL_KEY).hiddenLeafOccurrences > 0,
                  'selected-cell': pinnedCell?.rowName === row.name && pinnedCell?.colKey === UNCATEGORIZED_COL_KEY
                }"
                :style="getCellStyle(row, UNCATEGORIZED_COL_KEY, UNCATEGORIZED_COL_KEY)"
                @mouseenter="onHoverCell(row, UNCATEGORIZED_COL_KEY, t('diachronicViews.matrix.unassignedColTitle'), $event)"
                @mousemove="moveTooltip($event)"
                @mouseleave="hideTooltip"
                @click="onClickCell(row, UNCATEGORIZED_COL_KEY, t('diachronicViews.matrix.unassignedColTitle'))"
              >
                <template v-if="row.isFoldedParent">
                  <template v-if="getFoldedInfo(row, UNCATEGORIZED_COL_KEY).hiddenLeafOccurrences > 0">
                    <div>
                      <span class="cell-count-badge unassigned-badge">
                        {{ t('diachronicViews.matrix.foldedOccBadge', { count: getFoldedInfo(row, UNCATEGORIZED_COL_KEY).hiddenLeafOccurrences }) }}
                      </span>
                    </div>
                    <div class="folded-loss-badge">
                      {{
                        t('diachronicViews.matrix.foldedMaskedBadge', {
                          active: getFoldedInfo(row, UNCATEGORIZED_COL_KEY).activeLeavesCount,
                          total: row.totalDescendantLeavesCount
                        })
                      }}
                    </div>
                    <div class="folded-subcats-preview">
                      {{ getFoldedInfo(row, UNCATEGORIZED_COL_KEY).summaryNames }}
                    </div>
                  </template>
                  <template v-else>
                    <span class="empty-cell-dash">—</span>
                  </template>
                </template>
                <template v-else>
                  <template v-if="getCell(row.name, UNCATEGORIZED_COL_KEY).count > 0">
                    <span class="cell-count-badge unassigned-badge">
                      {{ getCell(row.name, UNCATEGORIZED_COL_KEY).count }}
                    </span>
                    <div class="cell-interview-tags">
                      <span
                        v-for="intLabel in getCell(row.name, UNCATEGORIZED_COL_KEY).interviews"
                        :key="intLabel"
                        class="mini-int-tag"
                      >
                        {{ intLabel }}
                      </span>
                    </div>
                  </template>
                  <template v-else>
                    <span class="empty-cell-dash">—</span>
                  </template>
                </template>
              </td>

              <!-- Row Total -->
              <td class="row-total-cell">
                <template v-if="row.isFoldedParent">
                  <div>∑ {{ computeFoldedRowTotal(row, orderedColumns, matrixLookup) }}</div>
                  <small class="folded-total-sub">
                    {{ t('diachronicViews.matrix.foldedSubcatsCount', { count: row.totalDescendantLeavesCount }) }}
                  </small>
                </template>
                <template v-else>
                  {{ computeRowTotal(row.name, orderedColumns, matrixLookup) }}
                </template>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <MatrixCellPopover
      :cell="pinnedCell"
      @expand="expandFromPopover"
      @close="pinnedCell = null"
    />

    <FloatingDetailTooltip :tooltip="tooltip" />
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref, toRef, watch } from 'vue'
import { useDiachronicI18n } from 'src/composables/useDiachronicI18n'
import { exportFile } from 'quasar'
import { exportDataAsCsv, timestampAdd } from 'stores/util'
import { useDiachronicProjectData } from 'src/composables/useDiachronicProjectData'
import {
  EMPTY_MATRIX_CELL,
  UNCATEGORIZED_COL_KEY,
  applyCustomColumnOrder,
  buildAllSyncRowMeta,
  buildDefaultMatrixColumns,
  buildMatrixHeaderGroups,
  computeFoldedCellInfo,
  computeFoldedRowTotal,
  computeMatrixLookup,
  computeRowTotal,
  computeVisibleMatrixRows,
  getMatrixColumnMomentCount
} from 'src/utils/diachronic/diachronicSynchronicMatrix'
import type {
  FloatingTooltipState,
  FoldedCellInfo,
  MatrixCellData,
  MatrixColumn,
  PinnedMatrixCellPayload,
  VisibleMatrixRow
} from 'src/utils/diachronic/types'
import FloatingDetailTooltip from './FloatingDetailTooltip.vue'
import InterviewFilterBar from './InterviewFilterBar.vue'
import MatrixCellPopover from './MatrixCellPopover.vue'

defineOptions({
  name: 'DiachronicSynchronicMatrixView'
})

const props = defineProps<{
  /** Active μPMT project identifier. */
  projectId: string
}>()

const { t } = useDiachronicI18n()

const {
  project,
  rootFolderName,
  gdcMap,
  gdcRoots,
  gdcMaxDepth,
  getGdcMeta,
  genericSynchronicTree,
  parsedInterviews,
  activeInterviewIds,
  activeParsedInterviews,
  toggleInterviewFilter,
  resetInterviewFilters
} = useDiachronicProjectData(toRef(props, 'projectId'))

const matrixHierarchyLevel = ref(3)
const inheritParentGdcInMatrix = ref(true)
const customMatrixColOrder = ref<string[]>([])
const matrixZoom = ref(1.0)
const expandedSyncRowNames = ref<string[]>([])
const pinnedCell = ref<PinnedMatrixCellPayload | null>(null)

const dragSourceColIdx = ref<number | null>(null)
const dragOverColIdx = ref<number | null>(null)
const dragSourceGroupIdx = ref<number | null>(null)
const dragOverGroupIdx = ref<number | null>(null)

const tooltip = reactive<FloatingTooltipState>({
  visible: false,
  x: 0,
  y: 0,
  title: '',
  subtitle: '',
  items: []
})

const interviewSummaries = computed(() =>
  parsedInterviews.value.map((pi) => pi.interview)
)

const gdcDepthLevels = computed(() => {
  const lvls: number[] = []
  for (let l = 1; l <= gdcMaxDepth.value; l++) lvls.push(l)
  return lvls
})

watch(
  gdcMaxDepth,
  (maxD) => {
    matrixHierarchyLevel.value = maxD
  },
  { immediate: true }
)

const syncMeta = computed(() => buildAllSyncRowMeta(genericSynchronicTree.value))
const syncMaxDepth = computed(() => Math.max(1, syncMeta.value.maxDepth))
const syncDepthLevels = computed(() => {
  const lvls: number[] = []
  for (let l = 1; l <= syncMaxDepth.value; l++) lvls.push(l)
  return lvls
})

// Default to all synchronic rows expanded when the model loads
watch(
  () => syncMeta.value.parentNames.join('|'),
  () => {
    expandedSyncRowNames.value = [...syncMeta.value.parentNames]
  },
  { immediate: true }
)

const currentSyncLevel = computed(() => {
  if (!expandedSyncRowNames.value.length) return 1
  const rootNames = genericSynchronicTree.value.map((r) => r.name)
  const anyDeeperExpanded = expandedSyncRowNames.value.some((n) => !rootNames.includes(n))
  if (anyDeeperExpanded) return syncMaxDepth.value
  return Math.min(2, syncMaxDepth.value)
})

const defaultColumns = computed(() =>
  buildDefaultMatrixColumns(
    gdcRoots.value,
    gdcMap.value,
    activeParsedInterviews.value,
    matrixHierarchyLevel.value,
    rootFolderName.value,
    t('diachronicViews.transitions.directSuffix')
  )
)

const orderedColumns = computed(() =>
  applyCustomColumnOrder(defaultColumns.value, customMatrixColOrder.value)
)

const isMatrixOrderCustomized = computed(() => {
  const defKeys = defaultColumns.value.map((c) => c.colKey).join('|')
  const curKeys = orderedColumns.value.map((c) => c.colKey).join('|')
  return defKeys !== curKeys
})

const headerGroups = computed(() =>
  buildMatrixHeaderGroups(orderedColumns.value, gdcMap.value)
)

const visibleRows = computed(() =>
  computeVisibleMatrixRows(
    genericSynchronicTree.value,
    syncMeta.value.rows,
    expandedSyncRowNames.value
  )
)

const matrixLookup = computed(() =>
  computeMatrixLookup(
    syncMeta.value.rows,
    orderedColumns.value,
    activeParsedInterviews.value,
    gdcMap.value,
    inheritParentGdcInMatrix.value
  )
)

function formatSyncLevelLabel (level: number): string {
  if (level === 1) return t('diachronicViews.common.levelRoot')
  if (level === syncMaxDepth.value && syncMaxDepth.value > 1) {
    return t('diachronicViews.common.levelFull', { level })
  }
  return t('diachronicViews.common.level', { level })
}

function setMatrixLevel (lvl: number): void {
  matrixHierarchyLevel.value = lvl
  customMatrixColOrder.value = []
}

function resetMatrixColumnOrder (): void {
  customMatrixColOrder.value = []
}

function setSyncHierarchyLevel (lvl: number): void {
  if (lvl <= 1) {
    expandedSyncRowNames.value = []
  } else if (lvl === 2) {
    expandedSyncRowNames.value = genericSynchronicTree.value.map((r) => r.name)
  } else {
    expandedSyncRowNames.value = [...syncMeta.value.parentNames]
  }
}

function toggleSyncRowExpand (rowName: string): void {
  const idx = expandedSyncRowNames.value.indexOf(rowName)
  if (idx > -1) {
    expandedSyncRowNames.value.splice(idx, 1)
  } else {
    expandedSyncRowNames.value.push(rowName)
  }
}

function expandFromPopover (rowName: string): void {
  if (!expandedSyncRowNames.value.includes(rowName)) {
    expandedSyncRowNames.value.push(rowName)
  }
  pinnedCell.value = null
}

function adjustMatrixZoom (delta: number): void {
  const next = Math.round((matrixZoom.value + delta) * 100) / 100
  matrixZoom.value = Math.max(0.55, Math.min(1.6, next))
}

function resetMatrixZoom (): void {
  matrixZoom.value = 1.0
}

function onMatrixWheel (evt: WheelEvent): void {
  const step = evt.deltaY < 0 ? 0.08 : -0.08
  adjustMatrixZoom(step)
}

function moveMatrixColumn (colIdx: number, delta: number): void {
  const keys = orderedColumns.value.map((c) => c.colKey)
  const targetIdx = colIdx + delta
  if (targetIdx < 0 || targetIdx >= keys.length) return
  const [moved] = keys.splice(colIdx, 1)
  if (moved) {
    keys.splice(targetIdx, 0, moved)
    customMatrixColOrder.value = keys
  }
}

function moveMatrixGroup (groupIdx: number, delta: number): void {
  const groups = headerGroups.value.map((g) => [...g.colKeys])
  const targetIdx = groupIdx + delta
  if (targetIdx < 0 || targetIdx >= groups.length) return
  const [moved] = groups.splice(groupIdx, 1)
  if (moved) {
    groups.splice(targetIdx, 0, moved)
    customMatrixColOrder.value = groups.flat()
  }
}

function clearDragState (): void {
  dragSourceColIdx.value = null
  dragOverColIdx.value = null
  dragSourceGroupIdx.value = null
  dragOverGroupIdx.value = null
}

function onColDragStart (colIdx: number, evt: DragEvent): void {
  dragSourceColIdx.value = colIdx
  dragSourceGroupIdx.value = null
  if (evt.dataTransfer) evt.dataTransfer.effectAllowed = 'move'
}

function onColDrop (targetColIdx: number): void {
  if (dragSourceColIdx.value !== null && dragSourceColIdx.value !== targetColIdx) {
    const keys = orderedColumns.value.map((c) => c.colKey)
    const [moved] = keys.splice(dragSourceColIdx.value, 1)
    if (moved) {
      keys.splice(targetColIdx, 0, moved)
      customMatrixColOrder.value = keys
    }
  }
  clearDragState()
}

function onGroupDragStart (groupIdx: number, evt: DragEvent): void {
  dragSourceGroupIdx.value = groupIdx
  dragSourceColIdx.value = null
  if (evt.dataTransfer) evt.dataTransfer.effectAllowed = 'move'
}

function onGroupDrop (targetGroupIdx: number): void {
  if (dragSourceGroupIdx.value !== null && dragSourceGroupIdx.value !== targetGroupIdx) {
    const groups = headerGroups.value.map((g) => [...g.colKeys])
    const [moved] = groups.splice(dragSourceGroupIdx.value, 1)
    if (moved) {
      groups.splice(targetGroupIdx, 0, moved)
      customMatrixColOrder.value = groups.flat()
    }
  }
  clearDragState()
}

function getColMomentCount (col: MatrixColumn): number {
  return getMatrixColumnMomentCount(col, activeParsedInterviews.value, gdcMap.value)
}

function getCell (rowName: string, colKey: string): MatrixCellData {
  return matrixLookup.value[rowName]?.[colKey] ?? EMPTY_MATRIX_CELL
}

function getFoldedInfo (row: VisibleMatrixRow, colKey: string): FoldedCellInfo {
  return computeFoldedCellInfo(row, colKey, matrixLookup.value)
}

function getCellStyle (row: VisibleMatrixRow, colKey: string, gdcId: string): Record<string, string> {
  const count = row.isFoldedParent
    ? getFoldedInfo(row, colKey).hiddenLeafOccurrences
    : getCell(row.name, colKey).count
  if (count <= 0) return {}
  if (gdcId === UNCATEGORIZED_COL_KEY) {
    return { backgroundColor: '#f1f5f9' }
  }
  return { backgroundColor: getGdcMeta(gdcId).bg }
}

function positionTooltip (evt: MouseEvent): void {
  const pad = 14
  const maxX = window.innerWidth - 370
  const maxY = window.innerHeight - 240
  tooltip.x = Math.max(12, Math.min(maxX, evt.clientX + pad))
  tooltip.y = Math.max(12, Math.min(maxY, evt.clientY + pad))
}

function onHoverCell (row: VisibleMatrixRow, colKey: string, colLabel: string, evt: MouseEvent): void {
  positionTooltip(evt)
  tooltip.title = `${colLabel} × ${row.name}`
  if (row.isFoldedParent) {
    const info = getFoldedInfo(row, colKey)
    if (info.hiddenLeafOccurrences === 0) {
      tooltip.visible = false
      return
    }
    tooltip.subtitle = t('diachronicViews.matrix.cellSubtitleFolded', {
      occ: info.hiddenLeafOccurrences,
      active: info.activeLeavesCount,
      total: row.totalDescendantLeavesCount
    })
    tooltip.items = info.verbatimsList.slice(0, 4).map((it) => ({
      momentName: `${it.momentName} • [S] ${it.subcatName}`,
      interviewLabel: it.interviewLabel,
      verbatims: it.verbatims.slice(0, 2)
    }))
  } else {
    const cell = getCell(row.name, colKey)
    if (cell.count === 0) {
      tooltip.visible = false
      return
    }
    tooltip.subtitle = t('diachronicViews.matrix.cellSubtitleNormal', {
      count: cell.count,
      interviews: cell.interviews.length
    })
    tooltip.items = cell.matchedItems.slice(0, 4).map((it) => ({
      momentName: it.momentName,
      interviewLabel: it.interviewLabel,
      verbatims: it.verbatims.slice(0, 2)
    }))
  }
  tooltip.visible = true
}

function moveTooltip (evt: MouseEvent): void {
  if (tooltip.visible) positionTooltip(evt)
}

function hideTooltip (): void {
  tooltip.visible = false
}

function onClickCell (row: VisibleMatrixRow, colKey: string, colLabel: string): void {
  if (row.isFoldedParent) {
    const info = getFoldedInfo(row, colKey)
    pinnedCell.value = {
      rowName: row.name,
      colKey,
      colLabel,
      subtitle: t('diachronicViews.matrix.cellSubtitleFolded', {
        occ: info.hiddenLeafOccurrences,
        active: info.activeLeavesCount,
        total: row.totalDescendantLeavesCount
      }),
      isFolded: true,
      breakdown: info.breakdown,
      absentNames: info.absentNames,
      verbatimsList: info.verbatimsList
    }
  } else {
    const cell = getCell(row.name, colKey)
    pinnedCell.value = {
      rowName: row.name,
      colKey,
      colLabel,
      subtitle: t('diachronicViews.matrix.cellSubtitleNormal', {
        count: cell.count,
        interviews: cell.interviews.length
      }),
      isFolded: false,
      breakdown: [],
      absentNames: [],
      verbatimsList: cell.matchedItems
    }
  }
}

function exportMatrixCsv (): void {
  const columns = [
    { name: 'synchronic', label: t('diachronicViews.matrix.cornerTitle'), field: 'synchronic' },
    ...orderedColumns.value.map((col) => ({
      name: col.colKey,
      label: col.label,
      field: col.colKey
    })),
    { name: UNCATEGORIZED_COL_KEY, label: t('diachronicViews.matrix.unassignedColTitle'), field: UNCATEGORIZED_COL_KEY },
    { name: 'total', label: t('diachronicViews.matrix.totalColTitle'), field: 'total' }
  ]

  const rows = visibleRows.value.map((row) => {
    const record: Record<string, string | number> = {
      synchronic: `${'  '.repeat(row.depth)}${row.name}`
    }
    for (const col of orderedColumns.value) {
      record[col.colKey] = row.isFoldedParent
        ? getFoldedInfo(row, col.colKey).hiddenLeafOccurrences
        : getCell(row.name, col.colKey).count
    }
    record[UNCATEGORIZED_COL_KEY] = row.isFoldedParent
      ? getFoldedInfo(row, UNCATEGORIZED_COL_KEY).hiddenLeafOccurrences
      : getCell(row.name, UNCATEGORIZED_COL_KEY).count
    record['total'] = row.isFoldedParent
      ? computeFoldedRowTotal(row, orderedColumns.value, matrixLookup.value)
      : computeRowTotal(row.name, orderedColumns.value, matrixLookup.value)
    return record
  })

  const csv = exportDataAsCsv(columns, rows)
  const filename = timestampAdd(`${project.value?.name || 'project'}-diachronic-synchronic-matrix.csv`)
  exportFile(filename, csv, 'text/csv')
}
</script>

<style scoped>
.matrix-view-root {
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

.matrix-canvas {
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.matrix-card {
  background: #fff;
  border: 1px solid #dcdcdc;
  border-radius: 4px;
  overflow: auto;
  flex: 1;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
  position: relative;
}

.upmt-matrix-table {
  --mz: 1;
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  font-size: max(9.5px, calc(12px * var(--mz)));
}

.upmt-matrix-table th,
.upmt-matrix-table td {
  border-right: 1px solid #d6dbe0;
  border-bottom: 1px solid #d6dbe0;
  padding: max(2px, calc(5px * var(--mz))) max(4px, calc(8px * var(--mz)));
  vertical-align: middle;
}

.upmt-matrix-table tr th:first-child,
.upmt-matrix-table tr td:first-child {
  border-left: 1px solid #d6dbe0;
}

.upmt-matrix-table thead tr:first-child th {
  border-top: 1px solid #d6dbe0;
}

.upmt-matrix-table thead.sticky-matrix-thead {
  position: sticky;
  top: 0;
  z-index: 12;
}

.upmt-matrix-table thead th {
  background: #f4f6f9;
  text-align: center;
  user-select: none;
  font-size: max(10px, calc(12px * var(--mz)));
}

.matrix-corner-th {
  position: sticky;
  left: 0;
  z-index: 16 !important;
  background: #e9eef5 !important;
  text-align: left !important;
  box-shadow: 2px 0 4px rgba(0, 0, 0, 0.06);
}

.corner-hint {
  font-size: 0.84em;
  font-weight: 400;
  color: #475569;
  margin-top: 2px;
}

.matrix-group-th {
  cursor: grab;
}

.matrix-group-th.drag-over,
.matrix-col-th.drag-over {
  outline: 2px dashed #1976d2;
  outline-offset: -2px;
}

.matrix-col-th {
  cursor: grab;
  min-width: calc(104px * var(--mz));
}

.col-moments-sub {
  font-size: 0.86em;
  font-weight: 400;
  color: #444;
  margin-top: 2px;
}

.unassigned-col-th {
  background: #f1f5f9 !important;
  color: #475569;
}

.unassigned-col-sub {
  font-weight: 400;
  font-size: 0.82em;
}

.total-col-th {
  background: #e9eef5 !important;
}

.col-header-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
}

.col-move-btn {
  border: 1px solid rgba(0, 0, 0, 0.18);
  background: rgba(255, 255, 255, 0.85);
  color: #334155;
  border-radius: 3px;
  width: max(15px, calc(19px * var(--mz)));
  height: max(15px, calc(19px * var(--mz)));
  font-size: max(9px, calc(11px * var(--mz)));
  line-height: 1;
  padding: 0;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.col-move-btn:hover:not(:disabled) {
  background: #1976d2;
  color: #fff;
}

.col-move-btn:disabled {
  opacity: 0.28;
  cursor: default;
}

.d-box-icon,
.s-box-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 14px;
  height: 14px;
  font-size: 9.5px;
  font-weight: 700;
  border-radius: 2px;
  color: #fff;
  flex-shrink: 0;
}

.s-box-icon {
  background: #666;
}

.matrix-row-header {
  position: sticky;
  left: 0;
  z-index: 7;
  text-align: left;
  white-space: nowrap;
  min-width: max(150px, calc(175px * var(--mz)));
  cursor: pointer;
  box-shadow: 2px 0 4px rgba(0, 0, 0, 0.04);
  font-size: max(10px, calc(12px * var(--mz)));
}

.matrix-row-header:hover {
  background: #f0f7ff !important;
}

.sync-fold-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  border-radius: 3px;
  border: 1px solid #94a3b8;
  background: #fff;
  color: #0f172a;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
  padding: 0;
  flex-shrink: 0;
}

.sync-fold-btn:hover {
  background: #1976d2;
  color: #fff;
  border-color: #0d47a1;
}

.sync-leaf-spacer {
  width: 16px;
  display: inline-block;
  flex-shrink: 0;
}

.row-folded-pill {
  font-size: 9.5px;
  font-weight: 700;
  background: #fef3c7;
  color: #92400e;
  border: 1px solid #f59e0b;
  border-radius: 8px;
  padding: 0 5px;
  margin-left: 4px;
}

.matrix-cell {
  text-align: center;
  min-width: calc(96px * var(--mz));
  cursor: pointer;
  position: relative;
}

.matrix-cell:hover {
  outline: 2px solid #1976d2;
  outline-offset: -2px;
  z-index: 4;
}

.matrix-cell.selected-cell {
  outline: 2px solid #0d47a1;
  box-shadow: inset 0 0 0 2px #0d47a1;
}

.matrix-cell.is-folded-cell {
  background-image: repeating-linear-gradient(
    -45deg,
    rgba(255, 255, 255, 0),
    rgba(255, 255, 255, 0) 6px,
    rgba(245, 158, 11, 0.08) 6px,
    rgba(245, 158, 11, 0.08) 12px
  );
}

.cell-count-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 22px;
  height: 22px;
  padding: 0 6px;
  border-radius: 11px;
  font-weight: 700;
  font-size: max(10px, calc(12px * var(--mz)));
  background: rgba(25, 118, 210, 0.15);
  color: #0d47a1;
  border: 1px solid rgba(25, 118, 210, 0.35);
}

.cell-count-badge.unassigned-badge {
  background: #e2e8f0;
  color: #334155;
  border-color: #94a3b8;
}

.folded-loss-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-top: 3px;
  padding: 1px 6px;
  border-radius: 4px;
  background: #fffbeb;
  color: #92400e;
  border: 1px dashed #d97706;
  font-size: max(8.5px, calc(10px * var(--mz)));
  font-weight: 700;
  white-space: nowrap;
}

.folded-subcats-preview {
  font-size: max(8.5px, calc(9.5px * var(--mz)));
  color: #475569;
  font-weight: 500;
  margin-top: 2px;
  max-width: calc(120px * var(--mz));
  margin-left: auto;
  margin-right: auto;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.cell-interview-tags {
  display: flex;
  justify-content: center;
  gap: 3px;
  margin-top: 3px;
  flex-wrap: wrap;
}

.mini-int-tag {
  font-size: 10px;
  padding: 0 4px;
  border-radius: 3px;
  background: #fff;
  border: 1px solid #999;
  color: #222;
  font-weight: 600;
}

.cell-verbatim-preview {
  font-size: 10.5px;
  color: #333;
  font-style: italic;
  margin-top: 2px;
  max-width: 145px;
  margin-left: auto;
  margin-right: auto;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.empty-cell-dash {
  color: #cbd5e1;
  font-size: 0.9em;
}

.row-total-cell {
  text-align: center;
  font-weight: 700;
  background: #f8fafc;
}

.folded-total-sub {
  font-size: 0.8em;
  color: #92400e;
  font-weight: 600;
}

.zoom-controls-pill {
  display: inline-flex;
  align-items: center;
  border: 1px solid #cbd5e1;
  border-radius: 5px;
  background: #fff;
  overflow: hidden;
}

.zoom-step-btn {
  border: none;
  background: transparent;
  color: #1e293b;
  font-weight: 700;
  font-size: 14px;
  width: 24px;
  height: 24px;
  cursor: pointer;
}

.zoom-step-btn:hover:not(:disabled) {
  background: #e3f2fd;
  color: #1976d2;
}

.zoom-step-btn:disabled {
  opacity: 0.35;
  cursor: default;
}

.zoom-pct-display {
  padding: 0 7px;
  font-size: 11px;
  font-weight: 700;
  color: #0d47a1;
  border-left: 1px solid #e2e8f0;
  border-right: 1px solid #e2e8f0;
  cursor: pointer;
  min-width: 44px;
  text-align: center;
  line-height: 24px;
}
</style>
