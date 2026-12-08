<template>
  <!--
    Structured reference guide documenting every diagnostic detected by the
    Synchronic Model Organizer (Name, Explanation, Example(s), Proposed fix(es)),
    grouped by severity level (Errors, Warnings, Info).
  -->
  <q-dialog
    :model-value="modelValue"
    @update:model-value="emit('update:modelValue', $event)"
  >
    <q-card class="audit-help-card column no-wrap">
      <q-card-section class="row items-center justify-between q-pb-sm help-header">
        <div class="row items-center q-gutter-sm">
          <q-icon name="mdi-help-circle-outline" size="24px" color="primary" />
          <div>
            <div class="text-subtitle1 text-weight-bold">
              {{ t('diachronicViews.synchronicOrganizer.helpDialogTitle') }}
            </div>
            <div class="text-caption text-grey-7">
              {{ t('diachronicViews.synchronicOrganizer.helpDialogSubtitle') }}
            </div>
          </div>
        </div>
        <q-btn
          flat
          dense
          round
          icon="mdi-close"
          color="grey-7"
          @click="emit('update:modelValue', false)"
        />
      </q-card-section>

      <q-separator />

      <q-card-section class="col help-body q-pa-md">
        <div
          v-for="section in sections"
          :key="section.severity"
          class="q-mb-lg"
        >
          <div class="row items-center q-gutter-xs q-mb-sm">
            <q-icon :name="section.icon" size="18px" :color="section.color" />
            <span class="text-subtitle2 text-weight-bold" :class="`text-${section.color}`">
              {{ section.title }}
            </span>
          </div>

          <div
            v-for="entry in section.entries"
            :key="entry.key"
            class="help-entry q-pa-sm q-mb-sm"
            :class="`help-entry-${section.severity}`"
          >
            <div class="row items-center q-gutter-sm q-mb-xs">
              <q-badge
                :color="section.badgeBg"
                :text-color="section.badgeText"
                class="text-weight-bold"
              >
                {{ entry.name }}
              </q-badge>
            </div>

            <div class="help-field q-mb-xs">
              <span class="help-field-label">
                {{ t('diachronicViews.synchronicOrganizer.helpFieldExplanation') }}:
              </span>
              <span>{{ entry.explanation }}</span>
            </div>

            <div class="help-field q-mb-xs">
              <span class="help-field-label">
                {{ t('diachronicViews.synchronicOrganizer.helpFieldExamples') }}:
              </span>
              <span class="text-italic">{{ entry.example }}</span>
            </div>

            <div class="help-field">
              <span class="help-field-label">
                {{ t('diachronicViews.synchronicOrganizer.helpFieldFixes') }}:
              </span>
              <span>{{ entry.fixes }}</span>
            </div>
          </div>
        </div>
      </q-card-section>

      <q-separator />

      <q-card-actions align="right" class="q-px-md q-py-sm">
        <q-btn
          unelevated
          no-caps
          color="primary"
          :label="t('diachronicViews.synchronicOrganizer.helpCloseAction')"
          @click="emit('update:modelValue', false)"
        />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useDiachronicI18n } from 'src/composables/useDiachronicI18n'
import type { SynchronicIssueSeverity } from 'src/utils/diachronic/synchronicAudit'

interface HelpEntry {
  key: string
  name: string
  explanation: string
  example: string
  fixes: string
}

interface HelpSection {
  severity: SynchronicIssueSeverity
  title: string
  icon: string
  color: string
  badgeBg: string
  badgeText: string
  entries: HelpEntry[]
}

defineOptions({
  name: 'SynchronicAuditHelpDialog'
})

defineProps<{
  /** Dialog open state. */
  modelValue: boolean
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', open: boolean): void
}>()

const { t } = useDiachronicI18n()

const sections = computed<HelpSection[]>(() => [
  {
    severity: 'error',
    title: t('diachronicViews.synchronicOrganizer.helpGroupErrors'),
    icon: 'mdi-alert-circle',
    color: 'negative',
    badgeBg: 'red-1',
    badgeText: 'negative',
    entries: [
      {
        key: 'cycle',
        name: t('diachronicViews.synchronicOrganizer.tabIssueCycle'),
        explanation: t('diachronicViews.synchronicOrganizer.helpCycleExplanation'),
        example: t('diachronicViews.synchronicOrganizer.helpCycleExample'),
        fixes: t('diachronicViews.synchronicOrganizer.helpCycleFixes')
      },
      {
        key: 'abstraction_conflict',
        name: t('diachronicViews.synchronicOrganizer.tabIssueAbstraction'),
        explanation: t('diachronicViews.synchronicOrganizer.helpAbstractionExplanation'),
        example: t('diachronicViews.synchronicOrganizer.helpAbstractionExample'),
        fixes: t('diachronicViews.synchronicOrganizer.helpAbstractionFixes')
      }
    ]
  },
  {
    severity: 'warning',
    title: t('diachronicViews.synchronicOrganizer.helpGroupWarnings'),
    icon: 'mdi-alert',
    color: 'amber-10',
    badgeBg: 'amber-2',
    badgeText: 'amber-10',
    entries: [
      {
        key: 'multi_parent',
        name: t('diachronicViews.synchronicOrganizer.tabIssueMultiParent'),
        explanation: t('diachronicViews.synchronicOrganizer.helpMultiParentExplanation'),
        example: t('diachronicViews.synchronicOrganizer.helpMultiParentExample'),
        fixes: t('diachronicViews.synchronicOrganizer.helpMultiParentFixes')
      },
      {
        key: 'partial_root',
        name: t('diachronicViews.synchronicOrganizer.tabIssuePartialRoot'),
        explanation: t('diachronicViews.synchronicOrganizer.helpPartialRootExplanation'),
        example: t('diachronicViews.synchronicOrganizer.helpPartialRootExample'),
        fixes: t('diachronicViews.synchronicOrganizer.helpPartialRootFixes')
      },
      {
        key: 'missing_descriptem',
        name: t('diachronicViews.synchronicOrganizer.tabIssueMissingDescriptem'),
        explanation: t('diachronicViews.synchronicOrganizer.helpMissingDescriptemExplanation'),
        example: t('diachronicViews.synchronicOrganizer.helpMissingDescriptemExample'),
        fixes: t('diachronicViews.synchronicOrganizer.helpMissingDescriptemFixes')
      },
      {
        key: 'dual_role',
        name: t('diachronicViews.synchronicOrganizer.tabIssueDualRole'),
        explanation: t('diachronicViews.synchronicOrganizer.helpDualRoleExplanation'),
        example: t('diachronicViews.synchronicOrganizer.helpDualRoleExample'),
        fixes: t('diachronicViews.synchronicOrganizer.helpDualRoleFixes')
      },
      {
        key: 'color_conflict',
        name: t('diachronicViews.synchronicOrganizer.tabIssueColor'),
        explanation: t('diachronicViews.synchronicOrganizer.helpColorExplanation'),
        example: t('diachronicViews.synchronicOrganizer.helpColorExample'),
        fixes: t('diachronicViews.synchronicOrganizer.helpColorFixes')
      }
    ]
  },
  {
    severity: 'info',
    title: t('diachronicViews.synchronicOrganizer.helpGroupInfo'),
    icon: 'mdi-information-outline',
    color: 'light-blue-9',
    badgeBg: 'light-blue-1',
    badgeText: 'light-blue-10',
    entries: [
      {
        key: 'near_duplicate',
        name: t('diachronicViews.synchronicOrganizer.tabIssueNearDuplicate'),
        explanation: t('diachronicViews.synchronicOrganizer.helpDuplicateExplanation'),
        example: t('diachronicViews.synchronicOrganizer.helpDuplicateExample'),
        fixes: t('diachronicViews.synchronicOrganizer.helpDuplicateFixes')
      },
      {
        key: 'default_name',
        name: t('diachronicViews.synchronicOrganizer.tabIssueDefaultName'),
        explanation: t('diachronicViews.synchronicOrganizer.helpDefaultNameExplanation'),
        example: t('diachronicViews.synchronicOrganizer.helpDefaultNameExample'),
        fixes: t('diachronicViews.synchronicOrganizer.helpDefaultNameFixes')
      },
      {
        key: 'no_parent',
        name: t('diachronicViews.synchronicOrganizer.tabIssueNoParent'),
        explanation: t('diachronicViews.synchronicOrganizer.helpNoParentExplanation'),
        example: t('diachronicViews.synchronicOrganizer.helpNoParentExample'),
        fixes: t('diachronicViews.synchronicOrganizer.helpNoParentFixes')
      },
      {
        key: 'singleton',
        name: t('diachronicViews.synchronicOrganizer.tabIssueSingleton'),
        explanation: t('diachronicViews.synchronicOrganizer.helpSingletonExplanation'),
        example: t('diachronicViews.synchronicOrganizer.helpSingletonExample'),
        fixes: t('diachronicViews.synchronicOrganizer.helpSingletonFixes')
      }
    ]
  }
])
</script>

<style scoped>
.audit-help-card {
  width: 760px;
  max-width: 94vw;
  max-height: 86vh;
}

.help-header {
  background: #f8fafc;
}

.help-body {
  overflow-y: auto;
  min-height: 0;
}

.help-entry {
  border-radius: 6px;
  border-left: 4px solid transparent;
  background: #ffffff;
  border-top: 1px solid #e2e8f0;
  border-right: 1px solid #e2e8f0;
  border-bottom: 1px solid #e2e8f0;
}

.help-entry-error {
  border-left-color: #dc2626;
  background: #fffafa;
}

.help-entry-warning {
  border-left-color: #d97706;
  background: #fffdf7;
}

.help-entry-info {
  border-left-color: #0284c7;
  background: #f8fcff;
}

.help-field {
  font-size: 12.5px;
  line-height: 1.45;
  color: #1e293b;
}

.help-field-label {
  font-weight: 700;
  color: #334155;
  margin-right: 4px;
}
</style>
