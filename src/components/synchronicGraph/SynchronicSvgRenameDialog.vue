<template>
  <!--
    Category rename dialog with direct access to the project's Generic
    Synchronic hierarchy tree (not just a flat list). Typing filters the tree
    live; clicking a node fills the input; double-clicking validates immediately.
  -->
  <q-dialog
    :model-value="modelValue"
    @update:model-value="emit('update:modelValue', $event)"
  >
    <q-card class="rename-tree-dialog">
      <q-card-section class="row items-center justify-between q-py-sm q-px-md bg-grey-1">
        <span class="text-subtitle2 text-weight-bold">
          {{ t('synchronicSvg.renameDialogTitle') }}
        </span>
        <q-btn flat dense round size="xs" icon="mdi-close" @click="close" />
      </q-card-section>

      <q-card-section class="q-pt-sm q-pb-xs">
        <q-input
          ref="inputRef"
          v-model="draftName"
          dense
          outlined
          autofocus
          clearable
          :label="t('synchronicSvg.renameDialogPlaceholder')"
          @focus="onInputFocus"
          @clear="onClearInput"
          @keyup.enter="confirm"
        >
          <template #prepend>
            <q-icon name="mdi-alpha-s-box-outline" size="18px" color="primary" />
          </template>
        </q-input>
      </q-card-section>

      <!-- Generic Synchronic Hierarchy Tree -->
      <q-card-section class="q-pt-xs q-pb-sm">
        <div class="tree-caption row items-center justify-between q-mb-xs">
          <span>{{ t('synchronicSvg.genericTreeBrowse') }}</span>
          <span class="text-grey-6">{{ flatTreeRows.length }}</span>
        </div>

        <div class="generic-tree-scroll">
          <div
            v-if="flatTreeRows.length === 0"
            class="text-caption text-grey-6 q-pa-sm text-center"
          >
            {{ t('synchronicSvg.noTreeMatches') }}
          </div>
          <div
            v-for="row in flatTreeRows"
            :key="row.key"
            class="tree-row row items-center no-wrap"
            :class="{ 'is-selected': row.cleanName === draftName.trim() }"
            :style="{ paddingLeft: `${row.depth * 16 + 6}px` }"
            @click="selectRow(row.cleanName)"
            @dblclick="selectAndConfirm(row.cleanName)"
          >
            <span v-if="row.depth > 0" class="tree-branch">└</span>
            <q-icon name="mdi-alpha-s-box" size="14px" class="q-mr-xs text-grey-8" />
            <span class="tree-label ellipsis">{{ row.cleanName }}</span>
            <span v-if="row.symbol" class="tree-sym q-ml-xs">{{ row.symbol }}</span>
            <q-space />
            <span v-if="row.count > 0" class="tree-count">{{ row.count }}×</span>
          </div>
        </div>
      </q-card-section>

      <q-card-actions align="right" class="q-px-md q-pb-sm">
        <q-btn flat no-caps :label="t('synchronicSvg.cancel')" @click="close" />
        <q-btn
          unelevated
          no-caps
          color="primary"
          :disable="!draftName || !draftName.trim()"
          :label="t('synchronicSvg.ok')"
          @click="confirm"
        />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import type { QInput } from 'quasar'
import type { GenericCategory, GraphInfo } from 'stores/projectStore'
import { stripContextFromName } from 'components/util'
import { useDiachronicI18n } from 'src/composables/useDiachronicI18n'

defineOptions({
  name: 'SynchronicSvgRenameDialog'
})

const props = defineProps<{
  modelValue: boolean
  initialName: string
  genericGraphs: GraphInfo | null
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
  (e: 'confirm', nextName: string): void
}>()

const { t } = useDiachronicI18n()
const inputRef = ref<QInput | null>(null)
const draftName = ref<string>('')
const hasTypedSinceOpen = ref(false)

watch(
  () => [props.modelValue, props.initialName] as const,
  ([open, initial]) => {
    if (open) {
      draftName.value = initial || ''
      hasTypedSinceOpen.value = false
      void nextTick(() => {
        inputRef.value?.focus()
        const nativeEl = inputRef.value?.nativeEl as HTMLInputElement | undefined
        nativeEl?.select()
      })
    }
  },
  { immediate: true }
)

watch(draftName, (val) => {
  if (val === null || val === undefined) {
    draftName.value = ''
    hasTypedSinceOpen.value = false
    return
  }
  if (val !== (props.initialName || '')) {
    hasTypedSinceOpen.value = true
  }
})

function onInputFocus(event: Event): void {
  const target = event.target as HTMLInputElement | null
  target?.select()
}

function onClearInput(): void {
  draftName.value = ''
  hasTypedSinceOpen.value = false
  void nextTick(() => inputRef.value?.focus())
}

interface TreeRow {
  key: string
  cleanName: string
  depth: number
  symbol: string
  count: number
}

function abstractionSymbol(type?: string): string {
  if (type === 'aggregation') return '◊'
  if (type === 'specialization') return '△'
  return ''
}

const fullTreeRows = computed<TreeRow[]>(() => {
  const roots = props.genericGraphs?.categories ?? []
  const rows: TreeRow[] = []

  function walk(cat: GenericCategory, depth: number, pathKey: string, ancestors: Set<string>): void {
    if (!cat || ancestors.has(cat.name)) return
    const nextAnc = new Set(ancestors)
    nextAnc.add(cat.name)
    const key = `${pathKey}/${cat.name}`
    rows.push({
      key,
      cleanName: stripContextFromName(cat.name),
      depth,
      symbol: abstractionSymbol(cat.abstractionType),
      count: cat.instances?.length ?? 0
    })
    const sortedChildren = [...(cat.children ?? [])].sort((a, b) => a.name.localeCompare(b.name))
    for (const ch of sortedChildren) {
      walk(ch, depth + 1, key, nextAnc)
    }
  }

  const sortedRoots = [...roots].sort((a, b) => a.name.localeCompare(b.name))
  for (const r of sortedRoots) {
    walk(r, 0, '', new Set())
  }
  return rows
})

const flatTreeRows = computed<TreeRow[]>(() => {
  const needle = (draftName.value || '').trim().toLowerCase()
  if (!needle || !hasTypedSinceOpen.value) {
    return fullTreeRows.value
  }
  return fullTreeRows.value.filter((r) => r.cleanName.toLowerCase().includes(needle))
})

function close(): void {
  emit('update:modelValue', false)
}

function confirm(): void {
  const trimmed = (draftName.value || '').trim()
  if (!trimmed) return
  emit('confirm', trimmed)
  close()
}

function selectRow(name: string): void {
  draftName.value = name
}

function selectAndConfirm(name: string): void {
  draftName.value = name
  confirm()
}
</script>

<style scoped>
.rename-tree-dialog {
  width: 420px;
  max-width: 92vw;
}

.tree-caption {
  font-size: 10.5px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: #64748b;
}

.generic-tree-scroll {
  max-height: 270px;
  overflow-y: auto;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  background: #f8fafc;
  padding: 4px 0;
}

.tree-row {
  padding: 4px 8px;
  cursor: pointer;
  font-size: 12.5px;
  color: #1e293b;
  transition: background-color 0.1s ease;
}

.tree-row:hover {
  background: #e2e8f0;
}

.tree-row.is-selected {
  background: #dbeafe;
  color: #1e40af;
  font-weight: 600;
}

.tree-branch {
  color: #94a3b8;
  margin-right: 4px;
  font-family: monospace;
  font-size: 11px;
}

.tree-sym {
  font-size: 11px;
  color: #64748b;
}

.tree-count {
  font-size: 10.5px;
  color: #64748b;
  font-weight: 600;
}
</style>
