<template>
  <!--
    Shared split layout preserving μPMT's standard left-hand project sidebar
    (Interviews, Generic Diachronic Categories, Detached Models, and Merged
    Generic Synchronic Model) alongside each of the three generic diachronic views.
  -->
  <q-splitter
    v-if="project"
    v-model="splitterModel"
    before-class="print-removed diachronic-sidebar-pane"
    after-class="diachronic-main-pane"
    class="diachronic-view-layout"
    :limits="[12, 45]"
  >
    <template #before>
      <div class="sidebar-scroll-content" @dragstart="onSidebarDragStart">
        <template v-if="!diachronicOnly">
          <div class="sidebar-section-title text-bold">
            {{ t('diachronicViews.common.interviewsTitle') }}
          </div>
          <SidebarInterviewsList
            :project-id="projectId"
            :current-interview-id="activeInterviewId"
          />

          <q-separator class="q-my-xs" />
        </template>

        <SidebarDiachronicModel
          :title="t('diachronicViews.common.genericDiachronicTitle')"
          class="generic-diachronic-categories"
          :project-id="projectId"
          :current-interview-id="activeInterviewId"
          :mode="activeInterviewId ? 'interview' : 'global'"
        />

        <template v-if="!diachronicOnly">
          <q-separator class="q-my-xs" />

          <DetachedModelsRepresentation
            :title="t('diachronicViews.common.detachedModelsTitle')"
            class="upmt-detached-models"
            :project-id="projectId"
            :generic-graphs="genericGraphs"
            :current-interview-id="activeInterviewId"
          />

          <q-separator class="q-my-xs" />

          <SidebarSynchronicModel
            :title="t('diachronicViews.common.mergedSynchronicTitle')"
            :project-id="projectId"
            :generic-graphs="genericGraphs"
            :current-interview-id="activeInterviewId"
          />
        </template>
      </div>
    </template>

    <template #after>
      <slot />
    </template>
  </q-splitter>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { stripContextFromName } from 'components/util'
import { useDiachronicI18n } from 'src/composables/useDiachronicI18n'
import { provideSharedGenericGraphs } from 'src/composables/useSharedGenericGraphs'
import { useProjectStore } from 'stores/projectStore'
import DetachedModelsRepresentation from 'components/DetachedModelsRepresentation.vue'
import SidebarDiachronicModel from './SidebarDiachronicModel.vue'
import SidebarInterviewsList from './SidebarInterviewsList.vue'
import SidebarSynchronicModel from './SidebarSynchronicModel.vue'

defineOptions({
  name: 'DiachronicViewLayout'
})

const props = withDefaults(defineProps<{
  /** Active μPMT project identifier. */
  projectId: string
  /** Optional currently open interview ID (for sidebar counters & active state). */
  currentInterviewId?: string
  /** When true, only renders the Generic Diachronic Categories tree in the left sidebar. */
  diachronicOnly?: boolean
}>(), {
  currentInterviewId: '',
  diachronicOnly: false
})

const { t } = useDiachronicI18n()
const store = useProjectStore()

const splitterModel = ref(18)

const activeInterviewId = computed(() => props.currentInterviewId || '')
const projectIdRef = computed(() => props.projectId)
const project = computed(() => store.getProject(props.projectId))
const genericGraphs = computed(() => store.getGenericSynchronicGraphs(props.projectId))
provideSharedGenericGraphs(projectIdRef, genericGraphs)

/**
 * Show a clean, name-only drag preview when dragging a Generic Synchronic or
 * Generic Diachronic category from the sidebar (instead of the whole tree row
 * with counters, icons, and nested children).
 */
function onSidebarDragStart (event: DragEvent): void {
  const dt = event.dataTransfer
  if (!dt) return
  const types = Array.from(dt.types ?? [])
  const isGsc = types.includes('upmt/genericsynchroniccategory')
  const isGdc = types.includes('upmt/genericdiachroniccategory')
  if (!isGsc && !isGdc) return

  const targetEl = event.target instanceof HTMLElement ? event.target : null
  let label = ''

  if (isGsc) {
    const rawName = dt.getData('upmt/genericsynchroniccategory')
      || targetEl?.closest('[data-genericcategory]')?.getAttribute('data-genericcategory')
      || targetEl?.closest('[data-genericsynchroniccategory]')?.getAttribute('data-genericsynchroniccategory')
      || ''
    label = stripContextFromName(rawName.trim())
  } else if (isGdc) {
    const gdcId = dt.getData('upmt/genericdiachroniccategory')
      || targetEl?.closest('[data-genericdiachroniccategory]')?.getAttribute('data-genericdiachroniccategory')
      || ''
    const gdc = gdcId ? store.getGenericDiachronicCategory(gdcId) : null
    label = (gdc?.name ?? '').trim()
  }

  if (!label) return

  const ghost = document.createElement('div')
  ghost.textContent = label
  Object.assign(ghost.style, {
    position: 'fixed',
    top: '-1000px',
    left: '-1000px',
    padding: '4px 10px',
    background: '#ffffff',
    color: '#0f172a',
    border: '1px solid #3b82f6',
    borderRadius: '6px',
    boxShadow: '0 4px 12px rgba(15, 23, 42, 0.16)',
    fontFamily: 'system-ui, -apple-system, sans-serif',
    fontSize: '12.5px',
    fontWeight: '600',
    whiteSpace: 'nowrap',
    pointerEvents: 'none',
    zIndex: '99999'
  })
  document.body.appendChild(ghost)
  dt.setDragImage(ghost, 12, 14)
  window.requestAnimationFrame(() => {
    ghost.remove()
  })
}
</script>

<style scoped>
.diachronic-view-layout {
  width: 100%;
  height: calc(100vh - 50px);
}

.sidebar-scroll-content {
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 6px 4px 12px 4px;
  background: #fff;
}

.sidebar-section-title {
  padding: 2px 8px;
  font-size: 13.5px;
}

:deep(.diachronic-main-pane) {
  height: 100%;
  overflow: hidden;
}
</style>
