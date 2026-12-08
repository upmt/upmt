<template>
  <!--
    Hybrid workspace for organizing and cleaning up μPMT's merged Generic
    Synchronic Model directly in the underlying specific models (single-Undo
    atomic transactions, zero detached models).
  -->
  <div class="synchronic-organizer-root column no-wrap">
    <!-- Top Header Bar -->
    <div class="view-header-bar row items-center justify-between q-px-md q-py-xs bg-white">
      <div class="row items-center q-gutter-sm no-wrap min-w-0">
        <div class="row items-center no-wrap nav-history-group">
          <q-btn
            flat
            dense
            round
            size="sm"
            icon="mdi-arrow-left"
            color="grey-8"
            :disable="!canGoBack"
            :aria-label="t('diachronicViews.synchronicOrganizer.navBackTooltip')"
            @click="goBack"
          >
            <q-tooltip>{{ t('diachronicViews.synchronicOrganizer.navBackTooltip') }}</q-tooltip>
          </q-btn>
          <q-btn
            flat
            dense
            round
            size="sm"
            icon="mdi-arrow-right"
            color="grey-8"
            :disable="!canGoForward"
            :aria-label="t('diachronicViews.synchronicOrganizer.navForwardTooltip')"
            @click="goForward"
          >
            <q-tooltip>{{ t('diachronicViews.synchronicOrganizer.navForwardTooltip') }}</q-tooltip>
          </q-btn>
        </div>
        <q-separator vertical inset class="q-mx-xs" />
        <q-icon name="mdi-file-tree-outline" color="primary" size="sm" />
        <span class="text-subtitle1 text-weight-bold ellipsis">
          {{ t('diachronicViews.synchronicOrganizer.title') }}
        </span>
        <span class="text-caption text-grey-7 gt-sm">
          {{ t('diachronicViews.synchronicOrganizer.subtitle') }}
        </span>
      </div>

      <div class="row items-center q-gutter-xs">
        <q-btn-toggle
          v-model="notation"
          dense
          no-caps
          unelevated
          size="xs"
          toggle-color="primary"
          color="grey-2"
          text-color="grey-9"
          :options="[
            { label: t('synchronicSvg.notationUml'), value: 'uml' },
            { label: t('synchronicSvg.notationHistoric'), value: 'historic' }
          ]"
        />
        <q-separator vertical inset class="q-mx-xs" />
        <q-badge color="blue-1" text-color="primary" class="text-weight-bold">
          {{ t('diachronicViews.synchronicOrganizer.headerStats', {
            categories: auditReport.counts.totalCategories,
            instances: auditReport.counts.totalInstances
          }) }}
        </q-badge>
        <q-btn
          flat
          dense
          no-caps
          size="sm"
          color="primary"
          icon="mdi-help-circle-outline"
          :label="t('diachronicViews.synchronicOrganizer.helpButtonLabel')"
          @click="helpDialogOpen = true"
        >
          <q-tooltip>{{ t('diachronicViews.synchronicOrganizer.helpButtonTooltip') }}</q-tooltip>
        </q-btn>
      </div>
    </div>

    <!-- Reusable Audit Summary & Filter Bar -->
    <SynchronicAuditSummaryBar
      v-model:active-filter="activeFilter"
      v-model:search-query="searchQuery"
      :counts="auditReport.counts"
    />

    <!-- Main Hybrid Split: Hierarchy / Audit Explorer (left) + Inspector & Verbatims (right) -->
    <div class="col organizer-body overflow-hidden">
      <q-splitter
        v-model="splitterRatio"
        class="organizer-splitter"
        before-class="column no-wrap overflow-hidden full-height"
        after-class="column no-wrap overflow-hidden full-height"
        :limits="[18, 42]"
      >
        <template #before>
          <SynchronicHierarchyTree
            :report="auditReport"
            :filtered-keys="filteredKeys"
            :selected-key="selectedKey"
            :has-active-filter="activeFilter !== 'all'"
            @select="selectedKey = $event"
            @drop-category="onDropCategory"
          />
        </template>

        <template #after>
          <SynchronicCategoryInspector
            :node="selectedNode"
            :report="auditReport"
            :records-by-model-id="recordsByModelId"
            :all-category-keys="allCategoryKeys"
            :preferred-issue-filter="activeFilter"
            :notation="notation"
            @select-category="selectedKey = $event"
            @rename-or-merge="onRenameOrMerge"
            @merge-into="onRenameOrMerge"
            @unify-abstraction="onUnifyAbstraction"
            @toggle-slash="onToggleSlash"
            @harmonize-color="onHarmonizeColor"
            @group-under-parent="onGroupUnderParent"
            @group-roots-under-parent="onGroupRootsUnderParent"
            @delete-category="onDeleteCategory"
            @open-moment="onOpenMoment"
          />
        </template>
      </q-splitter>
    </div>

    <SynchronicAuditHelpDialog v-model="helpDialogOpen" />
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, toRef, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useQuasar } from 'quasar'
import { useInterfaceStore } from 'stores/interface'
import { useHistory } from 'stores/plugins/piniaHistory'
import { useDiachronicI18n } from 'src/composables/useDiachronicI18n'
import { useSynchronicAuditData } from 'src/composables/useSynchronicAuditData'
import { useSynchronicMutations } from 'src/composables/useSynchronicMutations'
import type { SynchronicAuditFilter } from 'src/utils/diachronic/synchronicAudit'
import type { SynchronicNotation } from 'src/utils/synchronicGraph/types'
import SynchronicAuditSummaryBar from './SynchronicAuditSummaryBar.vue'
import SynchronicAuditHelpDialog from './SynchronicAuditHelpDialog.vue'
import SynchronicHierarchyTree from './SynchronicHierarchyTree.vue'
import SynchronicCategoryInspector from './SynchronicCategoryInspector.vue'

defineOptions({
  name: 'SynchronicOrganizerView'
})

const props = defineProps<{
  /** Active μPMT project identifier. */
  projectId: string
}>()

const $q = useQuasar()
const route = useRoute()
const router = useRouter()
const istore = useInterfaceStore()
const history = useHistory()
const { t } = useDiachronicI18n()

const { auditReport, recordsByModelId, allCategoryKeys } = useSynchronicAuditData(toRef(props, 'projectId'))
const {
  renameOrMergeInstances,
  unifyAbstractionType,
  toggleContextualizeInstances,
  unifyCategoryColor,
  reparentInstancesUnderCategory,
  deleteCategoryInstances
} = useSynchronicMutations()

const activeFilter = ref<SynchronicAuditFilter>('all')
const searchQuery = ref('')
const selectedKey = ref<string | null>(null)
const splitterRatio = ref(26)
const helpDialogOpen = ref(false)
const notation = ref<SynchronicNotation>('uml')
let lastSidebarHighlightedEls: HTMLElement[] = []

// Local internal Back/Forward navigation history (UI-only; never touches piniaHistory)
const navHistory = ref<string[]>([])
const navIndex = ref(-1)
let isNavigatingHistory = false

function findPreviousValidNavIndex (): number {
  const nodes = auditReport.value.nodesByName
  for (let i = navIndex.value - 1; i >= 0; i--) {
    const key = navHistory.value[i]
    if (key && nodes[key] && key !== selectedKey.value) return i
  }
  return -1
}

function findNextValidNavIndex (): number {
  const nodes = auditReport.value.nodesByName
  for (let i = navIndex.value + 1; i < navHistory.value.length; i++) {
    const key = navHistory.value[i]
    if (key && nodes[key] && key !== selectedKey.value) return i
  }
  return -1
}

const canGoBack = computed(() => findPreviousValidNavIndex() !== -1)
const canGoForward = computed(() => findNextValidNavIndex() !== -1)

function goBack (): void {
  const idx = findPreviousValidNavIndex()
  if (idx === -1) return
  isNavigatingHistory = true
  navIndex.value = idx
  selectedKey.value = navHistory.value[idx] ?? null
  isNavigatingHistory = false
}

function goForward (): void {
  const idx = findNextValidNavIndex()
  if (idx === -1) return
  isNavigatingHistory = true
  navIndex.value = idx
  selectedKey.value = navHistory.value[idx] ?? null
  isNavigatingHistory = false
}

/**
 * Highlight ALL occurrences of the selected generic category inside μPMT's
 * left project sidebar (`Merged generic synchronic model`), auto-expanding any
 * collapsed ancestor expansion items so the first occurrence is scrolled into view.
 */
async function focusCategoryInLeftSidebar (categoryKey: string | null): Promise<void> {
  for (const el of lastSidebarHighlightedEls) {
    el.style.outline = ''
    el.style.borderRadius = ''
  }
  lastSidebarHighlightedEls = []
  if (!categoryKey) return

  const sidebar = document.querySelector('.diachronic-sidebar-pane')
  if (!sidebar) return

  const containers = sidebar.querySelectorAll<HTMLElement>('[data-genericcategory]')
  const targets: HTMLElement[] = []
  for (const el of containers) {
    if (el.getAttribute('data-genericcategory') === categoryKey) {
      targets.push(el)
    }
  }
  if (!targets.length) return

  // Expand any collapsed ancestor expansion items of the first matching occurrence
  let cursor: HTMLElement | null = targets[0]!.parentElement
  let expandedAny = false
  while (cursor && cursor !== sidebar) {
    if (cursor.classList.contains('expansion-body') && cursor.style.display === 'none') {
      const parentItem = cursor.parentElement
      const toggleBtn = parentItem?.querySelector<HTMLElement>(':scope > .expansion-header .expansion-icon')
      if (toggleBtn) {
        toggleBtn.click()
        expandedAny = true
      }
    }
    cursor = cursor.parentElement
  }
  if (expandedAny) {
    await nextTick()
  }

  for (const target of targets) {
    const headerEl = target.querySelector<HTMLElement>('.genericsynchroniccategory-name') ?? target
    headerEl.style.outline = '2px solid #1976d2'
    headerEl.style.borderRadius = '3px'
    lastSidebarHighlightedEls.push(headerEl)
  }

  lastSidebarHighlightedEls[0]?.scrollIntoView({ behavior: 'smooth', block: 'center' })
}

watch(selectedKey, (key) => {
  if (key && !isNavigatingHistory) {
    const current = navHistory.value[navIndex.value]
    if (current !== key) {
      const nextStack = navHistory.value.slice(0, navIndex.value + 1)
      nextStack.push(key)
      // Cap local navigation history to keep memory bounded
      if (nextStack.length > 100) {
        nextStack.shift()
      }
      navHistory.value = nextStack
      navIndex.value = nextStack.length - 1
    }
  }
  void focusCategoryInLeftSidebar(key)
}, { immediate: true })

const filteredKeys = computed<string[]>(() => {
  const query = searchQuery.value.trim().toLowerCase()
  const filter = activeFilter.value
  const nodes = auditReport.value.nodesByName

  return allCategoryKeys.value.filter((key) => {
    const node = nodes[key]
    if (!node) return false

    if (query) {
      const hay = `${node.displayName} ${node.key}`.toLowerCase()
      if (!hay.includes(query)) return false
    }

    if (filter === 'all') return true
    if (filter === 'error' || filter === 'warning' || filter === 'info') {
      return node.issues.some((iss) => iss.severity === filter)
    }
    return node.issues.some((iss) => iss.type === filter)
  })
})

const selectedNode = computed(() =>
  selectedKey.value ? auditReport.value.nodesByName[selectedKey.value] ?? null : null
)

// Apply deep-linked `?category=<genericKey>` query param when navigating from another view
watch(
  [() => route.query.category, () => auditReport.value.nodesByName],
  ([rawCat, nodesByName]) => {
    const requested = typeof rawCat === 'string' ? rawCat : ''
    if (requested && nodesByName[requested]) {
      activeFilter.value = 'all'
      searchQuery.value = ''
      selectedKey.value = requested
    }
  },
  { immediate: true }
)

// Keep selection valid and aligned with the active filter after filter changes, renames, or Undo/Redo
watch(
  [filteredKeys, () => auditReport.value.nodesByName],
  () => {
    if (!filteredKeys.value.length) {
      if (selectedKey.value && !auditReport.value.nodesByName[selectedKey.value]) {
        selectedKey.value = null
      }
      return
    }
    if (!selectedKey.value || !filteredKeys.value.includes(selectedKey.value)) {
      selectedKey.value = filteredKeys.value[0] ?? null
    }
  },
  { immediate: true }
)

/**
 * Locate the current generic category key that contains `instanceId` after a
 * mutation (handles contextualized `/` key changes cleanly).
 */
function findKeyForInstanceId (instanceId: string | undefined): string | null {
  if (!instanceId) return null
  for (const [key, node] of Object.entries(auditReport.value.nodesByName)) {
    if (node.instances.some((i) => i.id === instanceId)) {
      return key
    }
  }
  return null
}

function onRenameOrMerge (payload: { sourceKey: string; targetName: string }): void {
  const source = auditReport.value.nodesByName[payload.sourceKey]
  if (!source) return
  const targetNode = auditReport.value.nodesByName[payload.targetName]
  const firstInstId = source.instances[0]?.id
  const ok = renameOrMergeInstances(
    source.instances.map((i) => i.id),
    source.displayName,
    payload.targetName,
    targetNode ? targetNode.color : undefined
  )
  if (ok) {
    selectedKey.value = findKeyForInstanceId(firstInstId) ?? payload.targetName
    $q.notify({
      type: 'positive',
      message: t('diachronicViews.synchronicOrganizer.renamedNotify', {
        source: source.displayName,
        target: payload.targetName,
        count: source.instanceCount
      }),
      timeout: 2400
    })
  }
}

function onUnifyAbstraction (payload: {
  categoryKey: string
  targetType: '' | 'aggregation' | 'specialization'
}): void {
  const node = auditReport.value.nodesByName[payload.categoryKey]
  if (!node) return
  const internalIds = node.instances
    .filter((i) => i.childrenGenericNames.length > 0)
    .map((i) => i.id)
  if (!internalIds.length) return
  if (unifyAbstractionType(internalIds, node.displayName, payload.targetType)) {
    $q.notify({
      type: 'positive',
      message: t('diachronicViews.synchronicOrganizer.unifiedAbstractionNotify', {
        category: node.displayName,
        type: payload.targetType || 'generic'
      }),
      timeout: 2200
    })
  }
}

function onToggleSlash (payload: { categoryKey: string; enable: boolean }): void {
  const node = auditReport.value.nodesByName[payload.categoryKey]
  if (!node) return
  const baseName = node.displayName.replace(/\/$/, '')
  const eligibleInstances = payload.enable
    ? node.instances.filter((i) => !i.isRootInstance)
    : node.instances
  const firstUpdatedId = eligibleInstances[0]?.id

  const result = toggleContextualizeInstances(
    node.instances.map((i) => ({
      id: i.id,
      rawName: i.rawName,
      isRootInstance: i.isRootInstance
    })),
    node.displayName,
    payload.enable
  )
  if (result.updatedCount > 0) {
    const nextKey = findKeyForInstanceId(firstUpdatedId)
    if (nextKey) {
      selectedKey.value = nextKey
    }

    if (payload.enable) {
      const updatedIdSet = new Set(eligibleInstances.map((i) => i.id))
      const createdGroupCount = Object.values(auditReport.value.nodesByName).filter((n) =>
        n.instances.some((i) => updatedIdSet.has(i.id))
      ).length

      $q.notify({
        type: 'positive',
        message: result.skippedRootCount > 0
          ? t('diachronicViews.synchronicOrganizer.contextualizedWithRootsNotify', {
            category: baseName,
            groups: createdGroupCount,
            count: result.updatedCount,
            skipped: result.skippedRootCount
          })
          : t('diachronicViews.synchronicOrganizer.contextualizedSplitNotify', {
            category: baseName,
            groups: createdGroupCount,
            count: result.updatedCount
          }),
        timeout: 4200
      })
    } else {
      $q.notify({
        type: 'positive',
        message: t('diachronicViews.synchronicOrganizer.decontextualizedNotify', {
          category: node.displayName
        }),
        timeout: 2400
      })
    }
  }
}

function onHarmonizeColor (payload: { categoryKey: string; color: string }): void {
  const node = auditReport.value.nodesByName[payload.categoryKey]
  if (!node) return
  if (unifyCategoryColor(node.instances.map((i) => i.id), node.displayName, payload.color)) {
    $q.notify({
      type: 'positive',
      message: t('diachronicViews.synchronicOrganizer.harmonizedColorNotify', {
        category: node.displayName
      }),
      timeout: 2200
    })
  }
}

function onGroupRootsUnderParent (payload: { categoryKey: string; parentName: string }): void {
  const node = auditReport.value.nodesByName[payload.categoryKey]
  if (!node) return
  const rootInsts = node.instances.filter((i) => i.isRootInstance)
  if (!rootInsts.length) return
  const trimmedParent = payload.parentName.trim()
  const existingParent = auditReport.value.nodesByName[trimmedParent]
  const firstInstId = rootInsts[0]?.id
  const ok = reparentInstancesUnderCategory(
    rootInsts.map((i) => ({
      id: i.id,
      specificSynchronicModelId: i.specificSynchronicModelId,
      interviewId: i.interviewId
    })),
    node.displayName,
    trimmedParent,
    props.projectId,
    existingParent?.dominantAbstractionType ?? '',
    existingParent?.color ?? ''
  )
  if (ok) {
    const nextKey = findKeyForInstanceId(firstInstId)
    if (nextKey) selectedKey.value = nextKey
    $q.notify({
      type: 'positive',
      message: t('diachronicViews.synchronicOrganizer.groupedRootsUnderNotify', {
        count: rootInsts.length,
        category: node.displayName,
        parent: trimmedParent
      }),
      timeout: 2400
    })
  }
}

function onDeleteCategory (categoryKey: string): void {
  const node = auditReport.value.nodesByName[categoryKey]
  if (!node) return
  const ok = deleteCategoryInstances(
    node.instances.map((i) => i.id),
    node.displayName || categoryKey
  )
  if (ok) {
    // Move to the next remaining default_name category, or return to the general view
    const remainingDefault = Object.keys(auditReport.value.nodesByName)
      .filter((k) => auditReport.value.nodesByName[k]?.issues.some((i) => i.type === 'default_name'))
      .sort((a, b) => a.localeCompare(b))

    if (remainingDefault.length > 0) {
      selectedKey.value = remainingDefault[0]!
    } else {
      activeFilter.value = 'all'
      searchQuery.value = ''
      selectedKey.value = allCategoryKeys.value[0] ?? null
    }

    $q.notify({
      type: 'positive',
      message: t('diachronicViews.synchronicOrganizer.deletedNotify', {
        category: node.displayName || categoryKey,
        count: node.instanceCount
      }),
      timeout: 2400
    })
  }
}

function onGroupUnderParent (payload: { categoryKey: string; parentName: string }): void {
  const node = auditReport.value.nodesByName[payload.categoryKey]
  if (!node) return
  const trimmedParent = payload.parentName.trim()
  const existingParent = auditReport.value.nodesByName[trimmedParent]
  const firstInstId = node.instances[0]?.id
  const ok = reparentInstancesUnderCategory(
    node.instances.map((i) => ({
      id: i.id,
      specificSynchronicModelId: i.specificSynchronicModelId,
      interviewId: i.interviewId
    })),
    node.displayName,
    trimmedParent,
    props.projectId,
    existingParent?.dominantAbstractionType ?? '',
    existingParent?.color ?? ''
  )
  if (ok) {
    const nextKey = findKeyForInstanceId(firstInstId)
    if (nextKey) selectedKey.value = nextKey
    $q.notify({
      type: 'positive',
      message: t('diachronicViews.synchronicOrganizer.groupedUnderNotify', {
        category: node.displayName,
        parent: trimmedParent
      }),
      timeout: 2400
    })
  }
}

function onDropCategory (payload: { sourceKey: string; targetKey: string }): void {
  const source = auditReport.value.nodesByName[payload.sourceKey]
  const target = auditReport.value.nodesByName[payload.targetKey]
  if (!source || !target) return

  $q.dialog({
    title: t('diachronicViews.synchronicOrganizer.dropChoiceTitle'),
    message: t('diachronicViews.synchronicOrganizer.dropChoiceMessage', {
      source: source.displayName,
      target: target.displayName
    }),
    options: {
      type: 'radio',
      model: 'reparent',
      items: [
        {
          label: t('diachronicViews.synchronicOrganizer.dropOptionReparent', {
            source: source.displayName,
            target: target.displayName
          }),
          value: 'reparent'
        },
        {
          label: t('diachronicViews.synchronicOrganizer.dropOptionMerge', {
            source: source.displayName,
            target: target.displayName
          }),
          value: 'merge'
        }
      ]
    },
    cancel: true,
    persistent: true
  }).onOk((choice: string) => {
    if (choice === 'merge') {
      onRenameOrMerge({ sourceKey: source.key, targetName: target.displayName })
    } else {
      onGroupUnderParent({ categoryKey: source.key, parentName: target.displayName })
    }
  })
}

function onOpenMoment (payload: {
  interviewId: string
  momentId: string
  modelId: string
}): void {
  if (!payload.interviewId) return
  if (payload.momentId) {
    istore.setHighlightedMomentId(payload.momentId)
  }
  if (payload.modelId) {
    istore.setEditedSpecificSynchronicModelId(payload.modelId)
  }
  void router.push({
    name: 'interview-detail',
    params: {
      projectId: props.projectId,
      interviewId: payload.interviewId
    }
  })
}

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
  void focusCategoryInLeftSidebar(null)
})
</script>

<style scoped>
.synchronic-organizer-root {
  width: 100%;
  height: calc(100vh - 50px);
  background: #fafafa;
  overflow: hidden;
}

.view-header-bar {
  border-bottom: 1px solid #dcdcdc;
  min-height: 42px;
}

.organizer-body {
  min-height: 0;
}

.organizer-splitter {
  width: 100%;
  height: 100%;
}

.min-w-0 {
  min-width: 0;
}
</style>
