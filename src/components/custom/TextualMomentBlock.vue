<template>
  <div v-if="moment" class="textual-moment-wrapper" :data-moment="momentId">
    <DropZone
      data="before"
      class="textual-drop-slot"
      types="upmt/moment upmt/selection upmt/descriptem upmt/annotation"
      @moment="onDropMoveOrCreateMoment"
      @selection="(p, w) => onDropCreateMoment('selection', p, w)"
      @annotation="(p, w) => onDropCreateMoment('annotation', p, w)"
      @descriptem="(p, w) => onDropCreateMoment('descriptem', p, w)">
      <span class="textual-drop-label">{{ t('dropBefore') }}</span>
    </DropZone>

    <section
      class="textual-moment-block"
      :class="{ 'is-highlighted-moment': isHighlightedMoment }"
      :style="blockAccentStyle">
      <DropZone
        data="add"
        class="textual-moment-content-dropzone"
        types="upmt/selection upmt/annotation upmt/descriptem upmt/moment"
        @selection="p => onDropAddToMoment('selection', p)"
        @annotation="p => onDropAddToMoment('annotation', p)"
        @descriptem="onDropMoveDescriptem"
        @moment="onDropMomentInside">
        <header class="textual-moment-header">
          <q-btn
            flat dense round size="xs" class="collapse-btn"
            :icon="isCollapsed ? 'mdi-chevron-right' : 'mdi-chevron-down'"
            :aria-label="isCollapsed ? t('expand') : t('collapse')"
            @click="emit('toggle-collapse', momentId)" />

          <DragElement type="moment" class="moment-drag-handle" :data="momentId" :title="t('dragMomentTooltip')">
            <q-icon size="xs" name="mdi-drag-vertical" />
            <q-icon size="xs" name="mdi-alpha-d-box-outline" />
          </DragElement>

          <span class="moment-title">
            {{ momentName }}
            <q-popup-edit v-model="momentName" auto-save v-slot="scope">
              <MomentNameInput :moment="moment" @change="scope.cancel" />
            </q-popup-edit>
          </span>

          <NoteIcon :element="moment" />

          <span v-if="isCollapsed && orderedDescriptems.length > 0" class="collapsed-summary">
            ({{ t('collapsedSummary', { descriptems: orderedDescriptems.length }) }})
          </span>

          <q-space />

          <div class="moment-level-controls">
            <q-btn
              flat dense round size="xs" icon="mdi-arrow-left"
              :disable="!canPromote" :aria-label="t('promoteMoment')" :title="t('promoteMoment')"
              @click="promoteMoment" />
            <q-btn
              flat dense round size="xs" icon="mdi-arrow-right"
              :disable="!canDemote" :aria-label="t('demoteMoment')" :title="t('demoteMoment')"
              @click="demoteMoment" />
          </div>

          <div class="moment-actions">
            <q-btn flat dense round size="xs" icon="mdi-plus" :title="t('addSubMoment')" @click="createEmptySubMoment" />
            <ElementMenu :actions="menuActions" />
          </div>
        </header>

        <div v-if="!isCollapsed" class="textual-moment-descriptems">
          <DropZone
            v-for="descriptem in orderedDescriptems"
            :key="descriptem.id"
            :data="descriptem.id"
            class="descriptem-reorder-dropzone"
            types="upmt/descriptem"
            @descriptem="onDropReorderDescriptem">
            <TextualDescriptemItem
              class="full-width"
              :descriptemId="descriptem.id"
              @split-from-here="onSplitFromDescriptem" />
          </DropZone>
          <p v-if="orderedDescriptems.length === 0" class="empty-descriptems-hint">
            {{ t('dropDescriptemHint') }}
          </p>
        </div>
      </DropZone>

      <div class="textual-moment-children">
        <TextualMomentBlock
          v-for="(child, index) in moment.children"
          :key="child.id"
          :momentId="child.id"
          :momentPathKey="`${currentMomentKey}/${child.name}`"
          :parentMomentId="momentId"
          :previousSiblingId="index > 0 ? moment.children[index - 1]?.id ?? null : null"
          :depth="props.depth + 1"
          :isLast="index === moment.children.length - 1"
          :collapsedIds="collapsedIds"
          :descriptemOrderMap="descriptemOrderMap"
          @toggle-collapse="emit('toggle-collapse', $event)"
          @reorder-descriptem="(mId, ids) => emit('reorder-descriptem', mId, ids)" />

        <DropZone
          :data="`in:${momentId}`"
          class="textual-drop-slot textual-drop-submoment"
          types="upmt/moment upmt/selection upmt/descriptem upmt/annotation"
          @moment="onDropMoveOrCreateMoment"
          @selection="(p, w) => onDropCreateMoment('selection', p, w)"
          @annotation="(p, w) => onDropCreateMoment('annotation', p, w)"
          @descriptem="(p, w) => onDropCreateMoment('descriptem', p, w)">
          <span class="textual-drop-label">{{ t('dropSubMoment') }}</span>
        </DropZone>
      </div>
    </section>

    <DropZone
      v-if="isLast"
      data="after"
      class="textual-drop-slot"
      types="upmt/moment upmt/selection upmt/descriptem upmt/annotation"
      @moment="onDropMoveOrCreateMoment"
      @selection="(p, w) => onDropCreateMoment('selection', p, w)"
      @annotation="(p, w) => onDropCreateMoment('annotation', p, w)"
      @descriptem="(p, w) => onDropCreateMoment('descriptem', p, w)">
      <span class="textual-drop-label">{{ t('dropAfter') }}</span>
    </DropZone>
  </div>
</template>

<script setup lang="ts">
/**
 * Recursive vertical textual block representing a Moment and its descriptems/sub-moments.
 * Collapse hides only descriptems while keeping all sub-moment titles visible at every level.
 */
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useProjectStore } from 'stores/projectStore'
import { useInterfaceStore } from 'stores/interface'
import { useHistory } from 'stores/plugins/piniaHistory'
import DragElement from 'components/DragElement.vue'
import DropZone from 'components/DropZone.vue'
import MomentNameInput from 'components/MomentNameInput.vue'
import NoteIcon from 'components/NoteIcon.vue'
import ElementMenu from 'components/ElementMenu.vue'
import type { NamedAction } from 'components/util'
import TextualDescriptemItem from './TextualDescriptemItem.vue'
import {
  computeSiblingMomentKey,
  getDescriptemStableKey,
  isDescendantOrSelf,
  orderDescriptems,
  reorderIdList
} from './textualMomentsUtils'
import {
  deleteMomentKeepingDescriptems,
  moveDescriptemToMoment,
  moveMomentSafe,
  resolveDroppedSelection,
  splitMomentAtDescriptem,
  type DropSourceKind
} from './textualMomentsActions'
import { useTextualMomentsI18n } from './useTextualMomentsI18n'

defineOptions({ name: 'TextualMomentBlock' })

const props = withDefaults(defineProps<{
  momentId: string
  momentPathKey: string
  parentMomentId: string
  previousSiblingId?: string | null
  depth?: number
  isLast?: boolean
  collapsedIds: ReadonlySet<string>
  descriptemOrderMap: Readonly<Record<string, string[]>>
}>(), {
  previousSiblingId: null,
  depth: 0,
  isLast: false
})

const emit = defineEmits<{
  'toggle-collapse': [momentId: string]
  'reorder-descriptem': [momentId: string, orderedIds: string[]]
}>()

const { t } = useTextualMomentsI18n()
const store = useProjectStore()
const istore = useInterfaceStore()
const history = useHistory()
const { highlightedMomentId } = storeToRefs(istore)

const moment = computed(() => store.getMoment(props.momentId))
const isHighlightedMoment = computed(() => highlightedMomentId.value === props.momentId)
const currentMomentKey = computed(() => props.momentPathKey || moment.value?.name || props.momentId)
const orderedDescriptems = computed(() =>
  orderDescriptems(moment.value?.justification?.descriptems ?? [], props.descriptemOrderMap[currentMomentKey.value])
)
const isCollapsed = computed(() => props.collapsedIds.has(props.momentId))

const canPromote = computed(() => props.depth > 0 && Boolean(props.parentMomentId))
const canDemote = computed(() => Boolean(props.previousSiblingId))
const fallbackTargetMomentId = computed<string | null>(() =>
  props.previousSiblingId || (props.depth > 0 && props.parentMomentId ? props.parentMomentId : null)
)

const momentName = computed({
  get: () => moment.value?.name ?? '',
  set: (value: string) => store.updateMoment(props.momentId, { name: value })
})

const blockAccentStyle = computed(() =>
  moment.value?.color ? { borderLeftColor: moment.value.color } : undefined
)

function canMoveMomentToTarget (sourceMomentId: string, targetMomentId: string): boolean {
  return !isDescendantOrSelf(targetMomentId, sourceMomentId, id => store.getMoment(id))
}

function createEmptySubMoment () {
  store.addMoment(istore.newMomentId(), props.momentId, `in:${props.momentId}`)
}

function promoteMoment () {
  if (canPromote.value) {
    moveMomentSafe(store, history, props.momentId, props.parentMomentId, 'after')
  }
}

function demoteMoment () {
  if (props.previousSiblingId) {
    moveMomentSafe(store, history, props.momentId, props.previousSiblingId, `in:${props.previousSiblingId}`)
  }
}

function onDropAddToMoment (kind: DropSourceKind, payload: string) {
  const selection = resolveDroppedSelection(kind, payload, store)
  if (selection) {
    store.addTextSelectionToMoment(selection, props.momentId)
  }
}

function onDropCreateMoment (kind: DropSourceKind, payload: string, where: string) {
  const selection = resolveDroppedSelection(kind, payload, store)
  if (selection && moment.value) {
    store.addMoment(istore.newMomentId(), props.momentId, where, selection)
  }
}

function onDropMoveDescriptem (descriptemId: string) {
  moveDescriptemToMoment(store, history, descriptemId, props.momentId)
}

function onDropReorderDescriptem (draggedId: string, targetId: string, event: DragEvent) {
  const dragged = store.getDescriptem(draggedId)
  if (!dragged || dragged.justification?.parentId !== props.momentId) {
    return
  }
  event.stopPropagation()
  if (draggedId === targetId) {
    return
  }
  const draggedItem = orderedDescriptems.value.find(d => d.id === draggedId)
  const targetItem = orderedDescriptems.value.find(d => d.id === targetId)
  if (!draggedItem || !targetItem) {
    return
  }
  const currentKeys = orderedDescriptems.value.map(getDescriptemStableKey)
  const draggedKey = getDescriptemStableKey(draggedItem)
  const targetKey = getDescriptemStableKey(targetItem)
  let position: 'before' | 'after' = currentKeys.indexOf(draggedKey) > currentKeys.indexOf(targetKey) ? 'before' : 'after'
  const targetEl = event.currentTarget as HTMLElement | null
  if (targetEl && event.clientY > 0) {
    const rect = targetEl.getBoundingClientRect()
    position = event.clientY < rect.top + rect.height / 2 ? 'before' : 'after'
  }
  emit('reorder-descriptem', currentMomentKey.value, reorderIdList(currentKeys, draggedKey, targetKey, position))
}

function onDropMomentInside (sourceMomentId: string) {
  if (!sourceMomentId) {
    createEmptySubMoment()
  } else if (canMoveMomentToTarget(sourceMomentId, props.momentId)) {
    moveMomentSafe(store, history, sourceMomentId, props.momentId, `in:${props.momentId}`)
  }
}

function onDropMoveOrCreateMoment (sourceMomentId: string, where: string) {
  if (!sourceMomentId) {
    store.addMoment(istore.newMomentId(), props.momentId, where)
    return
  }
  const targetId = where.startsWith('in:') ? where.slice(3) : props.momentId
  if (canMoveMomentToTarget(sourceMomentId, targetId)) {
    moveMomentSafe(store, history, sourceMomentId, props.momentId, where)
  }
}

function onSplitFromDescriptem (descriptemId: string) {
  const result = splitMomentAtDescriptem(
    store, history, istore, props.momentId, props.parentMomentId, orderedDescriptems.value, descriptemId
  )
  if (result && props.descriptemOrderMap[currentMomentKey.value]) {
    emit('reorder-descriptem', currentMomentKey.value, result.remaining.map(getDescriptemStableKey))
    emit(
      'reorder-descriptem',
      computeSiblingMomentKey(currentMomentKey.value, result.newName),
      result.moving.map(getDescriptemStableKey)
    )
  }
}

function onDeleteKeepDescriptems () {
  if (fallbackTargetMomentId.value) {
    deleteMomentKeepingDescriptems(store, history, props.momentId, fallbackTargetMomentId.value, orderedDescriptems.value)
  }
}

const menuActions = computed<NamedAction[]>(() => {
  const actions: NamedAction[] = [[t('addSubMoment'), createEmptySubMoment]]
  if (fallbackTargetMomentId.value) {
    actions.push([t('deleteMomentKeepDescriptems'), onDeleteKeepDescriptems])
  }
  actions.push([t('deleteMoment'), () => store.deleteMoment(props.momentId)])
  return actions
})
</script>

<style scoped>
.textual-moment-wrapper,
.textual-moment-content-dropzone,
.textual-moment-descriptems,
.descriptem-reorder-dropzone,
.textual-moment-children {
  display: flex;
  flex-direction: column;
}

.textual-moment-block {
  border-left: 3px solid #9aa5b1;
  padding-left: 12px;
  margin: 2px 0;
}

.textual-moment-block.is-highlighted-moment > .textual-moment-content-dropzone {
  background-color: var(--highlighted-color, #fff3cd);
}

.textual-moment-content-dropzone {
  padding: 4px 6px;
  border-radius: 4px;
}

.textual-moment-header {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 4px;
  min-height: 28px;
}

.collapse-btn,
.moment-level-controls {
  color: #57606a;
}

.moment-drag-handle {
  align-items: center;
  gap: 1px;
  color: #57606a;
  cursor: grab;
  padding: 2px;
  border-radius: 3px;
}

.moment-drag-handle:hover,
.moment-title:hover {
  background-color: #eef2f6;
  color: #1f2328;
}

.moment-drag-handle:active {
  cursor: grabbing;
}

.moment-title {
  font-weight: 600;
  font-size: 0.98rem;
  color: #1f2328;
  cursor: text;
  padding: 1px 4px;
  border-radius: 3px;
}

.collapsed-summary {
  font-size: 0.8rem;
  color: #6e7781;
  margin-left: 4px;
}

.moment-level-controls,
.moment-actions {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 2px;
}

.moment-actions {
  opacity: 0;
  transition: opacity 0.15s ease;
}

.textual-moment-header:hover .moment-actions {
  opacity: 1;
}

.textual-moment-descriptems {
  gap: 4px;
  margin-top: 4px;
}

.descriptem-reorder-dropzone {
  width: 100%;
  border-radius: 3px;
}

.empty-descriptems-hint {
  margin: 2px 0;
  font-size: 0.85rem;
  font-style: italic;
  color: #8c959f;
}

.textual-moment-children {
  margin-top: 4px;
  margin-left: 10px;
}

.textual-drop-slot {
  min-height: 12px;
  padding: 0 8px;
  margin: 2px 0;
  border-radius: 3px;
  align-items: center;
  transition: min-height 0.12s ease, background-color 0.12s ease, border-color 0.12s ease;
}

.textual-drop-label {
  font-size: 0.74rem;
  color: #57606a;
  opacity: 0;
  user-select: none;
  transition: opacity 0.12s ease;
}

.textual-drop-slot:hover .textual-drop-label,
.textual-drop-slot.is_droppable .textual-drop-label {
  opacity: 1;
}

.textual-drop-slot.is_droppable {
  min-height: 28px;
  background-color: #e8f1fb;
  border: 1px dashed #1976d2;
}

.textual-drop-submoment {
  margin-top: 2px;
}
</style>
