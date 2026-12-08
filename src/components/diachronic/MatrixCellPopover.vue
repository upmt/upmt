<template>
  <!--
    Pinned detail popover opened when clicking a cell in the Diachronic × Synchronic
    Matrix. Displays folded subcategory breakdown (with a one-click Expand button)
    and all matching specific moments with their verbatims.
  -->
  <div v-if="cell" class="matrix-detail-popover">
    <div class="matrix-detail-popover-hdr">
      <div class="col ellipsis">
        <div class="text-weight-bold text-primary ellipsis" style="font-size: 12.5px;">
          {{ cell.colLabel }} × {{ cell.rowName }}
        </div>
        <div class="text-caption text-grey-8">
          {{ cell.subtitle }}
        </div>
      </div>

      <div class="row items-center q-gutter-xs no-wrap">
        <q-btn
          v-if="cell.isFolded"
          dense
          unelevated
          no-caps
          size="xs"
          color="primary"
          :label="t('diachronicViews.matrix.popoverExpandBtn', { name: cell.rowName })"
          @click="emit('expand', cell.rowName)"
        />
        <q-btn
          dense
          flat
          round
          size="xs"
          icon="mdi-close"
          :title="t('diachronicViews.matrix.popoverCloseTooltip')"
          @click="emit('close')"
        />
      </div>
    </div>

    <div class="matrix-detail-popover-body">
      <div
        v-if="cell.isFolded && cell.breakdown.length"
        class="folded-breakdown-box"
      >
        <div class="folded-breakdown-title">
          {{ t('diachronicViews.matrix.popoverFoldedTitle') }}
        </div>
        <div
          v-for="b in cell.breakdown"
          :key="b.pathLabel"
          class="folded-breakdown-row"
        >
          <span>
            <span class="s-mini-icon">S</span>
            <strong>{{ b.pathLabel }}</strong>
          </span>
          <span class="text-weight-bold text-primary">
            {{ b.count }} occ. ({{ b.interviews.join(', ') }})
          </span>
        </div>
        <div v-if="cell.absentNames.length" class="absent-subcats-note">
          {{
            t('diachronicViews.matrix.popoverAbsentSubcats', {
              names: cell.absentNames.join(', ')
            })
          }}
        </div>
      </div>

      <div v-if="cell.verbatimsList.length">
        <div class="verbatims-section-title">
          {{ t('diachronicViews.matrix.popoverMomentsTitle') }}
        </div>
        <div
          v-for="(item, idx) in cell.verbatimsList"
          :key="idx"
          class="popover-moment-item"
        >
          <div class="popover-moment-header">
            [D] {{ item.momentName }} —
            <span class="text-weight-regular text-grey-8">{{ item.interviewLabel }}</span>
            <span v-if="item.subcatName" class="text-light-blue-9">
              • [S] {{ item.subcatName }}
            </span>
          </div>
          <div
            v-for="(v, vIdx) in item.verbatims"
            :key="vIdx"
            class="popover-verbatim"
          >
            “{{ v }}”
          </div>
        </div>
      </div>

      <div v-else class="text-grey-7 text-italic">
        {{ t('diachronicViews.matrix.popoverEmpty') }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useDiachronicI18n } from 'src/composables/useDiachronicI18n'
import type { PinnedMatrixCellPayload } from 'src/utils/diachronic/types'

defineOptions({
  name: 'MatrixCellPopover'
})

defineProps<{
  /** Currently pinned matrix cell, or null when closed. */
  cell: PinnedMatrixCellPayload | null
}>()

const emit = defineEmits<{
  (e: 'expand', rowName: string): void
  (e: 'close'): void
}>()

const { t } = useDiachronicI18n()
</script>

<style scoped>
.matrix-detail-popover {
  position: fixed;
  right: 22px;
  bottom: 22px;
  width: 390px;
  max-width: calc(100vw - 32px);
  max-height: 440px;
  background: #ffffff;
  border: 1.5px solid #0d47a1;
  border-radius: 7px;
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.24);
  z-index: 2200;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.matrix-detail-popover-hdr {
  background: #eff6ff;
  border-bottom: 1px solid #bfdbfe;
  padding: 9px 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.matrix-detail-popover-body {
  padding: 10px 12px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 12px;
}

.folded-breakdown-box {
  background: #fffbeb;
  border: 1px solid #fcd34d;
  border-radius: 5px;
  padding: 7px 9px;
}

.folded-breakdown-title {
  font-weight: 700;
  color: #92400e;
  margin-bottom: 4px;
  font-size: 11.5px;
}

.folded-breakdown-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 2px 0;
  border-bottom: 1px dashed rgba(217, 119, 6, 0.2);
}

.s-mini-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 12px;
  height: 12px;
  font-size: 8px;
  font-weight: 700;
  background: #666;
  color: #fff;
  border-radius: 2px;
  margin-right: 4px;
}

.absent-subcats-note {
  font-size: 10.5px;
  color: #64748b;
  margin-top: 5px;
  font-style: italic;
}

.verbatims-section-title {
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 4px;
  font-size: 11.5px;
}

.popover-moment-item {
  background: #f8fafc;
  border-left: 3px solid #21ba45;
  padding: 5px 8px;
  border-radius: 3px;
  margin-bottom: 5px;
}

.popover-moment-header {
  font-weight: 700;
  font-size: 11px;
  color: #0f172a;
}

.popover-verbatim {
  font-style: italic;
  color: #1e293b;
  font-size: 11px;
  margin-top: 2px;
}
</style>
