<template>
  <!--
    Right-hand inspection panel displayed exclusively in the Transition Graph view.
    Shows the currently hovered/pinned Generic Diachronic Category, its full path,
    and all matching specific moments with their descriptems and synchronic categories.
  -->
  <aside v-if="gdcNode" class="inspection-panel column no-wrap">
    <div class="inspection-header q-pa-sm">
      <div class="row items-center justify-between q-mb-xs">
        <span class="inspection-kicker">
          {{ t('diachronicViews.transitions.inspectionTitle') }}
        </span>
        <q-btn
          dense
          size="xs"
          no-caps
          :outline="!pinned"
          :unelevated="pinned"
          :color="pinned ? 'primary' : 'grey-8'"
          icon="mdi-pin"
          :label="pinned ? t('diachronicViews.transitions.pinned') : t('diachronicViews.transitions.hoverActive')"
          @click="emit('togglePin')"
        >
          <q-tooltip>{{ t('diachronicViews.transitions.pinTooltip') }}</q-tooltip>
        </q-btn>
      </div>

      <div
        class="gdc-summary-card row items-center no-wrap q-gutter-xs"
        :style="{ backgroundColor: gdcMeta.bg }"
      >
        <span
          class="gdc-d-badge"
          :style="{ backgroundColor: gdcMeta.badgeBg }"
        >
          D
        </span>
        <div class="col ellipsis">
          <div class="text-weight-bold text-body2 text-grey-10 ellipsis">
            {{ gdcNode.name }}
          </div>
          <div class="text-caption text-grey-8 ellipsis">
            {{ t('diachronicViews.transitions.pathLabel') }} {{ gdcNode.fullName }}
          </div>
        </div>
      </div>

      <div class="row items-center q-gutter-xs q-mt-xs text-caption text-grey-9">
        <span>
          <strong>{{ moments.length }}</strong>
          {{ t('diachronicViews.common.momentsCount', { count: moments.length }).replace(`${moments.length} `, '') }}
        </span>
        <span>•</span>
        <span>
          <strong>{{ totalDescriptems }}</strong>
          {{ t('diachronicViews.common.descriptemsCount', { count: totalDescriptems }).replace(`${totalDescriptems} `, '') }}
        </span>
      </div>
    </div>

    <div class="inspection-body col q-pa-sm">
      <div
        v-if="!moments.length"
        class="text-center text-grey-6 text-italic q-pa-md"
      >
        {{ t('diachronicViews.transitions.noMatchingMoments') }}
      </div>

      <div
        v-for="m in moments"
        :key="m.id"
        class="inspected-moment-card q-mb-sm"
      >
        <div
          class="inspected-moment-top row items-center justify-between no-wrap"
          :style="{ backgroundColor: m.color || (m.isTransitional ? '#bbb' : '#f4f6f8') }"
        >
          <div class="row items-center no-wrap q-gutter-xs ellipsis">
            <span class="d-outline-icon">D</span>
            <span class="text-weight-bold ellipsis">{{ m.name }}</span>
          </div>
          <router-link
            class="interview-pill-link"
            :to="{ name: 'project', params: { projectId }, query: { tab: m.interviewName } }"
            :title="t('diachronicViews.common.openInterview')"
          >
            {{ m.interviewName }}<span v-if="m.participantName"> ({{ m.participantName }})</span>
          </router-link>
        </div>

        <div class="inspected-moment-content q-pa-xs">
          <div class="row items-center justify-between text-caption text-grey-8 q-mb-xs">
            <span>
              {{ t('diachronicViews.transitions.categoryLabel') }}
              <strong>{{ m.gdc ? m.gdc.name : t('diachronicViews.transitions.inheritedOrUnassigned') }}</strong>
            </span>
            <q-badge
              v-if="m.isTransitional"
              color="grey-4"
              text-color="grey-10"
              :label="t('diachronicViews.common.transitionalMoment')"
            />
          </div>

          <!-- Descriptems -->
          <div v-if="m.descriptems.length" class="q-mb-xs">
            <div class="section-mini-title">
              <q-icon name="mdi-format-quote-open" size="12px" />
              {{ t('diachronicViews.transitions.verbatimsTitle') }}
            </div>
            <div
              v-for="d in m.descriptems"
              :key="d.id"
              class="verbatim-box"
            >
              <span class="verbatim-text">“{{ d.text }}”</span>
              <small class="verbatim-meta">
                {{ t('diachronicViews.transitions.charsRange', { start: d.startIndex, end: d.endIndex }) }}
                • {{ m.interviewName }}
              </small>
            </div>
          </div>

          <!-- Synchronic Categories -->
          <div v-if="m.synchronicCategoriesFlat.length">
            <div class="section-mini-title">
              <span class="s-filled-icon">S</span>
              {{ t('diachronicViews.transitions.synchronicTitle', { count: m.synchronicCategoriesFlat.length }) }}
            </div>
            <div class="column q-gutter-xs">
              <div
                v-for="sc in m.synchronicCategoriesFlat"
                :key="sc.id"
                class="synchronic-chip"
              >
                <span class="s-filled-icon">S</span>
                <strong>{{ sc.path.join(' › ') }}</strong>
                <span v-if="sc.descriptems.length" class="sync-verbatim">
                  (“{{ sc.descriptems.map((d) => d.text).join('”, “') }}”)
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useDiachronicI18n } from 'src/composables/useDiachronicI18n'
import type { GdcNode, GdcVisualMeta, ParsedMoment } from 'src/utils/diachronic/types'

defineOptions({
  name: 'TransitionInspectionPanel'
})

const props = defineProps<{
  /** Active μPMT project identifier (for deep-linking to the interview editor). */
  projectId: string
  /** Inspected Generic Diachronic Category node. */
  gdcNode: GdcNode | null
  /** Visual palette for the inspected GDC. */
  gdcMeta: GdcVisualMeta
  /** Matching specific moments under this GDC (including descendants). */
  moments: ParsedMoment[]
  /** Whether the selection is pinned against hover updates. */
  pinned: boolean
}>()

const emit = defineEmits<{
  (e: 'togglePin'): void
}>()

const { t } = useDiachronicI18n()

const totalDescriptems = computed(() =>
  props.moments.reduce((sum, m) => sum + m.descriptems.length, 0)
)
</script>

<style scoped>
.inspection-panel {
  width: 340px;
  min-width: 300px;
  max-width: 360px;
  height: 100%;
  border-left: 1px solid #d6dbe0;
  background: #fff;
  overflow: hidden;
  flex-shrink: 0;
}

.inspection-header {
  border-bottom: 1px solid #e2e8f0;
  background: #f8fafc;
}

.inspection-kicker {
  font-size: 10.5px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: #475569;
}

.gdc-summary-card {
  padding: 6px 8px;
  border-radius: 4px;
  border: 1px solid rgba(0, 0, 0, 0.18);
}

.gdc-d-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  border-radius: 2px;
  font-size: 11px;
  font-weight: 700;
  color: #fff;
  flex-shrink: 0;
}

.inspection-body {
  overflow-y: auto;
}

.inspected-moment-card {
  border: 1px solid #cbd5e1;
  border-radius: 4px;
  overflow: hidden;
  background: #fff;
}

.inspected-moment-top {
  padding: 4px 7px;
  font-size: 12px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.12);
}

.d-outline-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 13px;
  height: 13px;
  font-size: 9px;
  font-weight: 700;
  border: 1.5px solid #222;
  background: #fff;
  border-radius: 2px;
  flex-shrink: 0;
}

.s-filled-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 11px;
  height: 11px;
  font-size: 8px;
  font-weight: 700;
  background: #666;
  color: #fff;
  border-radius: 2px;
  flex-shrink: 0;
}

.interview-pill-link {
  font-size: 10.5px;
  font-weight: 600;
  background: rgba(255, 255, 255, 0.88);
  padding: 1px 6px;
  border-radius: 10px;
  border: 1px solid rgba(0, 0, 0, 0.2);
  color: #0d47a1;
  text-decoration: none;
  white-space: nowrap;
}

.interview-pill-link:hover {
  text-decoration: underline;
}

.section-mini-title {
  font-weight: 700;
  font-size: 11px;
  color: #333;
  margin-bottom: 3px;
  display: flex;
  align-items: center;
  gap: 4px;
}

.verbatim-box {
  margin-bottom: 4px;
  line-height: 1.35;
  background: #f8fafc;
  padding: 4px 6px;
  border-left: 3px solid #21ba45;
  border-radius: 2px;
  font-size: 11.5px;
}

.verbatim-text {
  background: rgba(123, 207, 123, 0.22);
  padding: 0 2px;
}

.verbatim-meta {
  display: block;
  color: #64748b;
  font-size: 10px;
  margin-top: 2px;
}

.synchronic-chip {
  font-size: 11px;
  background: #f1f5f9;
  border: 1px solid #cbd5e1;
  border-radius: 3px;
  padding: 2px 5px;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px;
}

.sync-verbatim {
  color: #1b5e20;
  font-style: italic;
}
</style>
