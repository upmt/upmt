<template>
  <div
    v-if="moment"
    class="textual-moment-wrapper"
    :data-moment="momentId">
    <DropZone
      data="before"
      class="textual-drop-slot"
      types="upmt/moment upmt/selection upmt/descriptem upmt/annotation"
      @moment="onDropMoveOrCreateMoment"
      @selection="onDropCreateFromSelection"
      @annotation="onDropCreateFromAnnotation"
      @descriptem="onDropCreateFromDescriptem">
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
        @selection="onDropAddSelection"
        @annotation="onDropAddAnnotation"
        @descriptem="onDropMoveDescriptem"
        @moment="onDropMomentInside">
        <header class="textual-moment-header">
          <q-btn
            flat
            dense
            round
            size="xs"
            class="collapse-btn"
            :icon="isCollapsed ? 'mdi-chevron-right' : 'mdi-chevron-down'"
            :aria-label="isCollapsed ? t('expand') : t('collapse')"
            @click="emit('toggle-collapse', momentId)" />

          <DragElement
            type="moment"
            class="moment-drag-handle"
            :data="momentId"
            :title="t('dragMomentTooltip')">
            <q-icon
              size="xs"
              name="mdi-drag-vertical" />
            <q-icon
              size="xs"
              name="mdi-alpha-d-box-outline" />
          </DragElement>

          <span class="moment-title">
            {{ momentName }}
            <q-popup-edit
              v-model="momentName"
              auto-save
              v-slot="scope">
              <MomentNameInput
                :moment="moment"
                @change="scope.cancel" />
            </q-popup-edit>
          </span>

          <NoteIcon :element="moment" />

          <span
            v-if="isCollapsed && orderedDescriptems.length > 0"
            class="collapsed-summary">
            ({{ t('collapsedSummary', { descriptems: orderedDescriptems.length }) }})
          </span>

          <q-space />

          <div class="moment-level-controls">
            <q-btn
              flat
              dense
              round
              size="xs"
              icon="mdi-arrow-left"
              :disable="!canPromote"
              :aria-label="t('promoteMoment')"
              :title="t('promoteMoment')"
              @click="promoteMoment" />
            <q-btn
              flat
              dense
              round
              size="xs"
              icon="mdi-arrow-right"
              :disable="!canDemote"
              :aria-label="t('demoteMoment')"
              :title="t('demoteMoment')"
              @click="demoteMoment" />
          </div>

          <div class="moment-actions">
            <q-btn
              flat
              dense
              round
              size="xs"
              icon="mdi-plus"
              :title="t('addSubMoment')"
              @click="createEmptySubMoment" />
            <ElementMenu :actions="menuActions" />
          </div>
        </header>

        <div
          v-if="!isCollapsed"
          class="textual-moment-descriptems">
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
              @split-from-here="splitMomentFromDescriptem" />
          </DropZone>
          <p
            v-if="orderedDescriptems.length === 0"
            class="empty-descriptems-hint">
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
          @selection="onDropCreateFromSelection"
          @annotation="onDropCreateFromAnnotation"
          @descriptem="onDropCreateFromDescriptem">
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
      @selection="onDropCreateFromSelection"
      @annotation="onDropCreateFromAnnotation"
      @descriptem="onDropCreateFromDescriptem">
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
  getDescriptemStableKey,
  isDescendantOrSelf,
  orderDescriptems,
  parseTextSelection,
  reorderIdList
} from './textualMomentsUtils'
import { useTextualMomentsI18n } from './useTextualMomentsI18n'

defineOptions({
  name: 'TextualMomentBlock'
})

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
const descriptems = computed(() => moment.value?.justification?.descriptems ?? [])
const orderedDescriptems = computed(() =>
  orderDescriptems(descriptems.value, props.descriptemOrderMap[currentMomentKey.value])
)
const isCollapsed = computed(() => props.collapsedIds.has(props.momentId))

const canPromote = computed(() => props.depth > 0 && Boolean(props.parentMomentId))
const canDemote = computed(() => Boolean(props.previousSiblingId))
const fallbackTargetMomentId = computed<string | null>(() => {
  if (props.previousSiblingId) {
    return props.previousSiblingId
  }
  if (props.depth > 0 && props.parentMomentId) {
    return props.parentMomentId
  }
  return null
})

const momentName = computed({
  get: () => moment.value?.name ?? '',
  set: (value: string) => {
    store.updateMoment(props.momentId, { name: value })
  }
})

const blockAccentStyle = computed(() => {
  const color = moment.value?.color
  return color ? { borderLeftColor: color } : undefined
})

function canMoveMomentToTarget (sourceMomentId: string, targetMomentId: string): boolean {
  return !isDescendantOrSelf(targetMomentId, sourceMomentId, id => store.getMoment(id))
}

function moveMomentSafe (sourceMomentId: string, referenceMomentId: string, where: string) {
  const source = store.getMoment(sourceMomentId)
  const reference = store.getMoment(referenceMomentId)
  if (!source || !reference) {
    return
  }

  let destination = reference
  let insertIndex = 0
  if (where.startsWith('in:')) {
    const target = store.getMoment(where.slice(3))
    if (!target) {
      return
    }
    destination = target
    insertIndex = destination.children.length
  } else if (where === 'before' || where === 'after') {
    const parent = store.getMoment(reference.parentId)
    if (!parent) {
      return
    }
    destination = parent
    const refIndex = destination.children.findIndex(c => c.id === reference.id)
    if (refIndex === -1) {
      return
    }
    insertIndex = where === 'before' ? refIndex : refIndex + 1
  }

  const oldParentId = source.parentId
  const siblingIds = destination.children.map(c => c.id)
  const existingIndex = siblingIds.indexOf(sourceMomentId)
  if (existingIndex !== -1) {
    siblingIds.splice(existingIndex, 1)
    if (existingIndex < insertIndex) {
      insertIndex -= 1
    }
  }
  siblingIds.splice(insertIndex, 0, sourceMomentId)

  history.beginTransaction(`Move moment ${source.name}`)
  store.updateMoment(sourceMomentId, { parentId: destination.id, childIndex: insertIndex })
  siblingIds.forEach((id, index) => {
    store.updateMoment(id, { childIndex: index })
  })
  if (oldParentId && oldParentId !== destination.id) {
    const oldParent = store.getMoment(oldParentId)
    oldParent?.children
      .filter(c => c.id !== sourceMomentId)
      .forEach((child, index) => {
        store.updateMoment(child.id, { childIndex: index })
      })
  }
  history.commitTransaction()
}

function promoteMoment () {
  if (canPromote.value) {
    moveMomentSafe(props.momentId, props.parentMomentId, 'after')
  }
}

function demoteMoment () {
  if (!props.previousSiblingId) {
    return
  }
  const previousSibling = store.getMoment(props.previousSiblingId)
  if (!previousSibling) {
    return
  }
  moveMomentSafe(props.momentId, previousSibling.id, `in:${previousSibling.id}`)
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
  const currentKeys = orderedDescriptems.value.map(d => getDescriptemStableKey(d))
  const draggedItem = orderedDescriptems.value.find(d => d.id === draggedId)
  const targetItem = orderedDescriptems.value.find(d => d.id === targetId)
  if (!draggedItem || !targetItem) {
    return
  }
  const draggedKey = getDescriptemStableKey(draggedItem)
  const targetKey = getDescriptemStableKey(targetItem)
  const draggedIndex = currentKeys.indexOf(draggedKey)
  const targetIndex = currentKeys.indexOf(targetKey)

  let position: 'before' | 'after' = draggedIndex > targetIndex ? 'before' : 'after'
  const targetEl = event.currentTarget as HTMLElement | null
  if (targetEl && event.clientY > 0) {
    const rect = targetEl.getBoundingClientRect()
    position = event.clientY < rect.top + rect.height / 2 ? 'before' : 'after'
  }
  const nextKeys = reorderIdList(currentKeys, draggedKey, targetKey, position)
  emit('reorder-descriptem', currentMomentKey.value, nextKeys)
}

function onDropAddSelection (selectionData: string) {
  const selection = parseTextSelection(selectionData)
  if (selection) {
    store.addTextSelectionToMoment(selection, props.momentId)
  }
}

function onDropAddAnnotation (annotationId: string) {
  const annotation = store.getAnnotation(annotationId)
  if (annotation) {
    store.addTextSelectionToMoment(
      {
        startIndex: annotation.startIndex,
        endIndex: annotation.endIndex,
        interviewId: annotation.interviewId
      },
      props.momentId
    )
  }
}

function onDropMoveDescriptem (descriptemId: string) {
  const descriptem = store.getDescriptem(descriptemId)
  if (!descriptem) {
    return
  }
  if (descriptem.justification?.parentId === props.momentId) {
    return
  }
  history.beginTransaction(`Move descriptem to moment ${props.momentId}`)
  const payload = {
    startIndex: descriptem.startIndex,
    endIndex: descriptem.endIndex,
    interviewId: descriptem.interviewId,
    note: descriptem.note
  }
  store.addTextSelectionToMoment(payload, props.momentId)
  store.deleteDescriptem(descriptemId)
  history.commitTransaction()
}

function createEmptySubMoment () {
  store.addMoment(istore.newMomentId(), props.momentId, `in:${props.momentId}`)
}

function onDropMomentInside (sourceMomentId: string) {
  if (!sourceMomentId) {
    createEmptySubMoment()
    return
  }
  if (canMoveMomentToTarget(sourceMomentId, props.momentId)) {
    moveMomentSafe(sourceMomentId, props.momentId, `in:${props.momentId}`)
  }
}

function onDropMoveOrCreateMoment (sourceMomentId: string, where: string) {
  if (!sourceMomentId) {
    store.addMoment(istore.newMomentId(), props.momentId, where)
    return
  }
  const targetId = where.startsWith('in:') ? where.slice(3) : props.momentId
  if (canMoveMomentToTarget(sourceMomentId, targetId)) {
    moveMomentSafe(sourceMomentId, props.momentId, where)
  }
}

function onDropCreateFromSelection (selectionData: string, where: string) {
  const selection = parseTextSelection(selectionData)
  if (selection && moment.value) {
    store.addMoment(istore.newMomentId(), props.momentId, where, selection)
  }
}

function onDropCreateFromAnnotation (annotationId: string, where: string) {
  const annotation = store.getAnnotation(annotationId)
  if (annotation && moment.value) {
    store.addMoment(istore.newMomentId(), props.momentId, where, {
      startIndex: annotation.startIndex,
      endIndex: annotation.endIndex,
      interviewId: annotation.interviewId
    })
  }
}

function onDropCreateFromDescriptem (descriptemId: string, where: string) {
  const descriptem = store.getDescriptem(descriptemId)
  if (descriptem && moment.value) {
    store.addMoment(istore.newMomentId(), props.momentId, where, {
      startIndex: descriptem.startIndex,
      endIndex: descriptem.endIndex,
      interviewId: descriptem.interviewId
    })
  }
}

function splitMomentFromDescriptem (descriptemId: string) {
  const current = moment.value
  const parent = store.getMoment(props.parentMomentId)
  if (!current || !parent) {
    return
  }
  const list = orderedDescriptems.value
  const splitIndex = list.findIndex(d => d.id === descriptemId)
  if (splitIndex === -1) {
    return
  }
  const remaining = list.slice(0, splitIndex)
  const moving = list.slice(splitIndex)
  const insertIndex = current.childIndex + 1
  const newName = istore.newMomentId()
  const siblingsAfter = parent.children.filter(c => c.childIndex >= insertIndex)
  const repo = store.getRepo()

  history.beginTransaction(`Split moment ${current.name}`)
  repo.Moment.save({
    name: newName,
    parentId: parent.id,
    childIndex: insertIndex,
    interviewId: current.interviewId,
    isExpanded: true,
    specificsynchronicmodel: repo.SpecificSynchronicModel.make({
      name: 'Initial',
      categories: []
    }),
    justification: {
      name: '',
      descriptems: moving.map(d => ({
        startIndex: d.startIndex,
        endIndex: d.endIndex,
        interviewId: d.interviewId,
        note: d.note
      }))
    }
  })
  siblingsAfter.forEach(sibling => {
    store.updateMoment(sibling.id, { childIndex: sibling.childIndex + 1 })
  })
  moving.forEach(d => {
    store.deleteDescriptem(d.id)
  })
  history.commitTransaction()

  if (props.descriptemOrderMap[currentMomentKey.value]) {
    emit('reorder-descriptem', currentMomentKey.value, remaining.map(d => getDescriptemStableKey(d)))
    const slashIdx = currentMomentKey.value.lastIndexOf('/')
    const colonIdx = currentMomentKey.value.indexOf('::')
    const newMomentKey = slashIdx !== -1
      ? `${currentMomentKey.value.slice(0, slashIdx)}/${newName}`
      : colonIdx !== -1
        ? `${currentMomentKey.value.slice(0, colonIdx)}::${newName}`
        : newName
    emit('reorder-descriptem', newMomentKey, moving.map(d => getDescriptemStableKey(d)))
  }
}

function deleteMomentKeepDescriptems () {
  const targetId = fallbackTargetMomentId.value
  const current = moment.value
  if (!targetId || !current) {
    return
  }
  const target = store.getMoment(targetId)
  if (!target) {
    return
  }
  const oldDescriptems = [...orderedDescriptems.value]
  const childrenToReparent = [...current.children]
  const repo = store.getRepo()

  history.beginTransaction(`Delete moment ${current.name} keeping descriptems`)
  for (const descriptem of oldDescriptems) {
    const payload = {
      startIndex: descriptem.startIndex,
      endIndex: descriptem.endIndex,
      interviewId: descriptem.interviewId,
      note: descriptem.note
    }
    store.addTextSelectionToMoment(payload, targetId)
    store.deleteDescriptem(descriptem.id)
  }
  let nextChildIndex = target.children.length
  for (const child of childrenToReparent) {
    store.updateMoment(child.id, {
      parentId: targetId,
      childIndex: nextChildIndex++
    })
  }
  repo.Moment.where('id', props.momentId).delete()
  repo.Justification.where('parentId', props.momentId).delete()
  history.commitTransaction()
}

const menuActions = computed<NamedAction[]>(() => {
  const actions: NamedAction[] = [
    [t('addSubMoment'), createEmptySubMoment]
  ]
  if (fallbackTargetMomentId.value) {
    actions.push([t('deleteMomentKeepDescriptems'), deleteMomentKeepDescriptems])
  }
  actions.push([t('deleteMoment'), () => store.deleteMoment(props.momentId)])
  return actions
})
</script>

<style scoped>
.textual-moment-wrapper {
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
  display: flex;
  flex-direction: column;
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

.collapse-btn {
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

.moment-drag-handle:hover {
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

.moment-title:hover {
  background-color: #eef2f6;
}

.collapsed-summary {
  font-size: 0.8rem;
  color: #6e7781;
  margin-left: 4px;
}

.moment-level-controls {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 2px;
  color: #57606a;
}

.moment-actions {
  display: flex;
  flex-direction: row;
  align-items: center;
  opacity: 0;
  transition: opacity 0.15s ease;
}

.textual-moment-header:hover .moment-actions {
  opacity: 1;
}

.textual-moment-descriptems {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-top: 4px;
}

.descriptem-reorder-dropzone {
  width: 100%;
  display: flex;
  flex-direction: column;
  border-radius: 3px;
}

.empty-descriptems-hint {
  margin: 2px 0;
  font-size: 0.85rem;
  font-style: italic;
  color: #8c959f;
}

.textual-moment-children {
  display: flex;
  flex-direction: column;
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
