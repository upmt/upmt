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
            class="moment-title-drag"
            :data="momentId">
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
          </DragElement>

          <NoteIcon :element="moment" />

          <span
            v-if="isCollapsed && (descriptems.length || moment.children.length)"
            class="collapsed-summary">
            ({{ t('collapsedSummary', { descriptems: descriptems.length, children: moment.children.length }) }})
          </span>

          <q-space />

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
          <TextualDescriptemItem
            v-for="descriptem in descriptems"
            :key="descriptem.id"
            :descriptemId="descriptem.id" />
          <p
            v-if="descriptems.length === 0"
            class="empty-descriptems-hint">
            {{ t('dropDescriptemHint') }}
          </p>
        </div>
      </DropZone>

      <div
        v-if="!isCollapsed"
        class="textual-moment-children">
        <TextualMomentBlock
          v-for="(child, index) in moment.children"
          :key="child.id"
          :momentId="child.id"
          :depth="props.depth + 1"
          :isLast="index === moment.children.length - 1"
          :collapsedIds="collapsedIds"
          @toggle-collapse="emit('toggle-collapse', $event)" />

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
 * All data mutations go through native projectStore actions to preserve Undo/Redo integrity.
 */
import { computed } from 'vue'
import { useTextualMomentsI18n } from './useTextualMomentsI18n'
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
import { isDescendantOrSelf, parseTextSelection } from './textualMomentsUtils'

defineOptions({
  name: 'TextualMomentBlock'
})

const props = withDefaults(defineProps<{
  momentId: string
  depth?: number
  isLast?: boolean
  collapsedIds: ReadonlySet<string>
}>(), {
  depth: 0,
  isLast: false
})

const emit = defineEmits<{
  'toggle-collapse': [momentId: string]
}>()

const { t } = useTextualMomentsI18n()
const store = useProjectStore()
const istore = useInterfaceStore()
const history = useHistory()

const moment = computed(() => store.getMoment(props.momentId))
const descriptems = computed(() => moment.value?.justification?.descriptems ?? [])
const isCollapsed = computed(() => props.collapsedIds.has(props.momentId))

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
  store.addTextSelectionToMoment(
    {
      startIndex: descriptem.startIndex,
      endIndex: descriptem.endIndex,
      interviewId: descriptem.interviewId
    },
    props.momentId
  )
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
    store.moveMoment(sourceMomentId, props.momentId, `in:${props.momentId}`)
  }
}

function onDropMoveOrCreateMoment (sourceMomentId: string, where: string) {
  if (!sourceMomentId) {
    store.addMoment(istore.newMomentId(), props.momentId, where)
    return
  }
  const targetId = where.startsWith('in:') ? where.slice(3) : props.momentId
  if (canMoveMomentToTarget(sourceMomentId, targetId)) {
    store.moveMoment(sourceMomentId, props.momentId, where)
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

const menuActions = computed<NamedAction[]>(() => [
  [t('addSubMoment'), createEmptySubMoment],
  [t('deleteMoment'), () => store.deleteMoment(props.momentId)]
])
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

.moment-title-drag {
  align-items: center;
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
  min-height: 10px;
  padding: 0 8px;
  margin: 2px 0;
  border-radius: 3px;
  align-items: center;
  transition: min-height 0.12s ease, background-color 0.12s ease;
}

.textual-drop-label {
  font-size: 0.72rem;
  color: #6e7781;
  opacity: 0;
  user-select: none;
  transition: opacity 0.12s ease;
}

.textual-drop-slot:hover .textual-drop-label,
.textual-drop-slot.is_droppable .textual-drop-label {
  opacity: 1;
}

.textual-drop-slot.is_droppable {
  min-height: 26px;
}

.textual-drop-submoment {
  margin-top: 2px;
}
</style>
