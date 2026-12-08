<template>
  <!--
    Harmonized Generic Synchronic Category tree node for the left sidebar:
    - Uses the unified `SynchronicColorPicker` trailing on hover with atomic Undo/Redo
    - Single clickable entry per occurrence in the 1st pill menu: centers on the
      moment, highlights the specific category in both the moment's mini-graph
      and the full synchronic graph (opening it automatically)
    - Styled 3-dots (`⋮`) menu with Rename (atomic), Delete (with warning dialog
      showing affected generic categories, specific instances, and moments +
      Cancel + atomic Undo/Redo), and a compact list of all associated descriptems
  -->
  <div
    v-if="genericcategory"
    class="genericsynchroniccategory-container row"
    :data-genericcategory="genericcategory.name"
  >
    <custom-expansion-item
      class="genericsynchroniccategory-body"
      :expand-icon-class="{ invisible: genericcategory.children?.length === 0 }"
    >
      <template #header>
        <DragElement
          class="genericsynchroniccategory-name"
          :class="{ 'has-error': genericcategory.errors?.length }"
          :style="{ backgroundColor: genericcategory.color || 'transparent' }"
          type="genericsynchroniccategory"
          :data="genericcategory.name"
        >
          <q-icon
            class="genericsynchroniccategory-handle"
            size="xs"
            name="mdi-alpha-s-box"
          />
          <q-icon
            v-if="isSpecialization"
            size="xs"
            name="mdi-triangle-outline"
          />
          <q-icon
            v-if="isAggregation"
            size="xs"
            name="mdi-cards-diamond-outline"
          />

          <q-tooltip
            v-if="genericcategory.errors?.length"
            class="bg-red-5"
            anchor="top right"
            self="top left"
          >
            <div v-for="(error, key) in genericcategory.errors" :key="key">
              {{ error }}
            </div>
          </q-tooltip>

          <span class="genericsynchroniccategory-label">
            <span class="gsc-name-text">
              {{ displayName }}
            </span>

            <!-- 1st pill: current interview occurrences (single link per occurrence) -->
            <q-btn
              :title="currentInterviewMomentsLabel"
              size="xs"
              round
              dense
              class="gsc-count-pill"
              @click.stop
            >
              <q-menu
                v-model="currentMenuOpen"
                class="gsc-pill-menu"
                anchor="bottom left"
                self="top left"
              >
                <div class="gsc-ctx-menu" @click.stop>
                  <div class="gsc-ctx-header row items-center justify-between no-wrap">
                    <span class="gsc-ctx-title ellipsis">
                      {{ t('diachronicViews.synchronicModel.currentInterviewMomentsTitle') }}
                    </span>
                  </div>
                  <q-list dense class="gsc-ctx-list">
                    <q-item
                      v-for="occ in currentInterviewOccurrences"
                      :key="occ.sscId"
                      v-close-popup
                      clickable
                      @click="focusOccurrence(occ)"
                    >
                      <q-item-section avatar class="gsc-ctx-avatar">
                        <q-icon
                          name="mdi-alpha-d-box-outline"
                          size="15px"
                          :style="{
                            backgroundColor: occ.momentColor || 'transparent',
                            borderRadius: '3px'
                          }"
                        />
                      </q-item-section>
                      <q-item-section class="ellipsis">
                        {{ occ.momentName }}
                      </q-item-section>
                    </q-item>
                    <q-item
                      v-if="currentInterviewOccurrences.length === 0"
                      class="text-grey-6 text-caption"
                    >
                      <q-item-section>
                        {{ t('diachronicViews.synchronicModel.noMoments') }}
                      </q-item-section>
                    </q-item>
                  </q-list>
                </div>
              </q-menu>
              {{ currentInterviewOccurrences.length }}
            </q-btn>
            <span class="gsc-pill-sep">/</span>
            <!-- 2nd pill: total occurrences across interviews & detached models -->
            <q-btn
              :title="momentsLabel"
              size="xs"
              round
              dense
              class="gsc-count-pill"
              @click.stop
            >
              <q-menu
                v-model="allMenuOpen"
                class="gsc-pill-menu"
                anchor="bottom left"
                self="top left"
              >
                <div class="gsc-ctx-menu" @click.stop>
                  <div class="gsc-ctx-header row items-center justify-between no-wrap">
                    <span class="gsc-ctx-title ellipsis">
                      {{ t('diachronicViews.synchronicModel.allOccurrencesTitle') }}
                    </span>
                  </div>
                  <q-list dense class="gsc-ctx-list">
                    <q-item
                      v-for="entry in interviewCounts"
                      :key="entry.interviewId"
                      v-close-popup
                      clickable
                      :active="entry.interviewId === currentInterviewId"
                      :to="interviewRoute(entry.interviewId)"
                      @click="switchInterview(entry.interviewId)"
                    >
                      <q-item-section avatar class="gsc-ctx-avatar">
                        <q-icon name="mdi-comment-text-outline" size="15px" color="primary" />
                      </q-item-section>
                      <q-item-section class="ellipsis">
                        {{ entry.label }}
                      </q-item-section>
                      <q-item-section side class="gsc-count-side">
                        {{ entry.count }}
                      </q-item-section>
                    </q-item>

                    <q-item
                      v-for="dm in detachedModelEntries"
                      :key="dm.modelId"
                      v-close-popup
                      clickable
                      @click="openDetachedModel(dm.modelId)"
                    >
                      <q-item-section avatar class="gsc-ctx-avatar">
                        <q-icon name="mdi-cube-outline" size="15px" color="teal-7" />
                      </q-item-section>
                      <q-item-section class="ellipsis">
                        {{ dm.name }}
                      </q-item-section>
                      <q-item-section side class="gsc-count-side">
                        {{ dm.count }}
                      </q-item-section>
                    </q-item>

                    <q-item
                      v-if="interviewCounts.length === 0 && detachedModelEntries.length === 0"
                      class="text-grey-6 text-caption"
                    >
                      <q-item-section>
                        {{ t('diachronicViews.synchronicModel.noMoments') }}
                      </q-item-section>
                    </q-item>
                  </q-list>
                </div>
              </q-menu>
              {{ moments.length + detachedModelInfos.length }}
            </q-btn>
          </span>

          <q-space />

          <!-- Harmonized 3-dots context menu -->
          <q-btn
            flat
            dense
            round
            size="xs"
            icon="mdi-dots-vertical"
            class="gsc-menu-btn"
            :class="{ 'is-menu-open': menuOpen }"
            @click.stop
          >
            <q-menu
              v-model="menuOpen"
              anchor="bottom right"
              self="top right"
            >
              <div class="gsc-ctx-menu gsc-ctx-menu-wide" @click.stop>
                <div class="gsc-ctx-header row items-center justify-between no-wrap">
                  <div class="row items-center no-wrap ellipsis">
                    <q-icon
                      name="mdi-alpha-s-box"
                      size="15px"
                      class="q-mr-xs text-primary"
                    />
                    <span class="gsc-ctx-title ellipsis">{{ displayName }}</span>
                  </div>
                  <q-btn
                    flat
                    dense
                    round
                    size="xs"
                    icon="mdi-close"
                    @click="menuOpen = false"
                  />
                </div>

                <q-list dense class="gsc-ctx-list">
                  <q-item clickable @click="openRenameDialog">
                    <q-item-section avatar class="gsc-ctx-avatar">
                      <q-icon name="mdi-pencil-outline" size="16px" color="primary" />
                    </q-item-section>
                    <q-item-section>
                      {{ t('diachronicViews.synchronicModel.renameCategory') }}
                    </q-item-section>
                  </q-item>

                  <q-item clickable class="text-negative" @click="confirmDeleteCategory">
                    <q-item-section avatar class="gsc-ctx-avatar">
                      <q-icon name="mdi-delete-outline" size="16px" color="negative" />
                    </q-item-section>
                    <q-item-section>
                      {{ t('diachronicViews.synchronicModel.deleteCategory') }}
                    </q-item-section>
                  </q-item>
                </q-list>

                <q-separator />

                <!-- Compact list of all descriptems used by all instances -->
                <div class="gsc-descriptems-header">
                  {{
                    t('diachronicViews.synchronicModel.descriptemsSectionTitle', {
                      count: associatedDescriptems.length
                    })
                  }}
                </div>
                <div class="gsc-descriptems-list">
                  <div
                    v-if="associatedDescriptems.length === 0"
                    class="gsc-descriptem-empty"
                  >
                    {{ t('diachronicViews.synchronicModel.noDescriptems') }}
                  </div>
                  <div
                    v-for="desc in associatedDescriptems"
                    :key="desc.id"
                    class="gsc-descriptem-row"
                    @click="onClickDescriptem(desc)"
                  >
                    <q-icon
                      name="mdi-format-quote-open"
                      size="12px"
                      color="grey-6"
                      class="gsc-descriptem-icon"
                    />
                    <span class="gsc-descriptem-text">
                      {{ desc.text }}
                    </span>
                    <span
                      v-if="desc.interviewLabel"
                      class="gsc-descriptem-interview"
                    >
                      {{ desc.interviewLabel }}
                    </span>
                  </div>
                </div>
              </div>
            </q-menu>
          </q-btn>

          <!-- Unified color picker at end of row, visible on hover -->
          <span class="on-name-hover">
            <SynchronicColorPicker
              v-model="categoryColor"
              mode="button"
            />
          </span>
        </DragElement>
      </template>

      <div class="genericsynchroniccategory-children">
        <SidebarSynchronicCategory
          v-for="cat in genericcategory.children"
          :key="cat.name"
          :project-id="projectId"
          :generic-graphs="genericGraphs"
          :genericcategory="cat"
          :current-interview-id="currentInterviewId ?? ''"
        />
      </div>
    </custom-expansion-item>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useQuasar } from 'quasar'
import CustomExpansionItem from 'components/CustomExpansionItem.vue'
import DragElement from 'components/DragElement.vue'
import { stripContextFromName } from 'components/util'
import type Moment from 'stores/models/moment'
import type Interview from 'stores/models/interview'
import type SpecificSynchronicModel from 'stores/models/specificsynchronicmodel'
import {
  useProjectStore,
  type GenericCategory,
  type GraphInfo,
  type ContainerInfo
} from 'stores/projectStore'
import { useInterfaceStore } from 'stores/interface'
import { useDiachronicI18n } from 'src/composables/useDiachronicI18n'
import { useSynchronicMutations } from 'src/composables/useSynchronicMutations'
import { useSynchronicCategoryFocus } from 'src/composables/useSynchronicCategoryFocus'
import {
  computeGenericSynchronicDeletionImpact,
  deleteGenericSynchronicSubtreeAtomically
} from 'src/utils/diachronic/genericSynchronicDeletion'
import SynchronicColorPicker from 'src/components/synchronicGraph/SynchronicColorPicker.vue'

interface CurrentInterviewOccurrence {
  sscId: string
  momentId: string
  momentName: string
  momentColor: string
  modelId: string
}

interface InterviewOccurrenceCount {
  interviewId: string
  label: string
  count: number
}

interface DetachedModelEntry {
  modelId: string
  name: string
  count: number
}

interface AssociatedDescriptemEntry {
  id: string
  text: string
  interviewId: string
  interviewLabel: string
  sscId: string
  modelId: string
  momentId: string
}

defineOptions({
  name: 'SidebarSynchronicCategory'
})

const props = withDefaults(defineProps<{
  projectId: string
  genericcategory: GenericCategory
  genericGraphs: GraphInfo
  currentInterviewId?: string
}>(), {
  currentInterviewId: ''
})

const $q = useQuasar()
const router = useRouter()
const store = useProjectStore()
const istore = useInterfaceStore()
const { t } = useDiachronicI18n()
const {
  renameOrMergeInstances,
  unifyCategoryColor
} = useSynchronicMutations()
const { requestFocusSynchronicCategory } = useSynchronicCategoryFocus()

const menuOpen = ref(false)
const currentMenuOpen = ref(false)
const allMenuOpen = ref(false)

const displayName = computed(() => stripContextFromName(props.genericcategory.name))
const isAggregation = computed(() => props.genericcategory.abstractionType === 'aggregation')
const isSpecialization = computed(() => props.genericcategory.abstractionType === 'specialization')

const moments = computed((): Moment[] => {
  const momentIds = props.genericcategory.instances
    .map((ssc) => props.genericGraphs.instanceIdToContainerInfo[ssc.id]?.momentId)
    .filter((id): id is string => Boolean(id))
  return store.getMoments(momentIds)
})

const detachedModelInfos = computed((): ContainerInfo[] =>
  props.genericcategory.instances
    .map((ssc) => props.genericGraphs.instanceIdToContainerInfo[ssc.id])
    .filter((info): info is ContainerInfo => Boolean(info?.detachedModelId))
)

const currentInterviewOccurrences = computed((): CurrentInterviewOccurrence[] => {
  if (!props.currentInterviewId) return []
  const momentById = new Map<string, Moment>(moments.value.map((m) => [m.id, m]))
  const out: CurrentInterviewOccurrence[] = []
  for (const ssc of props.genericcategory.instances) {
    const info = props.genericGraphs.instanceIdToContainerInfo[ssc.id]
    if (!info?.momentId) continue
    const moment = momentById.get(info.momentId)
    if (!moment || moment.interviewId !== props.currentInterviewId) continue
    out.push({
      sscId: ssc.id,
      momentId: moment.id,
      momentName: moment.name,
      momentColor: moment.color || '',
      modelId: info.specificSynchronicModelId || moment.specificsynchronicmodel?.id || ''
    })
  }
  return out
})

const interviewCounts = computed((): InterviewOccurrenceCount[] => {
  if (!allMenuOpen.value) return []
  const repo = store.getRepo()
  const labelById = new Map<string, string>(
    repo.Interview.get().map((i: Interview) => [i.id, i.label])
  )
  const counts = new Map<string, number>()
  for (const m of moments.value) {
    if (!m.interviewId) continue
    counts.set(m.interviewId, (counts.get(m.interviewId) ?? 0) + 1)
  }
  return Array.from(counts.entries()).map(([interviewId, count]) => ({
    interviewId,
    label: labelById.get(interviewId) ?? interviewId,
    count
  }))
})

const detachedModelEntries = computed((): DetachedModelEntry[] => {
  if (!detachedModelInfos.value.length) return []
  const repo = store.getRepo()
  const modelIds = detachedModelInfos.value.map((info) => info.specificSynchronicModelId)
  const models = repo.SpecificSynchronicModel.find(modelIds) as SpecificSynchronicModel[]
  const nameById = new Map<string, string>(models.map((m) => [m.id, m.name]))
  const counts = new Map<string, number>()
  for (const id of modelIds) {
    counts.set(id, (counts.get(id) ?? 0) + 1)
  }
  return Array.from(counts.entries()).map(([modelId, count]) => ({
    modelId,
    name: nameById.get(modelId) ?? modelId,
    count
  }))
})

/**
 * Lazily collect all descriptems used across all `SpecificSynchronicCategory`
 * instances of this generic category (only computed while the `⋮` menu is open
 * so large projects like STH2S remain instant to render).
 */
const associatedDescriptems = computed((): AssociatedDescriptemEntry[] => {
  if (!menuOpen.value) return []
  const repo = store.getRepo()
  const interviewLabelById = new Map<string, string>(
    repo.Interview.get().map((i: Interview) => [i.id, i.label])
  )
  const seenIds = new Set<string>()
  const entries: AssociatedDescriptemEntry[] = []

  for (const ssc of props.genericcategory.instances) {
    const fullSsc = store.getSpecificSynchronicCategory(ssc.id)
    const descriptems = fullSsc?.justification?.descriptems ?? []
    const containerInfo = props.genericGraphs.instanceIdToContainerInfo[ssc.id]
    for (const d of descriptems) {
      if (!d?.id || seenIds.has(d.id)) continue
      seenIds.add(d.id)
      const hydrated = store.getDescriptem(d.id)
      const text = (hydrated?.text || d.text || '').trim()
      if (!text) continue
      entries.push({
        id: d.id,
        text,
        interviewId: d.interviewId || '',
        interviewLabel: interviewLabelById.get(d.interviewId) ?? '',
        sscId: ssc.id,
        modelId: containerInfo?.specificSynchronicModelId ?? '',
        momentId: containerInfo?.momentId ?? ''
      })
    }
  }
  return entries
})

const categoryColor = computed({
  get () {
    return props.genericcategory.color ?? ''
  },
  set (color: string) {
    const ids = props.genericcategory.instances.map((ssc) => ssc.id)
    unifyCategoryColor(ids, displayName.value, color)
  }
})

const currentInterviewMomentsLabel = computed(() => {
  const count = currentInterviewOccurrences.value.length
  return count
    ? t('diachronicViews.synchronicModel.presentInCurrent', { count })
    : t('diachronicViews.synchronicModel.notPresentInCurrent')
})

const momentsLabel = computed(() => {
  const count = moments.value.length
  const detached = detachedModelInfos.value.length
  if (count && detached) {
    return t('diachronicViews.synchronicModel.presentInAllAndDetached', { count, detached })
  }
  if (count) {
    return t('diachronicViews.synchronicModel.presentInAll', { count })
  }
  if (detached) {
    return t('diachronicViews.synchronicModel.presentInAllAndDetached', { count: 0, detached })
  }
  return t('diachronicViews.synchronicModel.notPresentInAny')
})

function focusOccurrence (occ: CurrentInterviewOccurrence): void {
  currentMenuOpen.value = false
  requestFocusSynchronicCategory({
    sscId: occ.sscId,
    modelId: occ.modelId,
    momentId: occ.momentId
  })
}

function interviewRoute (interviewId: string) {
  return {
    name: 'interview-detail',
    params: {
      projectId: props.projectId,
      interviewId
    }
  }
}

function switchInterview (interviewId: string): void {
  allMenuOpen.value = false
  if (!props.projectId || !interviewId) return
  void router.push(interviewRoute(interviewId))
}

function openDetachedModel (modelId: string): void {
  allMenuOpen.value = false
  if (modelId) {
    istore.setEditedSpecificSynchronicModelId(modelId)
  }
}

function onClickDescriptem (desc: AssociatedDescriptemEntry): void {
  menuOpen.value = false
  if (desc.interviewId && desc.interviewId !== props.currentInterviewId) {
    void router.push(interviewRoute(desc.interviewId))
  } else if (desc.sscId && desc.modelId && desc.momentId) {
    requestFocusSynchronicCategory({
      sscId: desc.sscId,
      modelId: desc.modelId,
      momentId: desc.momentId
    })
  }
  if (desc.id) {
    istore.highlightedDescriptemId = desc.id
  }
}

function openRenameDialog (): void {
  menuOpen.value = false
  const instanceIds = props.genericcategory.instances.map((ssc) => ssc.id)
  const currentName = props.genericcategory.name
  $q.dialog({
    title: t('diachronicViews.synchronicModel.renameDialogTitle'),
    message: t('diachronicViews.synchronicModel.renameDialogMessage', {
      name: currentName,
      count: instanceIds.length
    }),
    prompt: {
      model: currentName,
      type: 'text'
    },
    cancel: true,
    persistent: true
  }).onOk((nextName: string) => {
    const trimmed = (nextName ?? '').trim()
    if (!trimmed || trimmed === currentName) return
    const ok = renameOrMergeInstances(instanceIds, currentName, trimmed)
    if (ok) {
      $q.notify({
        type: 'info',
        message: t('diachronicViews.synchronicModel.renamedNotification', {
          count: instanceIds.length,
          name: trimmed
        })
      })
    }
  })
}

function confirmDeleteCategory (): void {
  menuOpen.value = false
  const impact = computeGenericSynchronicDeletionImpact(
    props.genericcategory,
    props.genericGraphs
  )
  const label = displayName.value
  const message = impact.detachedModelIds.length > 0
    ? t('diachronicViews.synchronicModel.deleteConfirmMessageWithDetached', {
      name: label,
      genericCount: impact.genericCategoryNames.length,
      specificCount: impact.specificCategoryIds.length,
      momentCount: impact.momentIds.length,
      detachedCount: impact.detachedModelIds.length,
      descriptemCount: impact.descriptemIds.length
    })
    : t('diachronicViews.synchronicModel.deleteConfirmMessage', {
      name: label,
      genericCount: impact.genericCategoryNames.length,
      specificCount: impact.specificCategoryIds.length,
      momentCount: impact.momentIds.length,
      descriptemCount: impact.descriptemIds.length
    })

  $q.dialog({
    title: t('diachronicViews.synchronicModel.deleteConfirmTitle'),
    message,
    cancel: true,
    persistent: true
  }).onOk(() => {
    const ok = deleteGenericSynchronicSubtreeAtomically(impact, label)
    if (ok) {
      $q.notify({
        type: 'info',
        message: t('diachronicViews.synchronicModel.deletedNotification', {
          name: label,
          count: impact.specificCategoryIds.length
        })
      })
    }
  })
}
</script>

<style scoped>
.genericsynchroniccategory-handle {
  opacity: 0.5;
  cursor: pointer;
}

.genericsynchroniccategory-handle:hover {
  opacity: 0.7;
}

.genericsynchroniccategory-name {
  align-items: center;
}

.gsc-pill-sep {
  margin: 0 2px;
  font-size: 11px;
  color: #64748b;
}

.gsc-menu-btn {
  opacity: 0.55;
  color: #475569;
  transition: opacity 0.12s ease;
}

.genericsynchroniccategory-name:hover .gsc-menu-btn,
.gsc-menu-btn.is-menu-open {
  opacity: 1;
}

.on-name-hover {
  opacity: 0;
  transition: opacity 0.12s ease;
}

.genericsynchroniccategory-name:hover .on-name-hover,
.genericsynchroniccategory-name:focus-within .on-name-hover {
  opacity: 1;
}

.genericsynchroniccategory-children {
  border-left: 1px dotted black;
}

.has-error {
  border: 2px solid red;
}

.gsc-ctx-menu {
  min-width: 195px;
  max-width: 280px;
  background: #ffffff;
}

.gsc-ctx-menu-wide {
  min-width: 240px;
  max-width: 320px;
}

.gsc-ctx-header {
  padding: 6px 8px 6px 10px;
  background: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
  gap: 6px;
}

.gsc-ctx-title {
  font-size: 12px;
  font-weight: 700;
  color: #1e293b;
}

.gsc-ctx-list {
  padding: 4px 0;
}

.gsc-ctx-avatar {
  min-width: 24px;
  padding-right: 6px;
}

.gsc-count-side {
  font-weight: 700;
  font-size: 12px;
  color: #334155;
  padding-left: 8px;
}

.gsc-descriptems-header {
  padding: 5px 10px 3px;
  font-size: 10.5px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.03em;
  color: #64748b;
  background: #f8fafc;
}

.gsc-descriptems-list {
  max-height: 165px;
  overflow-y: auto;
  padding: 3px 6px 6px;
}

.gsc-descriptem-empty {
  padding: 4px 6px;
  font-size: 11px;
  font-style: italic;
  color: #94a3b8;
}

.gsc-descriptem-row {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 3px 6px;
  border-radius: 4px;
  font-size: 11.5px;
  color: #334155;
  cursor: pointer;
}

.gsc-descriptem-row:hover {
  background: #f1f5f9;
}

.gsc-descriptem-icon {
  flex: 0 0 auto;
}

.gsc-descriptem-text {
  flex: 1 1 auto;
  min-width: 0;
  font-style: italic;
  line-height: 1.3;
  word-break: break-word;
}

.gsc-descriptem-interview {
  flex: 0 0 auto;
  font-size: 10px;
  color: #64748b;
  background: #e2e8f0;
  border-radius: 3px;
  padding: 0 4px;
  max-width: 85px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
