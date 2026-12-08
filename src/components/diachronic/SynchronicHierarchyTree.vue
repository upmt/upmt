<template>
  <!--
    Reusable interactive explorer for the merged Generic Synchronic Model.
    Supports two synchronized modes:
    - `tree` : hierarchical tree (Strict roots, Partial roots, Unreachable/Cycles)
               with drag-and-drop onto another category to merge or reparent
    - `list` : flat diagnostic list sorted by severity (Error -> Warning -> Info)
  -->
  <div class="synchronic-hierarchy-explorer column fit no-wrap">
    <!-- Mode & Collapse Header -->
    <div class="explorer-subheader row items-center justify-between q-px-sm q-py-xs">
      <q-btn-toggle
        v-model="viewMode"
        dense
        no-caps
        unelevated
        size="xs"
        toggle-color="primary"
        color="grey-2"
        text-color="grey-8"
        :options="modeOptions"
      />
      <div class="row items-center q-gutter-xs">
        <q-btn
          v-if="viewMode === 'tree'"
          flat
          dense
          size="xs"
          icon="mdi-unfold-more-horizontal"
          :title="t('diachronicViews.synchronicOrganizer.expandAll')"
          @click="expandAll"
        />
        <q-btn
          v-if="viewMode === 'tree'"
          flat
          dense
          size="xs"
          icon="mdi-unfold-less-horizontal"
          :title="t('diachronicViews.synchronicOrganizer.collapseAll')"
          @click="collapseAll"
        />
      </div>
    </div>

    <!-- Scrollable Tree / List Body -->
    <div ref="bodyRef" class="explorer-body col q-pa-xs">
      <div
        v-if="filteredKeys.length === 0"
        class="text-center text-grey-6 q-pa-lg text-caption"
      >
        {{ t('diachronicViews.synchronicOrganizer.noMatchingCategories') }}
      </div>

      <!-- TREE MODE -->
      <template v-else-if="viewMode === 'tree'">
        <!-- Section: Unreachable / Cycle nodes (always surfaced at top in red) -->
        <div v-if="unreachableTreeRows.length" class="tree-section section-error q-mb-sm">
          <div class="section-label text-negative cursor-help">
            <q-icon name="mdi-alert-circle" size="13px" class="q-mr-xs" />
            {{ t('diachronicViews.synchronicOrganizer.sectionUnreachable', { count: report.unreachableNames.length }) }}
            <q-tooltip>{{ t('diachronicViews.synchronicOrganizer.tooltipSectionUnreachable') }}</q-tooltip>
          </div>
          <div
            v-for="row in unreachableTreeRows"
            :key="row.rowId"
            class="tree-row row items-center no-wrap"
            :class="{
              selected: selectedKey === row.node.key,
              'drop-target': dragOverKey === row.node.key,
              'is-dimmed': !matchingKeySet.has(row.node.key)
            }"
            :style="{ paddingLeft: `${8 + row.depth * 16}px` }"
            draggable="true"
            @click="emit('select', row.node.key)"
            @dragstart="onDragStart($event, row.node.key)"
            @dragover.prevent="onDragOver(row.node.key)"
            @dragleave="onDragLeave(row.node.key)"
            @drop.prevent="onDrop(row.node.key)"
          >
            <q-icon
              v-if="row.hasChildren"
              :name="collapsedSet.has(row.rowId) ? 'mdi-chevron-right' : 'mdi-chevron-down'"
              size="14px"
              class="tree-caret q-mr-xs"
              @click.stop="toggleCollapse(row.rowId)"
            />
            <span v-else class="tree-caret-spacer" />
            <q-icon name="mdi-alpha-s-box" size="14px" class="q-mr-xs text-grey-8" />
            <span class="node-label ellipsis" :style="{ backgroundColor: row.node.color || 'transparent' }">
              {{ row.node.displayName }}
            </span>
            <q-space />
            <span
              class="severity-dot"
              :class="severityDotClass(row.node.maxSeverity)"
              :title="severityTooltip(row.node.maxSeverity)"
            />
            <span
              class="count-pill"
              :title="t('diachronicViews.synchronicOrganizer.tooltipInstanceCount', { count: row.node.instanceCount })"
            >
              {{ row.node.instanceCount }}
            </span>
          </div>
        </div>

        <!-- Section: Partial Roots (surfaced clearly in amber) -->
        <div v-if="partialRootTreeRows.length" class="tree-section section-warning q-mb-sm">
          <div class="section-label text-amber-10 cursor-help">
            <q-icon name="mdi-file-tree-outline" size="13px" class="q-mr-xs" />
            {{ t('diachronicViews.synchronicOrganizer.sectionPartialRoots', { count: visiblePartialRootsCount }) }}
            <q-tooltip>{{ t('diachronicViews.synchronicOrganizer.tooltipSectionPartialRoots') }}</q-tooltip>
          </div>
          <div
            v-for="row in partialRootTreeRows"
            :key="row.rowId"
            class="tree-row row items-center no-wrap"
            :class="{
              selected: selectedKey === row.node.key,
              'drop-target': dragOverKey === row.node.key,
              'is-dimmed': !matchingKeySet.has(row.node.key)
            }"
            :style="{ paddingLeft: `${8 + row.depth * 16}px` }"
            draggable="true"
            @click="emit('select', row.node.key)"
            @dragstart="onDragStart($event, row.node.key)"
            @dragover.prevent="onDragOver(row.node.key)"
            @dragleave="onDragLeave(row.node.key)"
            @drop.prevent="onDrop(row.node.key)"
          >
            <q-icon
              v-if="row.hasChildren"
              :name="collapsedSet.has(row.rowId) ? 'mdi-chevron-right' : 'mdi-chevron-down'"
              size="14px"
              class="tree-caret q-mr-xs"
              @click.stop="toggleCollapse(row.rowId)"
            />
            <span v-else class="tree-caret-spacer" />
            <q-icon name="mdi-alpha-s-box" size="14px" class="q-mr-xs text-grey-8" />
            <q-icon
              v-if="row.node.dominantAbstractionType === 'specialization'"
              name="mdi-triangle-outline"
              size="12px"
              class="q-mr-xs text-grey-7"
            />
            <q-icon
              v-else-if="row.node.dominantAbstractionType === 'aggregation'"
              name="mdi-cards-diamond-outline"
              size="12px"
              class="q-mr-xs text-grey-7"
            />
            <span class="node-label ellipsis" :style="{ backgroundColor: row.node.color || 'transparent' }">
              {{ row.node.displayName }}
            </span>
            <span
              v-if="row.depth === 0"
              class="partial-ratio-pill"
              :title="t('diachronicViews.synchronicOrganizer.tooltipPartialRatio', { roots: row.node.rootCount, total: row.node.instanceCount })"
            >
              {{ row.node.rootCount }}/{{ row.node.instanceCount }}
            </span>
            <q-space />
            <span
              v-if="row.node.maxSeverity"
              class="severity-dot"
              :class="severityDotClass(row.node.maxSeverity)"
              :title="severityTooltip(row.node.maxSeverity)"
            />
            <span
              class="count-pill"
              :title="t('diachronicViews.synchronicOrganizer.tooltipInstanceCount', { count: row.node.instanceCount })"
            >
              {{ row.node.instanceCount }}
            </span>
          </div>
        </div>

        <!-- Section: Strict Roots (Standard Merged Synchronic Hierarchy) -->
        <div class="tree-section">
          <div class="section-label text-grey-8 cursor-help">
            <q-icon name="mdi-sitemap-outline" size="13px" class="q-mr-xs" />
            {{ t('diachronicViews.synchronicOrganizer.sectionStrictRoots', { count: visibleStrictRootsCount }) }}
            <q-tooltip>{{ t('diachronicViews.synchronicOrganizer.tooltipSectionStrictRoots') }}</q-tooltip>
          </div>
          <div
            v-for="row in strictRootTreeRows"
            :key="row.rowId"
            class="tree-row row items-center no-wrap"
            :class="{
              selected: selectedKey === row.node.key,
              'drop-target': dragOverKey === row.node.key,
              'is-dimmed': !matchingKeySet.has(row.node.key)
            }"
            :style="{ paddingLeft: `${8 + row.depth * 16}px` }"
            draggable="true"
            @click="emit('select', row.node.key)"
            @dragstart="onDragStart($event, row.node.key)"
            @dragover.prevent="onDragOver(row.node.key)"
            @dragleave="onDragLeave(row.node.key)"
            @drop.prevent="onDrop(row.node.key)"
          >
            <q-icon
              v-if="row.hasChildren"
              :name="collapsedSet.has(row.rowId) ? 'mdi-chevron-right' : 'mdi-chevron-down'"
              size="14px"
              class="tree-caret q-mr-xs"
              @click.stop="toggleCollapse(row.rowId)"
            />
            <span v-else class="tree-caret-spacer" />
            <q-icon name="mdi-alpha-s-box" size="14px" class="q-mr-xs text-grey-8" />
            <q-icon
              v-if="row.node.dominantAbstractionType === 'specialization'"
              name="mdi-triangle-outline"
              size="12px"
              class="q-mr-xs text-grey-7"
            />
            <q-icon
              v-else-if="row.node.dominantAbstractionType === 'aggregation'"
              name="mdi-cards-diamond-outline"
              size="12px"
              class="q-mr-xs text-grey-7"
            />
            <span class="node-label ellipsis" :style="{ backgroundColor: row.node.color || 'transparent' }">
              {{ row.node.displayName }}
            </span>
            <span v-if="row.isCycleStop" class="cycle-pill">↺</span>
            <q-space />
            <span
              v-if="row.node.maxSeverity"
              class="severity-dot"
              :class="severityDotClass(row.node.maxSeverity)"
              :title="severityTooltip(row.node.maxSeverity)"
            />
            <span
              class="count-pill"
              :title="t('diachronicViews.synchronicOrganizer.tooltipInstanceCount', { count: row.node.instanceCount })"
            >
              {{ row.node.instanceCount }}
            </span>
          </div>
        </div>
      </template>

      <!-- FLAT DIAGNOSTIC LIST MODE -->
      <template v-else>
        <div
          v-for="node in sortedListNodes"
          :key="node.key"
          class="tree-row list-row row items-center no-wrap"
          :class="{
            selected: selectedKey === node.key,
            'drop-target': dragOverKey === node.key
          }"
          draggable="true"
          @click="emit('select', node.key)"
          @dragstart="onDragStart($event, node.key)"
          @dragover.prevent="onDragOver(node.key)"
          @dragleave="onDragLeave(node.key)"
          @drop.prevent="onDrop(node.key)"
        >
          <span
            class="severity-dot q-mr-xs"
            :class="severityDotClass(node.maxSeverity)"
            :title="severityTooltip(node.maxSeverity)"
          />
          <q-icon name="mdi-alpha-s-box" size="14px" class="q-mr-xs text-grey-8" />
          <div class="col min-w-0">
            <div class="row items-center no-wrap q-gutter-xs">
              <span class="node-label ellipsis" :style="{ backgroundColor: node.color || 'transparent' }">
                {{ node.displayName }}
              </span>
              <span v-if="node.isContextualized" class="ctx-pill">/</span>
            </div>
            <div v-if="node.parents.length" class="text-caption text-grey-6 ellipsis list-parents-line">
              ← {{ node.parents.map((p) => p.name).join(', ') }}
            </div>
          </div>
          <q-badge
            v-if="node.issues.length"
            dense
            :color="severityBadgeColor(node.maxSeverity)"
            :text-color="node.maxSeverity === 'warning' ? 'dark' : 'white'"
            class="q-mr-xs"
            :title="t('diachronicViews.synchronicOrganizer.tooltipIssueCount', { count: node.issues.length })"
          >
            {{ node.issues.length }}
          </q-badge>
          <span
            class="count-pill"
            :title="t('diachronicViews.synchronicOrganizer.tooltipInstanceCount', { count: node.instanceCount })"
          >
            {{ node.instanceCount }}
          </span>
        </div>
      </template>
    </div>

    <div class="explorer-footer text-caption text-grey-7 q-px-sm q-py-xs">
      {{ t('diachronicViews.synchronicOrganizer.dragHint') }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { useDiachronicI18n } from 'src/composables/useDiachronicI18n'
import type {
  GenericSynchronicAuditNode,
  SynchronicAuditReport,
  SynchronicIssueSeverity
} from 'src/utils/diachronic/synchronicAudit'

interface FlatTreeRow {
  rowId: string
  node: GenericSynchronicAuditNode
  depth: number
  hasChildren: boolean
  isCycleStop: boolean
}

defineOptions({
  name: 'SynchronicHierarchyTree'
})

const props = withDefaults(defineProps<{
  /** Complete audit report computed from live store state. */
  report: SynchronicAuditReport
  /** Category keys matching the active filter and search query. */
  filteredKeys: string[]
  /** Currently selected generic category key. */
  selectedKey: string | null
  /** Whether a targeted diagnostic filter (other than 'all') is currently active. */
  hasActiveFilter?: boolean
}>(), {
  hasActiveFilter: false
})

const emit = defineEmits<{
  (e: 'select', categoryKey: string): void
  (e: 'dropCategory', payload: { sourceKey: string; targetKey: string }): void
}>()

const { t } = useDiachronicI18n()

const viewMode = ref<'tree' | 'list'>(props.hasActiveFilter ? 'list' : 'tree')
const bodyRef = ref<HTMLElement | null>(null)
const collapsedSet = ref<Set<string>>(new Set())
const draggedKey = ref<string | null>(null)
const dragOverKey = ref<string | null>(null)

// Switch automatically to the exact flat Audit list when a diagnostic filter is
// clicked (so the displayed count matches the filter chip 1-to-1), and back to
// Hierarchy when returning to "All".
watch(
  () => props.hasActiveFilter,
  (active) => {
    viewMode.value = active ? 'list' : 'tree'
  }
)

// Auto-expand ancestors and scroll the selected category into view in the explorer
watch(
  [() => props.selectedKey, viewMode],
  async ([key]) => {
    if (!key) return
    // Uncollapse any collapsed row that is an ancestor prefix of `key`
    if (collapsedSet.value.size > 0) {
      const next = new Set(collapsedSet.value)
      let changed = false
      for (const rowId of collapsedSet.value) {
        if (rowId.includes(`>${key}`) || rowId.endsWith(`:${key}`)) continue
        // Check if `key` is reachable below this collapsed node
        const lastSep = Math.max(rowId.lastIndexOf('>'), rowId.lastIndexOf(':'))
        const nodeKey = lastSep >= 0 ? rowId.slice(lastSep + 1) : rowId
        const visited = new Set<string>()
        const stack = [nodeKey]
        let found = false
        while (stack.length && !found) {
          const cur = stack.pop()!
          if (visited.has(cur)) continue
          visited.add(cur)
          const n = props.report.nodesByName[cur]
          if (!n) continue
          for (const ch of n.childrenNames) {
            if (ch === key) {
              found = true
              break
            }
            if (!visited.has(ch)) stack.push(ch)
          }
        }
        if (found) {
          next.delete(rowId)
          changed = true
        }
      }
      if (changed) {
        collapsedSet.value = next
      }
    }
    await nextTick()
    const el = bodyRef.value?.querySelector('.tree-row.selected')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }
  }
)

const modeOptions = computed(() => [
  {
    value: 'tree',
    label: t('diachronicViews.synchronicOrganizer.modeTree'),
    icon: 'mdi-file-tree'
  },
  {
    value: 'list',
    label: t('diachronicViews.synchronicOrganizer.modeList'),
    icon: 'mdi-format-list-checks'
  }
])

const matchingKeySet = computed(() => new Set(props.filteredKeys))

/**
 * Pre-computed O(V + E) memoized map of whether `key` or any of its descendants
 * matches the active filter (avoids exponential re-traversal in multi-parent DAGs).
 */
const subtreeMatchMap = computed<Map<string, boolean>>(() => {
  const memo = new Map<string, boolean>()
  const visiting = new Set<string>()
  const nodes = props.report.nodesByName
  const matches = matchingKeySet.value

  function evalNode (key: string): boolean {
    const cached = memo.get(key)
    if (cached !== undefined) return cached
    if (matches.has(key)) {
      memo.set(key, true)
      return true
    }
    if (visiting.has(key)) return false
    visiting.add(key)
    const node = nodes[key]
    let result = false
    if (node) {
      for (const ch of node.childrenNames) {
        if (evalNode(ch)) {
          result = true
          break
        }
      }
    }
    visiting.delete(key)
    memo.set(key, result)
    return result
  }

  for (const key of Object.keys(nodes)) {
    evalNode(key)
  }
  return memo
})

function subtreeMatches (key: string): boolean {
  return subtreeMatchMap.value.get(key) === true
}

function buildFlatRows (rootKeys: string[], prefix: string): FlatTreeRow[] {
  const rows: FlatTreeRow[] = []

  function walk (key: string, depth: number, pathKey: string, ancestors: Set<string>): void {
    const node = props.report.nodesByName[key]
    if (!node) return
    if (!subtreeMatches(key)) return

    const rowId = `${prefix}:${pathKey}`
    const isCycleStop = ancestors.has(key)
    const visibleChildren = isCycleStop
      ? []
      : node.childrenNames.filter((ch) => subtreeMatches(ch))

    rows.push({
      rowId,
      node,
      depth,
      hasChildren: visibleChildren.length > 0,
      isCycleStop
    })

    if (isCycleStop || collapsedSet.value.has(rowId)) return
    const nextAncestors = new Set(ancestors)
    nextAncestors.add(key)
    for (const ch of visibleChildren) {
      walk(ch, depth + 1, `${pathKey}>${ch}`, nextAncestors)
    }
  }

  for (const rk of rootKeys) {
    walk(rk, 0, rk, new Set())
  }
  return rows
}

const strictRootTreeRows = computed(() =>
  buildFlatRows(props.report.strictRoots, 'strict')
)

const partialRootTreeRows = computed(() =>
  buildFlatRows(props.report.partialRoots, 'partial')
)

const unreachableTreeRows = computed(() =>
  buildFlatRows(props.report.unreachableNames, 'unreachable')
)

const visibleStrictRootsCount = computed(
  () => strictRootTreeRows.value.filter((r) => r.depth === 0).length
)

const visiblePartialRootsCount = computed(
  () => partialRootTreeRows.value.filter((r) => r.depth === 0).length
)

function severityRank (sev: SynchronicIssueSeverity | null): number {
  if (sev === 'error') return 3
  if (sev === 'warning') return 2
  if (sev === 'info') return 1
  return 0
}

const sortedListNodes = computed<GenericSynchronicAuditNode[]>(() =>
  props.filteredKeys
    .map((k) => props.report.nodesByName[k])
    .filter((n): n is GenericSynchronicAuditNode => Boolean(n))
    .sort((a, b) => {
      const diff = severityRank(b.maxSeverity) - severityRank(a.maxSeverity)
      if (diff !== 0) return diff
      if (b.issues.length !== a.issues.length) return b.issues.length - a.issues.length
      if (b.instanceCount !== a.instanceCount) return b.instanceCount - a.instanceCount
      return a.key.localeCompare(b.key)
    })
)

function toggleCollapse (rowId: string): void {
  const next = new Set(collapsedSet.value)
  if (next.has(rowId)) next.delete(rowId)
  else next.add(rowId)
  collapsedSet.value = next
}

function expandAll (): void {
  collapsedSet.value = new Set()
}

function collapseAll (): void {
  const next = new Set<string>()
  for (const r of [
    ...strictRootTreeRows.value,
    ...partialRootTreeRows.value,
    ...unreachableTreeRows.value
  ]) {
    if (r.hasChildren) next.add(r.rowId)
  }
  collapsedSet.value = next
}

function severityDotClass (sev: SynchronicIssueSeverity | null): string {
  if (sev === 'error') return 'dot-error'
  if (sev === 'warning') return 'dot-warning'
  if (sev === 'info') return 'dot-info'
  return 'dot-clean'
}

function severityBadgeColor (sev: SynchronicIssueSeverity | null): string {
  if (sev === 'error') return 'negative'
  if (sev === 'warning') return 'warning'
  if (sev === 'info') return 'info'
  return 'grey-5'
}

function severityTooltip (sev: SynchronicIssueSeverity | null): string {
  if (sev === 'error') return t('diachronicViews.synchronicOrganizer.tooltipSeverityError')
  if (sev === 'warning') return t('diachronicViews.synchronicOrganizer.tooltipSeverityWarning')
  if (sev === 'info') return t('diachronicViews.synchronicOrganizer.tooltipSeverityInfo')
  return t('diachronicViews.synchronicOrganizer.tooltipSeverityClean')
}

function onDragStart (event: DragEvent, key: string): void {
  draggedKey.value = key
  if (event.dataTransfer) {
    event.dataTransfer.effectAllowed = 'move'
    event.dataTransfer.setData('text/plain', key)
  }
}

function onDragOver (targetKey: string): void {
  if (draggedKey.value && draggedKey.value !== targetKey) {
    dragOverKey.value = targetKey
  }
}

function onDragLeave (targetKey: string): void {
  if (dragOverKey.value === targetKey) {
    dragOverKey.value = null
  }
}

function onDrop (targetKey: string): void {
  const sourceKey = draggedKey.value
  draggedKey.value = null
  dragOverKey.value = null
  if (sourceKey && sourceKey !== targetKey) {
    emit('dropCategory', { sourceKey, targetKey })
  }
}
</script>

<style scoped>
.synchronic-hierarchy-explorer {
  background: #ffffff;
  border-right: 1px solid #e2e8f0;
}

.explorer-subheader {
  background: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
  min-height: 36px;
}

.explorer-body {
  overflow-y: auto;
  min-height: 0;
}

.tree-section {
  border-radius: 4px;
}

.section-error {
  background: #fef2f2;
  border: 1px solid #fecaca;
  padding: 4px;
}

.section-warning {
  background: #fffbeb;
  border: 1px solid #fde68a;
  padding: 4px;
}

.section-label {
  font-size: 11px;
  font-weight: 700;
  padding: 2px 6px 4px 6px;
  display: flex;
  align-items: center;
}

.tree-row {
  min-height: 26px;
  padding: 2px 8px;
  border-radius: 4px;
  cursor: pointer;
  user-select: none;
  font-size: 12.5px;
  transition: background-color 0.1s ease;
}

.tree-row:hover {
  background: #f1f5f9;
}

.tree-row.selected {
  background: #e3f2fd;
  font-weight: 700;
}

.tree-row.drop-target {
  background: rgba(25, 118, 210, 0.16);
  outline: 2px dashed #1976d2;
}

.tree-row.is-dimmed {
  opacity: 0.52;
}

.list-row {
  padding: 5px 8px;
  border-bottom: 1px solid #f1f5f9;
}

.list-parents-line {
  font-size: 10.5px;
  line-height: 1.2;
}

.tree-caret {
  color: #64748b;
  flex-shrink: 0;
}

.tree-caret-spacer {
  display: inline-block;
  width: 18px;
  flex-shrink: 0;
}

.node-label {
  padding: 0 3px;
  border-radius: 2px;
}

.count-pill {
  font-size: 10.5px;
  font-weight: 700;
  color: #475569;
  background: #e2e8f0;
  border-radius: 10px;
  padding: 0 6px;
  min-width: 20px;
  text-align: center;
  flex-shrink: 0;
}

.partial-ratio-pill {
  font-size: 10px;
  font-weight: 700;
  color: #92400e;
  background: #fde68a;
  border-radius: 8px;
  padding: 0 5px;
  margin-left: 4px;
  flex-shrink: 0;
}

.ctx-pill {
  font-size: 10px;
  font-weight: 800;
  color: #1d4ed8;
  background: #dbeafe;
  border-radius: 3px;
  padding: 0 4px;
}

.cycle-pill {
  font-size: 11px;
  font-weight: 800;
  color: #dc2626;
  margin-left: 4px;
}

.severity-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  margin-right: 6px;
  flex-shrink: 0;
}

.dot-error {
  background: #dc2626;
}

.dot-warning {
  background: #d97706;
}

.dot-info {
  background: #0284c7;
}

.dot-clean {
  background: #cbd5e1;
}

.explorer-footer {
  background: #f8fafc;
  border-top: 1px solid #e2e8f0;
  font-size: 11px;
}

.min-w-0 {
  min-width: 0;
}
</style>
