<template>
  <div class="generic-synchronic-graph-view">
    <!-- Top header bar -->
    <div class="gsg-header">
      <div class="gsg-header-left">
        <q-icon name="mdi-graph" size="22px" color="primary" />
        <span class="gsg-title">{{ t('diachronicViews.genericSynchronicGraph.title') }}</span>
        <q-badge color="grey-3" text-color="grey-9" class="gsg-stat-badge">
          {{ t('synchronicSvg.statsSummary', { nodes: graphData.nodes.length, edges: graphData.edges.length }) }}
        </q-badge>
        <q-badge
          v-if="rootCount > 0"
          color="blue-grey-1"
          text-color="blue-grey-9"
          class="gsg-stat-badge"
        >
          {{ t('diachronicViews.genericSynchronicGraph.rootsCount', { count: rootCount }) }}
        </q-badge>
        <q-badge
          v-if="genericGraphs.errorCount > 0"
          color="red-1"
          text-color="red-9"
          class="gsg-stat-badge"
        >
          <q-icon name="mdi-alert-circle-outline" size="13px" class="q-mr-xs" />
          {{ t('diachronicViews.genericSynchronicGraph.errorsCount', { count: genericGraphs.errorCount }) }}
        </q-badge>
        <span class="gsg-organizer-hint">
          {{ t('diachronicViews.genericSynchronicGraph.fixIssuesHint') }}
          <router-link
            :to="`/synchronic-organizer/${projectId}`"
            class="gsg-organizer-link"
          >
            <q-icon name="mdi-file-tree-outline" size="14px" class="q-mr-xs" />{{ t('diachronicViews.genericSynchronicGraph.organizerLink') }}
          </router-link>
        </span>
      </div>

      <div class="gsg-header-right">
        <!-- Root subtree filter -->
        <q-select
          v-model="rootFilterName"
          :options="rootFilterOptions"
          :label="t('synchronicSvg.rootFilterLabel')"
          dense
          outlined
          clearable
          emit-value
          map-options
          options-dense
          class="gsg-select gsg-root-select"
        />

        <!-- Quick jump to category -->
        <q-select
          v-model="jumpTargetId"
          :options="filteredCategoryOptions"
          :label="t('diachronicViews.genericSynchronicGraph.jumpToCategory')"
          dense
          outlined
          clearable
          use-input
          input-debounce="100"
          emit-value
          map-options
          options-dense
          class="gsg-select gsg-jump-select"
          @filter="onFilterCategories"
          @update:model-value="onJumpToCategory"
        >
          <template #prepend>
            <q-icon name="mdi-magnify" size="16px" />
          </template>
          <template #no-option>
            <q-item>
              <q-item-section class="text-grey text-caption">
                {{ t('synchronicSvg.noTreeMatches') }}
              </q-item-section>
            </q-item>
          </template>
        </q-select>

        <!-- Export SVG -->
        <q-btn
          flat
          dense
          no-caps
          size="sm"
          icon="mdi-download-outline"
          :label="t('synchronicSvg.exportSvg')"
          color="primary"
          :disable="graphData.nodes.length === 0"
          @click="onExportSvg"
        />
      </div>
    </div>

    <!-- Display comfort toolbar -->
    <div class="gsg-toolbar">
      <!-- Notation: UML / Historic -->
      <div class="gsg-control-group">
        <span class="gsg-control-label">{{ t('synchronicSvg.notationLabel') }}</span>
        <q-btn-toggle
          v-model="notation"
          dense
          no-caps
          unelevated
          size="sm"
          toggle-color="primary"
          color="grey-2"
          text-color="grey-9"
          :options="[
            { label: t('synchronicSvg.notationUml'), value: 'uml' },
            { label: t('synchronicSvg.notationHistoric'), value: 'historic' }
          ]"
        />
      </div>

      <q-separator vertical inset class="q-mx-xs" />

      <!-- Orientation: Horizontal / Vertical -->
      <div class="gsg-control-group">
        <span class="gsg-control-label">{{ t('synchronicSvg.orientationLabel') }}</span>
        <q-btn-toggle
          v-model="orientation"
          dense
          no-caps
          unelevated
          size="sm"
          toggle-color="primary"
          color="grey-2"
          text-color="grey-9"
          :options="[
            { label: t('synchronicSvg.horizontal'), value: 'horizontal', icon: 'mdi-arrow-right' },
            { label: t('synchronicSvg.vertical'), value: 'vertical', icon: 'mdi-arrow-down' }
          ]"
        />
      </div>

      <q-separator vertical inset class="q-mx-xs" />

      <!-- Descriptems: Off / Leaves / All -->
      <div class="gsg-control-group">
        <span class="gsg-control-label">{{ t('synchronicSvg.descriptemsLabel') }}</span>
        <q-btn-toggle
          v-model="descriptemsMode"
          dense
          no-caps
          unelevated
          size="sm"
          toggle-color="primary"
          color="grey-2"
          text-color="grey-9"
          :options="[
            { label: t('synchronicSvg.descNone'), value: 'none' },
            { label: t('synchronicSvg.descLeaves'), value: 'leaves' },
            { label: t('synchronicSvg.descAll'), value: 'all' }
          ]"
        />
      </div>

      <template v-if="descriptemsMode !== 'none'">
        <q-checkbox
          v-model="shortenDescriptems"
          dense
          size="sm"
          :label="t('synchronicSvg.shorten')"
          class="gsg-checkbox"
        />
        <q-checkbox
          v-model="verticalDescriptems"
          dense
          size="sm"
          :label="t('synchronicSvg.verticalDescriptemsShort')"
          class="gsg-checkbox"
        />
      </template>

      <!-- Specialization edges: Straight / Curved (Historic notation only) -->
      <template v-if="notation === 'historic'">
        <q-separator vertical inset class="q-mx-xs" />
        <div class="gsg-control-group">
          <span class="gsg-control-label">{{ t('synchronicSvg.directEdgesLabel') }}</span>
          <q-btn-toggle
            v-model="directEdgeStyle"
            dense
            no-caps
            unelevated
            size="sm"
            toggle-color="primary"
            color="grey-2"
            text-color="grey-9"
            :options="[
              { label: t('synchronicSvg.straight'), value: 'straight' },
              { label: t('synchronicSvg.curved'), value: 'curved' }
            ]"
          />
        </div>
      </template>

      <q-separator vertical inset class="q-mx-xs" />

      <!-- Hide singletons & Compact -->
      <q-checkbox
        v-model="hideSingletons"
        dense
        size="sm"
        :label="t('synchronicSvg.hideSingletons')"
        class="gsg-checkbox"
      />
      <q-checkbox
        v-model="compact"
        dense
        size="sm"
        :label="t('synchronicSvg.compact')"
        class="gsg-checkbox"
      />
    </div>

    <!-- Main interactive SVG graph canvas -->
    <div class="gsg-canvas">
      <SynchronicSvgGraph
        ref="graphRef"
        :data="graphData"
        :notation="notation"
        :orientation="orientation"
        :descriptems-mode="descriptemsMode"
        :shorten-descriptems="shortenDescriptems"
        :vertical-descriptems="verticalDescriptems"
        :direct-edge-style="directEdgeStyle"
        :compact="compact"
        :selected-node-id="selectedNodeId"
        :focused-node-id="focusedNodeId"
        :show-controls="true"
        :show-legend="true"
        :empty-label="t('synchronicSvg.emptyGraph')"
        @node-click="onNodeClick"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useDiachronicI18n } from 'src/composables/useDiachronicI18n'
import { exportFile } from 'quasar'
import { useProjectStore } from 'stores/projectStore'
import type Descriptem from 'stores/models/descriptem'
import { timestampAdd } from 'stores/util'
import { useSharedGenericGraphs } from 'src/composables/useSharedGenericGraphs'
import { buildGraphFromGenericGraphs } from 'src/utils/synchronicGraph/adapters'
import type {
  SynchronicDescriptemsMode,
  SynchronicDirectEdgeStyle,
  SynchronicGraphNode,
  SynchronicNotation,
  SynchronicOrientation
} from 'src/utils/synchronicGraph/types'
import SynchronicSvgGraph from 'components/synchronicGraph/SynchronicSvgGraph.vue'

defineOptions({
  name: 'GenericSynchronicGraphView'
})

const props = defineProps<{
  /** Active μPMT project identifier. */
  projectId: string
}>()

const { t } = useDiachronicI18n()
const store = useProjectStore()

const projectIdRef = computed(() => props.projectId)
const genericGraphs = useSharedGenericGraphs(projectIdRef)

// Display comfort controls (purely visual local state)
const notation = ref<SynchronicNotation>('uml')
const orientation = ref<SynchronicOrientation>('horizontal')
const descriptemsMode = ref<SynchronicDescriptemsMode>('none')
const shortenDescriptems = ref(true)
const verticalDescriptems = ref(false)
const directEdgeStyle = ref<SynchronicDirectEdgeStyle>('straight')
const hideSingletons = ref(false)
const compact = ref(false)
const rootFilterName = ref<string | null>(null)
const jumpTargetId = ref<string | null>(null)
const selectedNodeId = ref<string | null>(null)
const focusedNodeId = ref<string | null>(null)
const categoryFilterQuery = ref('')

interface SynchronicSvgGraphHandle {
  focusNode: (nodeId: string) => void
  exportSvgMarkup: () => string
}

const graphRef = ref<SynchronicSvgGraphHandle | null>(null)

/**
 * Lazily map SSC id -> Descriptems only when descriptems display is enabled,
 * keeping initial rendering instant on large projects such as STH_2S.
 */
const descriptemsBySscId = computed<Record<string, Descriptem[]> | undefined>(() => {
  if (descriptemsMode.value === 'none') return undefined
  const map: Record<string, Descriptem[]> = {}
  for (const d of store.getDescriptemsByProject(props.projectId)) {
    const parentId = d.justification?.parentId
    if (!parentId) continue
    if (!map[parentId]) {
      map[parentId] = []
    }
    map[parentId].push(d)
  }
  return map
})

const projectName = computed(() => store.getProject(props.projectId)?.name ?? 'synchronic-graph')

const graphData = computed(() => {
  const opts: {
    title: string
    descriptemsBySscId?: Record<string, Descriptem[]>
    hideSingletons: boolean
    rootFilterName: string | null
  } = {
    title: projectName.value,
    hideSingletons: hideSingletons.value,
    rootFilterName: rootFilterName.value
  }
  if (descriptemsBySscId.value) {
    opts.descriptemsBySscId = descriptemsBySscId.value
  }
  return buildGraphFromGenericGraphs(genericGraphs.value, opts)
})

const rootCount = computed(() => graphData.value.rootIds.length)

/** Sorted root categories available for subtree filtering. */
const rootFilterOptions = computed(() => {
  const allEntries = Object.values(genericGraphs.value.byName ?? {})
  const childSet = new Set<string>()
  for (const gc of allEntries) {
    for (const ch of gc.childrenNames ?? []) {
      childSet.add(ch)
    }
  }
  const roots = allEntries
    .filter((gc) => gc.isRoot || !childSet.has(gc.name))
    .sort((a, b) => a.name.localeCompare(b.name))
  return roots.map((gc) => ({
    label: `${gc.name} (${gc.instances?.length ?? 0})`,
    value: gc.name
  }))
})

const allCategoryOptions = computed(() =>
  [...graphData.value.nodes]
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((n) => ({
      label: n.instanceCount ? `${n.name} (${n.instanceCount})` : n.name,
      value: n.id
    }))
)

const filteredCategoryOptions = computed(() => {
  const q = categoryFilterQuery.value.trim().toLowerCase()
  if (!q) return allCategoryOptions.value.slice(0, 80)
  return allCategoryOptions.value
    .filter((opt) => opt.label.toLowerCase().includes(q))
    .slice(0, 80)
})

function onFilterCategories (val: string, update: (fn: () => void) => void): void {
  update(() => {
    categoryFilterQuery.value = val
  })
}

function onJumpToCategory (nodeId: string | null): void {
  if (!nodeId) {
    focusedNodeId.value = null
    return
  }
  selectedNodeId.value = nodeId
  focusedNodeId.value = nodeId
  graphRef.value?.focusNode(nodeId)
}

function onNodeClick (node: SynchronicGraphNode): void {
  selectedNodeId.value = node.id
  focusedNodeId.value = node.id
}

function onExportSvg (): void {
  const markup = graphRef.value?.exportSvgMarkup()
  if (!markup) return
  const safeName = projectName.value.replace(/[^a-zA-Z0-9_-]+/g, '_')
  exportFile(timestampAdd(`${safeName}_synchronic_graph.svg`), markup, 'image/svg+xml')
}
</script>

<style scoped>
.generic-synchronic-graph-view {
  display: flex;
  flex-direction: column;
  height: calc(100vh - 50px);
  width: 100%;
  background: #f8fafc;
  overflow: hidden;
}

.gsg-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
  padding: 8px 14px;
  background: #ffffff;
  border-bottom: 1px solid #e2e8f0;
  flex-shrink: 0;
}

.gsg-header-left {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.gsg-title {
  font-size: 15px;
  font-weight: 600;
  color: #0f172a;
}

.gsg-stat-badge {
  font-size: 11px;
  font-weight: 500;
  padding: 3px 7px;
}

.gsg-organizer-hint {
  font-size: 12px;
  color: #475569;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.gsg-organizer-link {
  color: #1976d2;
  font-weight: 600;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
}

.gsg-organizer-link:hover {
  text-decoration: underline;
}

.gsg-header-right {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.gsg-select {
  min-width: 190px;
  max-width: 240px;
}

.gsg-toolbar {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  padding: 6px 14px;
  background: #ffffff;
  border-bottom: 1px solid #e2e8f0;
  flex-shrink: 0;
}

.gsg-control-group {
  display: flex;
  align-items: center;
  gap: 6px;
}

.gsg-control-label {
  font-size: 12px;
  font-weight: 500;
  color: #475569;
  white-space: nowrap;
}

.gsg-checkbox {
  font-size: 12px;
  color: #334155;
}

.gsg-canvas {
  flex: 1 1 auto;
  min-height: 0;
  width: 100%;
  position: relative;
}
</style>
