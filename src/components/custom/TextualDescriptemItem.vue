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
      <span
        class="textual-descriptem-text"
        :title="t('highlightTooltip')"
        @click="toggleHighlight">
        {{ descriptem.text }}
        <q-popup-edit
          v-model="descriptemJson"
          :title="t('editDescriptemTitle')"
          buttons
          v-slot="scope">
          <DescriptemModificationDialog
            v-model="scope.value"
            :initial="scope.initialValue" />
        </q-popup-edit>
      </span>
      <div class="textual-descriptem-actions">
        <ElementMenu :actions="menuActions" />
      </div>
    </DragElement>
  </div>
</template>

<script setup lang="ts">
/**
 * Full multi-line textual representation of a descriptem for top-to-bottom reading.
 * Reuses DragElement, DescriptemModificationDialog, ElementMenu and native store actions.
 */
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useTextualMomentsI18n } from './useTextualMomentsI18n'
import { useProjectStore } from 'stores/projectStore'
import { useInterfaceStore } from 'stores/interface'
import DragElement from 'components/DragElement.vue'
import DescriptemModificationDialog from 'components/DescriptemModificationDialog.vue'
import ElementMenu from 'components/ElementMenu.vue'
import type { NamedAction } from 'components/util'

interface DescriptemBounds {
  startIndex: number
  endIndex: number
}

const props = defineProps<{
  descriptemId: string
}>()

const { t } = useTextualMomentsI18n()
const store = useProjectStore()
const istore = useInterfaceStore()
const { highlightedDescriptemId } = storeToRefs(istore)

const descriptem = computed(() => store.getDescriptem(props.descriptemId))
const isHighlighted = computed(() => highlightedDescriptemId.value === props.descriptemId)

function toggleHighlight () {
  highlightedDescriptemId.value = isHighlighted.value ? '' : props.descriptemId
}

const descriptemJson = computed({
  get: () => (descriptem.value ? descriptem.value.toJSON() as DescriptemBounds : { startIndex: 0, endIndex: 0 }),
  set: (value: DescriptemBounds) => {
    store.updateDescriptem(props.descriptemId, {
      startIndex: value.startIndex,
      endIndex: value.endIndex
    })
  }
})

const menuActions = computed<NamedAction[]>(() => [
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
</style>
