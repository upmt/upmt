<template>
  <!--
    Harmonized Generic Diachronic Category tree item for the Interview view:
    - Adopts the modern design from the Sequence Alignment view (unified
      `SynchronicColorPicker` trailing on hover, styled 3-dots context menu with
      header & icons, clean atomic Undo/Redo transactions).
    - Preserves all original Interview-view features: both instance count pills
      (current interview / all interviews) with their dropdown menus (highlight
      moment in current interview, switch to interview across project), inline
      rename, drag-and-drop reparenting, and moment drop assignment.
  -->
  <div
    v-if="genericdiachroniccategory"
    class="genericdiachroniccategory-container row"
    :data-genericdiachroniccategory="categoryId"
  >
    <custom-expansion-item
      class="genericdiachroniccategory-body"
      :expand-icon-class="{ invisible: genericdiachroniccategory.children?.length === 0 }"
    >
      <template #header>
        <DropZone
          data="header"
          class="genericdiachroniccategory-header"
          types="upmt/genericdiachroniccategory upmt/moment"
          @genericdiachroniccategory="droppedGenericDiachronicCategory"
          @moment="droppedMoment"
        >
          <DragElement
            class="genericdiachroniccategory"
            :style="{ backgroundColor: genericdiachroniccategory.color || 'transparent' }"
            type="genericdiachroniccategory"
            :data="genericdiachroniccategory.id"
          >
            <q-icon
              class="genericdiachroniccategory-handle"
              size="xs"
              name="mdi-alpha-d-box"
            />

            <span class="genericdiachroniccategory-label">
              <span class="gdc-name-text">
                {{ genericdiachroniccategory.name }}
                <q-popup-edit
                  v-model="genericcategoryName"
                  auto-save
                  v-slot="scope"
                >
                  <q-input
                    v-model="scope.value"
                    dense
                    autofocus
                    counter
                    @focus="($event.target as HTMLInputElement).select()"
                    @keyup.enter="scope.set"
                  />
                </q-popup-edit>
              </span>

              <!-- Global views mode: single count pill toggling moment highlight (disabled when 0 instances) -->
              <q-btn
                v-if="isGlobalMode"
                :title="momentsLabel"
                size="xs"
                round
                dense
                :disable="moments.length === 0"
                :color="isHighlightedGdc && moments.length > 0 ? 'amber-4' : undefined"
                :text-color="isHighlightedGdc && moments.length > 0 ? 'grey-10' : undefined"
                class="gdc-count-pill"
                :class="{ 'is-highlighted-pill': isHighlightedGdc && moments.length > 0 }"
                @click.stop="onToggleGlobalHighlight"
              >
                {{ moments.length }}
              </q-btn>

              <!-- Interview workspace mode: current interview / total count pills with dropdown menus -->
              <template v-else>
                <!-- Current interview count pill + moments dropdown menu -->
                <q-btn
                  :title="currentInterviewMomentsLabel"
                  size="xs"
                  round
                  dense
                  class="gdc-count-pill"
                  @click.stop
                >
                  <q-menu
                    v-model="currentMomentsMenuOpen"
                    class="gdc-pill-menu"
                    anchor="bottom left"
                    self="top left"
                  >
                    <div class="gdc-ctx-menu" @click.stop>
                      <div class="gdc-ctx-header row items-center justify-between no-wrap">
                        <span class="gdc-ctx-title ellipsis">
                          {{ t('diachronicViews.diachronicModel.currentInterviewMomentsTitle') }}
                        </span>
                      </div>
                      <q-list dense class="gdc-ctx-list">
                        <q-item
                          v-for="moment in currentMoments"
                          :key="moment.id"
                          v-close-popup
                          clickable
                          @click="highlightMoment(moment.id)"
                        >
                          <q-item-section avatar class="gdc-ctx-avatar">
                            <q-icon
                              name="mdi-alpha-d-box-outline"
                              size="15px"
                              :style="{
                                backgroundColor: moment.color || 'transparent',
                                borderRadius: '3px'
                              }"
                            />
                          </q-item-section>
                          <q-item-section class="ellipsis">
                            {{ moment.name }}
                          </q-item-section>
                        </q-item>
                        <q-item v-if="currentMoments.length === 0" class="text-grey-6 text-caption">
                          <q-item-section>
                            {{ t('diachronicViews.diachronicModel.noMoments') }}
                          </q-item-section>
                        </q-item>
                      </q-list>
                    </div>
                  </q-menu>
                  {{ currentMoments.length }}
                </q-btn>
                <span class="gdc-pill-sep">/</span>
                <!-- Total project count pill + interviews dropdown menu -->
                <q-btn
                  :title="momentsLabel"
                  size="xs"
                  round
                  dense
                  class="gdc-count-pill"
                  @click.stop
                >
                  <q-menu
                    v-model="allMomentsMenuOpen"
                    class="gdc-pill-menu"
                    anchor="bottom left"
                    self="top left"
                  >
                    <div class="gdc-ctx-menu" @click.stop>
                      <div class="gdc-ctx-header row items-center justify-between no-wrap">
                        <span class="gdc-ctx-title ellipsis">
                          {{ t('diachronicViews.diachronicModel.allInterviewMomentsTitle') }}
                        </span>
                      </div>
                      <q-list dense class="gdc-ctx-list">
                        <q-item
                          v-for="entry in interviewCounts"
                          :key="entry.interviewId"
                          v-close-popup
                          clickable
                          :active="entry.interviewId === currentInterviewId"
                          :to="interviewRoute(entry.interviewId)"
                          @click="switchInterview(entry.interviewId)"
                        >
                          <q-item-section avatar class="gdc-ctx-avatar">
                            <q-icon name="mdi-comment-text-outline" size="15px" color="primary" />
                          </q-item-section>
                          <q-item-section class="ellipsis">
                            {{ entry.label }}
                          </q-item-section>
                          <q-item-section side class="gdc-interview-count">
                            {{ entry.count }}
                          </q-item-section>
                        </q-item>
                        <q-item v-if="interviewCounts.length === 0" class="text-grey-6 text-caption">
                          <q-item-section>
                            {{ t('diachronicViews.diachronicModel.noMoments') }}
                          </q-item-section>
                        </q-item>
                      </q-list>
                    </div>
                  </q-menu>
                  {{ moments.length }}
                </q-btn>
              </template>
            </span>

            <q-space />

            <!-- Harmonized 3-dots context menu -->
            <q-btn
              flat
              dense
              round
              size="xs"
              icon="mdi-dots-vertical"
              class="gdc-menu-btn"
              :class="{ 'is-menu-open': menuOpen }"
              @click.stop
            >
              <q-menu
                v-model="menuOpen"
                anchor="bottom right"
                self="top right"
              >
                <div class="gdc-ctx-menu" @click.stop>
                  <div class="gdc-ctx-header row items-center justify-between no-wrap">
                    <div class="row items-center no-wrap ellipsis">
                      <q-icon
                        name="mdi-alpha-d-box"
                        size="15px"
                        class="q-mr-xs text-primary"
                      />
                      <span class="gdc-ctx-title ellipsis">
                        {{ genericdiachroniccategory.name }}
                      </span>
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

                  <q-list dense class="gdc-ctx-list">
                    <q-item clickable @click="addSubcategory">
                      <q-item-section avatar class="gdc-ctx-avatar">
                        <q-icon name="mdi-plus-box-outline" size="16px" color="primary" />
                      </q-item-section>
                      <q-item-section>
                        {{ t('diachronicViews.diachronicModel.addSubcategory') }}
                      </q-item-section>
                    </q-item>

                    <q-separator class="q-my-xs" />

                    <q-item clickable class="text-negative" @click="deleteCategory">
                      <q-item-section avatar class="gdc-ctx-avatar">
                        <q-icon name="mdi-delete-outline" size="16px" color="negative" />
                      </q-item-section>
                      <q-item-section>
                        {{ t('diachronicViews.diachronicModel.deleteItem') }}
                      </q-item-section>
                    </q-item>
                  </q-list>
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
        </DropZone>
      </template>

      <div class="genericdiachroniccategory-children">
        <SidebarDiachronicCategory
          v-for="cat in genericdiachroniccategory.children"
          :key="cat.id"
          :project-id="projectId"
          :category-id="cat.id"
          :current-interview-id="currentInterviewId ?? ''"
          :mode="mode ?? 'interview'"
        />
      </div>
    </custom-expansion-item>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import CustomExpansionItem from 'components/CustomExpansionItem.vue'
import DragElement from 'components/DragElement.vue'
import DropZone from 'components/DropZone.vue'
import type Moment from 'stores/models/moment'
import type Interview from 'stores/models/interview'
import { useProjectStore } from 'stores/projectStore'
import { useInterfaceStore } from 'stores/interface'
import { useHistory } from 'stores/plugins/piniaHistory'
import { useDiachronicI18n } from 'src/composables/useDiachronicI18n'
import { useDiachronicHighlight } from 'src/composables/useDiachronicHighlight'
import SynchronicColorPicker from 'src/components/synchronicGraph/SynchronicColorPicker.vue'

interface InterviewMomentCount {
  interviewId: string
  label: string
  count: number
}

defineOptions({
  name: 'SidebarDiachronicCategory'
})

const props = withDefaults(defineProps<{
  projectId: string
  categoryId: string
  currentInterviewId?: string
  mode?: 'interview' | 'global'
}>(), {
  currentInterviewId: '',
  mode: 'interview'
})

const router = useRouter()
const store = useProjectStore()
const istore = useInterfaceStore()
const history = useHistory()
const { t } = useDiachronicI18n()
const { highlightedGdcId, toggleHighlightedGdc } = useDiachronicHighlight()

const isGlobalMode = computed(() => props.mode === 'global' || !props.currentInterviewId)
const isHighlightedGdc = computed(() => highlightedGdcId.value === props.categoryId)

const menuOpen = ref(false)
const currentMomentsMenuOpen = ref(false)
const allMomentsMenuOpen = ref(false)

const genericdiachroniccategory = computed(() =>
  store.getGenericDiachronicCategory(props.categoryId)
)

const moments = computed((): Moment[] => {
  void history.undoStack.length
  void history.redoStack.length
  const raw = genericdiachroniccategory.value?.moments ?? []
  const validProjectMoments = props.projectId
    ? new Set(store.getMomentsByProject(props.projectId).map((m) => m.id))
    : null
  const seen = new Set<string>()
  const out: Moment[] = []
  for (const m of raw) {
    if (!m?.id || seen.has(m.id)) continue
    if (validProjectMoments && !validProjectMoments.has(m.id)) continue
    seen.add(m.id)
    out.push(m)
  }
  return out
})

const currentMoments = computed((): Moment[] =>
  moments.value.filter((m) => m.interviewId === props.currentInterviewId)
)

const interviewCounts = computed((): InterviewMomentCount[] => {
  if (!allMomentsMenuOpen.value) return []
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

const genericcategoryName = computed({
  get () {
    return genericdiachroniccategory.value ? genericdiachroniccategory.value.name : ''
  },
  set (value: string) {
    if (!genericdiachroniccategory.value) return
    history.beginTransaction(`Rename ${genericdiachroniccategory.value.name}`)
    try {
      store.updateElement(genericdiachroniccategory.value, { name: value })
      history.commitTransaction()
      istore.setModified(true)
    } catch (err) {
      if (history.isTransactionOpen) history.rollbackTransaction()
      throw err
    }
  }
})

const categoryColor = computed({
  get () {
    return genericdiachroniccategory.value?.color ?? ''
  },
  set (color: string) {
    if (!genericdiachroniccategory.value) return
    history.beginTransaction(`Set color on ${genericdiachroniccategory.value.name}`)
    try {
      store.updateGenericDiachronicCategory(props.categoryId, { color })
      history.commitTransaction()
      istore.setModified(true)
    } catch (err) {
      if (history.isTransactionOpen) history.rollbackTransaction()
      throw err
    }
  }
})

const currentInterviewMomentsLabel = computed(() => {
  const count = currentMoments.value.length
  return count
    ? t('diachronicViews.diachronicModel.presentInCurrent', { count })
    : t('diachronicViews.diachronicModel.notPresentInCurrent')
})

const momentsLabel = computed(() => {
  const count = moments.value.length
  return count
    ? t('diachronicViews.diachronicModel.presentInAll', { count })
    : t('diachronicViews.diachronicModel.notPresentInAny')
})

function onToggleGlobalHighlight (): void {
  if (moments.value.length === 0) return
  toggleHighlightedGdc(props.categoryId)
}

function highlightMoment (momentId: string): void {
  currentMomentsMenuOpen.value = false
  istore.setHighlightedMomentId(momentId)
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
  allMomentsMenuOpen.value = false
  if (!props.projectId || !interviewId) return
  void router.push(interviewRoute(interviewId))
}

function droppedGenericDiachronicCategory (sourceId: string): void {
  if (!genericdiachroniccategory.value || sourceId === props.categoryId) return
  history.beginTransaction('Reparent generic diachronic category')
  try {
    store.updateGenericDiachronicCategory(sourceId, {
      parentId: props.categoryId,
      folder: genericdiachroniccategory.value.folder
    })
    history.commitTransaction()
    istore.setModified(true)
  } catch (err) {
    if (history.isTransactionOpen) history.rollbackTransaction()
    throw err
  }
}

function droppedMoment (momentId: string): void {
  store.addGenericDiachronicCategoryToMoment(props.categoryId, momentId)
  istore.setModified(true)
}

function addSubcategory (): void {
  menuOpen.value = false
  if (!genericdiachroniccategory.value) return
  store.addGenericDiachronicSubcategory(
    istore.newGDCId(),
    genericdiachroniccategory.value
  )
  istore.setModified(true)
}

function deleteCategory (): void {
  menuOpen.value = false
  store.deleteGenericDiachronicCategory(props.categoryId)
  istore.setModified(true)
}
</script>

<style scoped>
.genericdiachroniccategory-handle {
  opacity: 0.5;
  cursor: pointer;
}

.genericdiachroniccategory-handle:hover {
  opacity: 0.7;
}

.genericdiachroniccategory {
  align-items: center;
}

.gdc-pill-sep {
  margin: 0 2px;
  font-size: 11px;
  color: #64748b;
}

.gdc-menu-btn {
  opacity: 0.55;
  color: #475569;
  transition: opacity 0.12s ease;
}

.genericdiachroniccategory:hover .gdc-menu-btn,
.gdc-menu-btn.is-menu-open {
  opacity: 1;
}

.on-name-hover {
  opacity: 0;
  transition: opacity 0.12s ease;
}

.genericdiachroniccategory:hover .on-name-hover,
.genericdiachroniccategory:focus-within .on-name-hover {
  opacity: 1;
}

.genericdiachroniccategory-children {
  border-left: 1px dotted black;
}

.gdc-ctx-menu {
  min-width: 190px;
  max-width: 260px;
  background: #ffffff;
}

.gdc-ctx-header {
  padding: 6px 8px 6px 10px;
  background: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
  gap: 6px;
}

.gdc-ctx-title {
  font-size: 12px;
  font-weight: 700;
  color: #1e293b;
}

.gdc-ctx-list {
  padding: 4px 0;
}

.gdc-ctx-avatar {
  min-width: 24px;
  padding-right: 6px;
}

.gdc-interview-count {
  font-weight: 700;
  font-size: 12px;
  color: #334155;
  padding-left: 8px;
}

.gdc-count-pill.is-highlighted-pill {
  outline: 2px solid #ca8a04;
  font-weight: 800;
}
</style>
