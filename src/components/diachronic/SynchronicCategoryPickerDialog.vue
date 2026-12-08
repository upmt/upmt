<template>
  <!--
    Reusable hierarchical category picker dialog allowing the user to browse
    the merged Generic Synchronic hierarchy (with instant search filtering) and
    select a target category to merge into.
  -->
  <q-dialog
    :model-value="modelValue"
    @update:model-value="emit('update:modelValue', $event)"
  >
    <q-card class="category-picker-card column no-wrap">
      <q-card-section class="q-pb-xs">
        <div class="text-subtitle1 text-weight-bold">
          {{ t('diachronicViews.synchronicOrganizer.mergeDialogTitle') }}
        </div>
        <div class="text-caption text-grey-7">
          {{ t('diachronicViews.synchronicOrganizer.mergePickerSubtitle', { source: sourceDisplayName }) }}
        </div>
      </q-card-section>

      <q-card-section class="q-py-xs">
        <q-input
          v-model="search"
          dense
          outlined
          clearable
          autofocus
          :placeholder="t('diachronicViews.synchronicOrganizer.searchPlaceholder')"
        >
          <template #prepend>
            <q-icon name="mdi-magnify" size="16px" />
          </template>
        </q-input>
      </q-card-section>

      <q-card-section class="picker-tree-body col q-pt-xs q-pb-sm">
        <div
          v-if="visibleRows.length === 0"
          class="text-center text-grey-6 q-pa-md text-caption"
        >
          {{ t('diachronicViews.synchronicOrganizer.noMatchingCategories') }}
        </div>

        <template v-else>
          <div
            v-for="row in visibleRows"
            :key="row.rowId"
            class="picker-row row items-center no-wrap"
            :class="{
              selected: selectedTargetKey === row.node.key,
              disabled: row.node.key === excludeKey
            }"
            :style="{ paddingLeft: `${8 + row.depth * 16}px` }"
            @click="onSelectRow(row.node.key)"
            @dblclick="onDoubleClickRow(row.node.key)"
          >
            <q-icon
              v-if="row.hasChildren"
              :name="collapsedSet.has(row.rowId) ? 'mdi-chevron-right' : 'mdi-chevron-down'"
              size="14px"
              class="picker-caret q-mr-xs"
              @click.stop="toggleCollapse(row.rowId)"
            />
            <span v-else class="picker-caret-spacer" />
            <q-icon name="mdi-alpha-s-box" size="14px" class="q-mr-xs text-grey-8" />
            <span class="ellipsis picker-label" :style="{ backgroundColor: row.node.color || 'transparent' }">
              {{ row.node.displayName }}
            </span>
            <span
              v-if="row.node.isContextualized && row.node.parents.length === 1"
              class="text-caption text-grey-6 q-ml-xs ellipsis"
            >
              ({{ row.node.parents[0]!.name }})
            </span>
            <q-space />
            <span class="picker-count-pill">{{ row.node.instanceCount }}</span>
          </div>
        </template>
      </q-card-section>

      <q-separator />

      <q-card-actions align="right" class="q-px-md q-py-sm">
        <q-btn
          flat
          no-caps
          color="grey-8"
          :label="t('diachronicViews.synchronicOrganizer.cancelAction')"
          @click="emit('update:modelValue', false)"
        />
        <q-btn
          unelevated
          no-caps
          color="primary"
          icon="mdi-merge"
          :disable="!selectedTargetNode"
          :label="t('diachronicViews.synchronicOrganizer.mergeAction')"
          @click="onConfirm"
        />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useDiachronicI18n } from 'src/composables/useDiachronicI18n'
import type {
  GenericSynchronicAuditNode,
  SynchronicAuditReport
} from 'src/utils/diachronic/synchronicAudit'

interface PickerTreeRow {
  rowId: string
  node: GenericSynchronicAuditNode
  depth: number
  hasChildren: boolean
}

defineOptions({
  name: 'SynchronicCategoryPickerDialog'
})

const props = defineProps<{
  /** Dialog open state. */
  modelValue: boolean
  /** Complete live synchronic audit report providing the merged hierarchy. */
  report: SynchronicAuditReport
  /** Source category key that cannot be selected as its own merge target. */
  excludeKey: string
  /** Display name of the source category being merged. */
  sourceDisplayName: string
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', open: boolean): void
  (e: 'confirm', targetName: string): void
}>()

const { t } = useDiachronicI18n()

const search = ref('')
const selectedTargetKey = ref<string | null>(null)
const collapsedSet = ref<Set<string>>(new Set())

watch(
  () => props.modelValue,
  (open) => {
    if (open) {
      search.value = ''
      selectedTargetKey.value = null
      collapsedSet.value = new Set()
    }
  }
)

const normalizedQuery = computed(() => (search.value || '').trim().toLowerCase())

function nodeMatches (key: string): boolean {
  if (!normalizedQuery.value) return true
  const node = props.report.nodesByName[key]
  if (!node) return false
  return `${node.displayName} ${node.key}`.toLowerCase().includes(normalizedQuery.value)
}

function subtreeMatches (key: string, visited = new Set<string>()): boolean {
  if (nodeMatches(key)) return true
  if (visited.has(key)) return false
  visited.add(key)
  const node = props.report.nodesByName[key]
  if (!node) return false
  return node.childrenNames.some((ch) => subtreeMatches(ch, visited))
}

function buildRows (rootKeys: string[], prefix: string): PickerTreeRow[] {
  const rows: PickerTreeRow[] = []

  function walk (key: string, depth: number, pathKey: string, ancestors: Set<string>): void {
    const node = props.report.nodesByName[key]
    if (!node || !subtreeMatches(key)) return

    const rowId = `${prefix}:${pathKey}`
    const isCycleStop = ancestors.has(key)
    const visibleChildren = isCycleStop
      ? []
      : node.childrenNames.filter((ch) => subtreeMatches(ch))

    rows.push({
      rowId,
      node,
      depth,
      hasChildren: visibleChildren.length > 0
    })

    if (isCycleStop || (!normalizedQuery.value && collapsedSet.value.has(rowId))) return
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

const visibleRows = computed<PickerTreeRow[]>(() => [
  ...buildRows(props.report.unreachableNames, 'u'),
  ...buildRows(props.report.partialRoots, 'p'),
  ...buildRows(props.report.strictRoots, 's')
])

const selectedTargetNode = computed(() =>
  selectedTargetKey.value ? props.report.nodesByName[selectedTargetKey.value] ?? null : null
)

function toggleCollapse (rowId: string): void {
  const next = new Set(collapsedSet.value)
  if (next.has(rowId)) next.delete(rowId)
  else next.add(rowId)
  collapsedSet.value = next
}

function onConfirm (): void {
  const target = selectedTargetNode.value
  if (!target || target.key === props.excludeKey) return
  emit('confirm', target.displayName)
  emit('update:modelValue', false)
}

function onSelectRow (key: string): void {
  if (key === props.excludeKey) return
  selectedTargetKey.value = key
}

function onDoubleClickRow (key: string): void {
  if (key === props.excludeKey) return
  selectedTargetKey.value = key
  onConfirm()
}
</script>

<style scoped>
.category-picker-card {
  width: 460px;
  max-width: 92vw;
  max-height: 76vh;
}

.picker-tree-body {
  overflow-y: auto;
  min-height: 220px;
  max-height: 46vh;
}

.picker-row {
  min-height: 28px;
  padding: 2px 8px;
  border-radius: 4px;
  cursor: pointer;
  user-select: none;
  font-size: 12.5px;
}

.picker-row:hover:not(.disabled) {
  background: #f1f5f9;
}

.picker-row.selected {
  background: #e3f2fd;
  font-weight: 700;
}

.picker-row.disabled {
  opacity: 0.42;
  cursor: not-allowed;
}

.picker-caret {
  color: #64748b;
  flex-shrink: 0;
}

.picker-caret-spacer {
  display: inline-block;
  width: 18px;
  flex-shrink: 0;
}

.picker-label {
  padding: 0 3px;
  border-radius: 2px;
}

.picker-count-pill {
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
</style>
