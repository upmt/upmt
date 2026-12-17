<template>
  <div
    v-if="descriptem"
    class="textual-descriptem"
    :class="{ 'is-highlighted': isHighlighted }"
    :data-descriptem="descriptem.id">
    <DragElement
      type="descriptem"
      class="textual-descriptem-drag"
      :data="descriptemId">
      <q-icon
        class="descriptem-quote-icon"
        size="xs"
        name="mdi-format-quote-close-outline"
        :title="t('highlightTooltip')"
        @click="toggleHighlight" />
      <span
        class="textual-descriptem-text"
        :title="t('highlightTooltip')"
        @click="toggleHighlight">
        {{ descriptem.text }}
      </span>
      <NoteIcon :element="descriptem" />
      <div class="textual-descriptem-actions">
        <ElementMenu :actions="menuActions" />
      </div>
    </DragElement>

    <q-dialog v-model="isEditDialogOpen">
      <q-card class="edit-descriptem-card">
        <q-card-section class="text-subtitle2">
          {{ t('editDescriptemTitle') }}
        </q-card-section>
        <q-card-section class="q-pt-none">
          <DescriptemModificationDialog
            v-if="isEditDialogOpen"
            v-model="draftBounds"
            :initial="initialBounds" />
        </q-card-section>
        <q-card-actions align="right">
          <q-btn
            flat
            dense
            no-caps
            :label="t('cancel')"
            v-close-popup />
          <q-btn
            flat
            dense
            no-caps
            color="primary"
            :label="t('save')"
            @click="saveDescriptemBounds" />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </div>
</template>

<script setup lang="ts">
/**
 * Full multi-line textual representation of a descriptem for top-to-bottom reading.
 * Direct click highlights in transcript; fragment editing is triggered from ElementMenu.
 */
import { computed, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useProjectStore } from 'stores/projectStore'
import { useInterfaceStore } from 'stores/interface'
import DragElement from 'components/DragElement.vue'
import DescriptemModificationDialog from 'components/DescriptemModificationDialog.vue'
import ElementMenu from 'components/ElementMenu.vue'
import NoteIcon from 'components/NoteIcon.vue'
import type { NamedAction, TextSelection } from 'components/util'
import { useTextualMomentsI18n } from './useTextualMomentsI18n'

const props = defineProps<{
  descriptemId: string
}>()

const emit = defineEmits<{
  'split-from-here': [descriptemId: string]
}>()

const { t } = useTextualMomentsI18n()
const store = useProjectStore()
const istore = useInterfaceStore()
const { highlightedDescriptemId } = storeToRefs(istore)

const descriptem = computed(() => store.getDescriptem(props.descriptemId))
const isHighlighted = computed(() => highlightedDescriptemId.value === props.descriptemId)

const isEditDialogOpen = ref(false)
const initialBounds = ref<TextSelection>({ startIndex: 0, endIndex: 0, interviewId: '' })
const draftBounds = ref<TextSelection>({ startIndex: 0, endIndex: 0, interviewId: '' })

function toggleHighlight () {
  highlightedDescriptemId.value = isHighlighted.value ? '' : props.descriptemId
}

function openEditDialog () {
  if (!descriptem.value) {
    return
  }
  const current: TextSelection = {
    startIndex: descriptem.value.startIndex,
    endIndex: descriptem.value.endIndex,
    interviewId: descriptem.value.interviewId
  }
  initialBounds.value = { ...current }
  draftBounds.value = { ...current }
  isEditDialogOpen.value = true
}

function saveDescriptemBounds () {
  store.updateDescriptem(props.descriptemId, {
    startIndex: draftBounds.value.startIndex,
    endIndex: draftBounds.value.endIndex
  })
  isEditDialogOpen.value = false
}

const menuActions = computed<NamedAction[]>(() => [
  [t('splitMomentFromHere'), () => emit('split-from-here', props.descriptemId)],
  [t('editDescriptem'), openEditDialog],
  [t('duplicateDescriptem'), () => store.duplicateDescriptem(props.descriptemId)],
  [t('deleteDescriptem'), () => store.deleteDescriptem(props.descriptemId)]
])
</script>

<style scoped>
.textual-descriptem {
  padding: 4px 8px;
  border-radius: 3px;
  border-left: 2px solid #d0d7de;
  background-color: #fafbfc;
  transition: background-color 0.15s ease, border-color 0.15s ease;
}

.textual-descriptem:hover {
  background-color: #f3f6fa;
}

.textual-descriptem.is-highlighted {
  background-color: var(--highlighted-color, #fff3cd);
  border-left-color: #c28e00;
}

.textual-descriptem-drag {
  width: 100%;
  align-items: flex-start;
  justify-content: space-between;
  gap: 6px;
}

.descriptem-quote-icon {
  flex: 0 0 auto;
  margin-top: 3px;
  opacity: 0.5;
  cursor: pointer;
}

.descriptem-quote-icon:hover {
  opacity: 0.8;
}

.textual-descriptem-text {
  flex: 1 1 auto;
  min-width: 0;
  white-space: pre-wrap;
  word-break: break-word;
  line-height: 1.5;
  font-size: 0.95rem;
  color: #1f2328;
  cursor: pointer;
}

.textual-descriptem-actions {
  flex: 0 0 auto;
  opacity: 0;
  transition: opacity 0.15s ease;
}

.textual-descriptem:hover .textual-descriptem-actions {
  opacity: 1;
}

.edit-descriptem-card {
  min-width: 360px;
  max-width: 720px;
}
</style>
