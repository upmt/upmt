<template>
  <!--
    Floating interactive context menu for Specific Synchronic Model editing
    on top of `SynchronicSvgGraph`. Supports both node menus (rename, add child,
    create parent, abstraction type, criterion, note, color, contextualize `/`,
    promote to root, delete) and relation menus (abstraction type, criterion,
    add child).
  -->
  <Teleport to="body">
    <div
      v-if="modelValue"
      class="sg-ctx-backdrop"
      @click="close"
      @contextmenu.prevent="close"
    >
      <div
        class="sg-ctx-menu"
        :style="menuStyle"
        @click.stop
      >
        <!-- Header -->
        <div class="sg-ctx-header row items-center justify-between no-wrap">
          <div class="row items-center no-wrap ellipsis">
            <q-icon
              :name="targetKind === 'node' ? 'mdi-alpha-s-box-outline' : 'mdi-vector-polyline'"
              size="15px"
              class="q-mr-xs text-primary"
            />
            <span class="sg-ctx-title ellipsis">{{ targetTitle }}</span>
          </div>
          <q-btn flat dense round size="xs" icon="mdi-close" @click="close" />
        </div>

        <!-- Error banner & direct link to Synchronic Organizer when consistency issues exist -->
        <div v-if="errors && errors.length > 0" class="sg-ctx-error-box">
          <div class="sg-ctx-error-title row items-center no-wrap">
            <q-icon name="mdi-alert-circle-outline" size="14px" class="q-mr-xs" />
            <span>{{ t('synchronicSvg.errorBannerTitle') }}</span>
          </div>
          <div v-for="(err, idx) in errors.slice(0, 2)" :key="idx" class="sg-ctx-error-msg">
            {{ err }}
          </div>
          <q-btn
            dense
            unelevated
            no-caps
            size="xs"
            color="negative"
            icon="mdi-file-tree-outline"
            class="full-width q-mt-xs"
            :label="t('synchronicSvg.inspectInOrganizer')"
            @click="emitAndClose('openInOrganizer')"
          />
        </div>

        <q-list v-if="!readonly" dense class="sg-ctx-list">
          <!-- NODE-ONLY: Rename -->
          <q-item
            v-if="targetKind === 'node'"
            clickable
            @click="emitAndClose('rename')"
          >
            <q-item-section avatar class="sg-ctx-avatar">
              <q-icon name="mdi-pencil-outline" size="16px" />
            </q-item-section>
            <q-item-section>{{ t('synchronicSvg.actionRename') }}</q-item-section>
          </q-item>

          <!-- Add child (with generic suggestions submenu) -->
          <q-item clickable @click="emitAndClose('addChild', '')">
            <q-item-section avatar class="sg-ctx-avatar">
              <q-icon name="mdi-plus-circle-outline" size="16px" color="primary" />
            </q-item-section>
            <q-item-section>{{ t('synchronicSvg.actionAddChild') }}</q-item-section>
          </q-item>

          <div
            v-if="proposedChildren.length > 0"
            class="sg-ctx-suggestions q-px-sm q-pb-xs"
          >
            <div class="sg-ctx-section-label">{{ t('synchronicSvg.suggestedChildren') }}</div>
            <div class="row q-gutter-xs q-mt-xs">
              <q-chip
                v-for="opt in proposedChildren.slice(0, 6)"
                :key="opt.label"
                dense
                clickable
                size="sm"
                color="blue-1"
                text-color="primary"
                @click="emitAndClose('addChild', opt.name)"
              >
                + {{ opt.name }}
              </q-chip>
            </div>
          </div>

          <!-- NODE-ONLY: Create parent (for root) with Suggested Parents, or Promote to root (for child) -->
          <template v-if="targetKind === 'node' && isRoot">
            <q-item clickable @click="emitAndClose('createParent', '')">
              <q-item-section avatar class="sg-ctx-avatar">
                <q-icon name="mdi-arrow-up-bold-box-outline" size="16px" />
              </q-item-section>
              <q-item-section>{{ t('synchronicSvg.actionCreateParent') }}</q-item-section>
            </q-item>

            <div
              v-if="proposedParents && proposedParents.length > 0"
              class="sg-ctx-suggestions q-px-sm q-pb-xs"
            >
              <div class="sg-ctx-section-label">{{ t('synchronicSvg.suggestedParents') }}</div>
              <div class="row q-gutter-xs q-mt-xs">
                <q-chip
                  v-for="opt in proposedParents.slice(0, 6)"
                  :key="opt.label"
                  dense
                  clickable
                  size="sm"
                  color="indigo-1"
                  text-color="indigo-9"
                  @click="emitAndClose('createParent', opt.name)"
                >
                  ↑ {{ opt.name }}
                </q-chip>
              </div>
            </div>
          </template>

          <q-item
            v-if="targetKind === 'node' && !isRoot"
            clickable
            @click="emitAndClose('promoteRoot')"
          >
            <q-item-section avatar class="sg-ctx-avatar">
              <q-icon name="mdi-arrow-collapse-right" size="16px" />
            </q-item-section>
            <q-item-section>{{ t('synchronicSvg.actionPromoteRoot') }}</q-item-section>
          </q-item>

          <!-- RELATION-ONLY: Abstraction Type & Criterion (never shown in category menu) -->
          <template v-if="targetKind === 'relation'">
            <q-separator class="q-my-xs" />

            <div class="sg-ctx-section-label q-px-sm q-pt-xs">
              {{ t('synchronicSvg.abstractionTypeSection') }}
            </div>
            <div class="row q-px-sm q-py-xs q-gutter-xs">
              <q-btn
                dense
                no-caps
                size="xs"
                :unelevated="abstractionType === '' || abstractionType === 'generic'"
                :outline="abstractionType !== '' && abstractionType !== 'generic'"
                color="primary"
                :label="t('synchronicSvg.absGeneric')"
                @click="emitAndClose('setAbstraction', '')"
              />
              <q-btn
                dense
                no-caps
                size="xs"
                :unelevated="abstractionType === 'aggregation'"
                :outline="abstractionType !== 'aggregation'"
                color="primary"
                :label="t('synchronicSvg.absAggregation')"
                @click="emitAndClose('setAbstraction', 'aggregation')"
              />
              <q-btn
                dense
                no-caps
                size="xs"
                :unelevated="abstractionType === 'specialization'"
                :outline="abstractionType !== 'specialization'"
                color="primary"
                :label="t('synchronicSvg.absSpecialization')"
                @click="emitAndClose('setAbstraction', 'specialization')"
              />
            </div>

            <q-item clickable @click="emitAndClose('editCriterion')">
              <q-item-section avatar class="sg-ctx-avatar">
                <q-icon name="mdi-tag-text-outline" size="16px" />
              </q-item-section>
              <q-item-section>
                <span>{{ t('synchronicSvg.actionCriterion') }}</span>
                <span v-if="criterion" class="sg-ctx-sub ellipsis">“{{ criterion }}”</span>
              </q-item-section>
            </q-item>
          </template>

          <!-- NODE-ONLY: Note (using existing comment icon), Contextualize, Delete (Color moved to direct brush icon) -->
          <template v-if="targetKind === 'node'">
            <q-separator class="q-my-xs" />

            <q-item clickable @click="emitAndClose('editNote')">
              <q-item-section avatar class="sg-ctx-avatar">
                <q-icon :name="note ? 'mdi-chat' : 'mdi-chat-outline'" size="16px" />
              </q-item-section>
              <q-item-section>
                <span>{{ t('synchronicSvg.actionNote') }}</span>
                <span v-if="note" class="sg-ctx-sub ellipsis">{{ note }}</span>
              </q-item-section>
            </q-item>

            <q-item
              v-if="!isRoot || isContextualized"
              clickable
              @click="emitAndClose('toggleContextualized')"
            >
              <q-item-section avatar class="sg-ctx-avatar">
                <q-icon name="mdi-slash-forward" size="16px" />
              </q-item-section>
              <q-item-section>
                {{
                  isContextualized
                    ? t('synchronicSvg.actionStandardCheck')
                    : t('synchronicSvg.actionContextualizedCheck')
                }}
              </q-item-section>
            </q-item>

            <q-separator class="q-my-xs" />

            <q-item clickable class="text-negative" @click="emitAndClose('deleteOnly')">
              <q-item-section avatar class="sg-ctx-avatar">
                <q-icon name="mdi-delete-outline" size="16px" color="negative" />
              </q-item-section>
              <q-item-section>{{ t('synchronicSvg.actionDeleteOnly') }}</q-item-section>
            </q-item>

            <q-item
              v-if="hasChildren"
              clickable
              class="text-negative"
              @click="emitAndClose('deleteWithChildren')"
            >
              <q-item-section avatar class="sg-ctx-avatar">
                <q-icon name="mdi-delete-sweep-outline" size="16px" color="negative" />
              </q-item-section>
              <q-item-section>{{ t('synchronicSvg.actionDeleteWithChildren') }}</q-item-section>
            </q-item>
          </template>
        </q-list>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useDiachronicI18n } from 'src/composables/useDiachronicI18n'
import type { ProposedChildOption } from 'src/composables/useSynchronicSvgEditing'
import type { SynchronicAbstractionType } from 'src/utils/synchronicGraph/types'

defineOptions({
  name: 'SynchronicSvgContextMenu'
})

const props = defineProps<{
  modelValue: boolean
  x: number
  y: number
  targetKind: 'node' | 'relation'
  targetTitle: string
  isRoot: boolean
  hasChildren: boolean
  isContextualized: boolean
  abstractionType: SynchronicAbstractionType
  criterion: string
  note: string
  proposedChildren: ProposedChildOption[]
  proposedParents?: ProposedChildOption[]
  errors?: string[]
  readonly?: boolean
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
  (e: 'action', actionName: string, payload?: string): void
}>()

const { t } = useDiachronicI18n()

const menuStyle = computed(() => {
  const menuW = 264
  const menuH = props.targetKind === 'node' ? 400 : 210
  const left = Math.max(8, Math.min(window.innerWidth - menuW - 8, props.x))
  const top = Math.max(8, Math.min(window.innerHeight - menuH - 8, props.y))
  return {
    left: `${left}px`,
    top: `${top}px`
  }
})

function close(): void {
  emit('update:modelValue', false)
}

function emitAndClose(actionName: string, payload?: string): void {
  emit('action', actionName, payload)
  close()
}
</script>

<style scoped>
.sg-ctx-backdrop {
  position: fixed;
  inset: 0;
  z-index: 9998;
}

.sg-ctx-menu {
  position: fixed;
  width: 264px;
  background: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  box-shadow: 0 10px 28px rgba(15, 23, 42, 0.2);
  overflow: hidden;
  font-size: 12.5px;
}

.sg-ctx-header {
  padding: 6px 8px 6px 10px;
  background: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
}

.sg-ctx-title {
  font-weight: 700;
  font-size: 12px;
  color: #0f172a;
}

.sg-ctx-list {
  padding: 4px 0;
}

.sg-ctx-error-box {
  padding: 7px 10px;
  background: #fef2f2;
  border-bottom: 1px solid #fecaca;
  color: #991b1b;
}

.sg-ctx-error-title {
  font-size: 11px;
  font-weight: 700;
  color: #b91c1c;
}

.sg-ctx-error-msg {
  font-size: 10.5px;
  line-height: 1.3;
  margin-top: 2px;
  color: #7f1d1d;
}

.sg-ctx-avatar {
  min-width: 28px;
}

.sg-ctx-section-label {
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: #64748b;
}

.sg-ctx-sub {
  display: block;
  font-size: 10.5px;
  color: #64748b;
  max-width: 190px;
}
</style>
