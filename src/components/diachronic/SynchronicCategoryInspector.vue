<template>
  <!--
    Reusable tabbed detail & reorganization inspector for a selected Generic
    Synchronic Category:
    - Compact rename / merge / contextualize header
    - One compact tab per detected diagnostic (with bespoke SVG mini-diagram &
      1-click atomic fixes), so diagnostics never consume excessive vertical space
    - Dedicated `Instances` tab showing each moment's COMPLETE specific
      synchronic graph (`SynchronicMomentModelGraph`) with the category
      highlighted + verbatim descriptems + direct jump to the moment
    - Dedicated `Hierarchy` tab with interactive neighborhood graph
      (`SynchronicContextMiniGraph`) and clear plain-language reorganization
      actions
  -->
  <div class="synchronic-category-inspector column fit no-wrap">
    <div
      v-if="!node"
      class="fit flex flex-center column text-grey-6 q-pa-xl text-center"
    >
      <q-icon name="mdi-alpha-s-box-outline" size="42px" class="q-mb-sm text-grey-4" />
      <div class="text-subtitle2">
        {{ t('diachronicViews.synchronicOrganizer.emptySelectionTitle') }}
      </div>
      <div class="text-caption q-mt-xs">
        {{ t('diachronicViews.synchronicOrganizer.emptySelectionHint') }}
      </div>
    </div>

    <template v-else>
      <!-- Compact Category Identity & Rename / Merge Header -->
      <div class="inspector-header q-px-md q-py-sm bg-white">
        <div class="row items-center justify-between q-gutter-sm no-wrap">
          <div class="row items-center q-gutter-xs col min-w-0">
            <q-icon name="mdi-alpha-s-box" size="20px" color="primary" />
            <q-input
              v-model="draftName"
              dense
              outlined
              class="col rename-input"
              :label="t('diachronicViews.synchronicOrganizer.categoryNameLabel')"
              @keyup.enter="onApplyRename"
            />
            <q-btn
              dense
              unelevated
              no-caps
              size="sm"
              color="primary"
              icon="mdi-check"
              :disable="!canApplyRename"
              :label="isMergeTarget ? t('diachronicViews.synchronicOrganizer.mergeAction') : t('diachronicViews.synchronicOrganizer.renameAction')"
              @click="onApplyRename"
            />
          </div>

          <q-btn
            dense
            outline
            no-caps
            size="sm"
            color="grey-8"
            icon="mdi-merge"
            :label="t('diachronicViews.synchronicOrganizer.mergeIntoAction')"
            @click="onPromptMergeInto"
          />
        </div>

        <!-- Compact Metadata & Slash Contextualization Strip -->
        <div class="row items-center q-gutter-xs q-mt-xs">
          <q-badge color="blue-1" text-color="primary" class="text-weight-bold">
            {{ t('diachronicViews.synchronicOrganizer.instancesCount', { count: node.instanceCount }) }}
          </q-badge>
          <q-badge color="grey-2" text-color="grey-9">
            {{ t('diachronicViews.synchronicOrganizer.interviewsCount', { count: node.interviewCount }) }}
          </q-badge>
          <q-badge
            color="teal-1"
            text-color="teal-10"
            class="cursor-help category-descriptems-badge"
          >
            {{ t('diachronicViews.synchronicOrganizer.descriptemsCount', { count: node.descriptemCount }) }}
            <q-tooltip
              anchor="bottom left"
              self="top left"
              class="bg-white text-grey-9 shadow-3 moment-desc-tooltip"
            >
              <div class="text-weight-bold text-caption q-mb-xs">
                {{ t('diachronicViews.synchronicOrganizer.categoryDescriptemsTooltipTitle', { count: allCategoryDescriptems.length }) }}
              </div>
              <div v-if="allCategoryDescriptems.length" class="column q-gutter-xs">
                <div
                  v-for="item in allCategoryDescriptems"
                  :key="item.id"
                  class="moment-tooltip-quote"
                >
                  <div class="text-caption text-grey-7">
                    {{ item.interviewLabel }} › {{ item.momentName }}
                  </div>
                  <div>“{{ item.text }}”</div>
                </div>
              </div>
              <div v-else class="text-caption text-grey-6 text-italic">
                {{ t('diachronicViews.synchronicOrganizer.noDescriptemsOnInstance') }}
              </div>
            </q-tooltip>
          </q-badge>
          <q-badge
            v-if="node.isContextualized"
            color="indigo-1"
            text-color="indigo-10"
          >
            {{ node.parents.length === 1
              ? t('diachronicViews.synchronicOrganizer.contextualizedWithParentBadge', { parent: node.parents[0]!.name })
              : t('diachronicViews.synchronicOrganizer.contextualizedBadge') }}
          </q-badge>
          <q-space />
          <q-btn
            v-if="!node.isContextualized && node.parents.length > 0"
            flat
            dense
            no-caps
            size="xs"
            color="primary"
            icon="mdi-slash-forward-box"
            :label="t('diachronicViews.synchronicOrganizer.addSlashAction')"
            @click="emit('toggleSlash', { categoryKey: node.key, enable: true })"
          />
          <q-btn
            v-else-if="node.isContextualized"
            flat
            dense
            no-caps
            size="xs"
            color="grey-8"
            icon="mdi-slash-forward-box"
            :label="t('diachronicViews.synchronicOrganizer.removeSlashAction')"
            @click="emit('toggleSlash', { categoryKey: node.key, enable: false })"
          />
        </div>
      </div>

      <!-- Compact Tabs: All instances, then Hierarchy (always visible), then Issues sorted by severity -->
      <q-tabs
        v-model="activeTab"
        dense
        no-caps
        align="left"
        outside-arrows
        mobile-arrows
        active-color="primary"
        indicator-color="primary"
        class="inspector-tabs bg-white"
      >
        <q-tab
          name="instances"
          icon="mdi-graph-outline"
          :label="t('diachronicViews.synchronicOrganizer.tabAllInstances', { count: node.instanceCount })"
        />

        <q-tab
          name="hierarchy"
          icon="mdi-sitemap-outline"
          :label="t('diachronicViews.synchronicOrganizer.tabHierarchy')"
        />

        <q-tab
          v-for="issue in sortedIssues"
          :key="issue.id"
          :name="`issue:${issue.type}`"
          :icon="issueIcon(issue.severity)"
          :class="`tab-sev-${issue.severity}`"
          :label="formatIssueTabLabel(issue)"
        />
      </q-tabs>

      <!-- Tab Panels -->
      <q-tab-panels
        v-model="activeTab"
        animated
        transition-prev="fade"
        transition-next="fade"
        class="col inspector-panels"
      >
        <!-- Issue Tab Panels (1 dedicated compact panel per issue, ordered by severity) -->
        <q-tab-panel
          v-for="issue in sortedIssues"
          :key="issue.id"
          :name="`issue:${issue.type}`"
          class="q-pa-md"
        >
          <div class="issue-banner q-pa-md" :class="`issue-${issue.severity}`">
            <div class="row items-center q-col-gutter-md">
              <!-- Explanation + visual diagram (2/3 width when actions exist, full width otherwise) -->
              <div :class="issueHasActions(issue) ? 'col-12 col-md-8' : 'col-12'">
                <div class="row items-center q-gutter-xs text-weight-bold issue-title">
                  <q-icon :name="issueIcon(issue.severity)" size="18px" />
                  <span>{{ formatIssueTitle(issue) }}</span>
                </div>

                <div class="text-body2 q-mt-xs issue-desc">
                  {{ formatIssueDescription(issue) }}
                </div>

                <SynchronicIssueDiagram
                  :issue="issue"
                  :display-name="node.displayName"
                />
              </div>

              <!-- Contextual 1-Click Atomic Fixes (right 1/3 column) -->
              <div
                v-if="issueHasActions(issue)"
                class="col-12 col-md-4 issue-actions-col"
              >
                <div class="column items-stretch q-gutter-xs">
                  <template v-if="issue.type === 'abstraction_conflict'">
                    <q-btn
                      dense
                      unelevated
                      no-caps
                      size="sm"
                      color="primary"
                      icon="mdi-cards-diamond-outline"
                      :label="t('diachronicViews.synchronicOrganizer.fixUnifyAggregation')"
                      @click="emit('unifyAbstraction', { categoryKey: node.key, targetType: 'aggregation' })"
                    >
                      <q-tooltip>{{ t('diachronicViews.synchronicOrganizer.tooltipFixUnifyAggregation') }}</q-tooltip>
                    </q-btn>
                    <q-btn
                      dense
                      unelevated
                      no-caps
                      size="sm"
                      color="secondary"
                      icon="mdi-triangle-outline"
                      :label="t('diachronicViews.synchronicOrganizer.fixUnifySpecialization')"
                      @click="emit('unifyAbstraction', { categoryKey: node.key, targetType: 'specialization' })"
                    >
                      <q-tooltip>{{ t('diachronicViews.synchronicOrganizer.tooltipFixUnifySpecialization') }}</q-tooltip>
                    </q-btn>
                    <q-btn
                      dense
                      outline
                      no-caps
                      size="sm"
                      color="grey-8"
                      icon="mdi-minus"
                      :label="t('diachronicViews.synchronicOrganizer.fixUnifyGeneric')"
                      @click="emit('unifyAbstraction', { categoryKey: node.key, targetType: '' })"
                    >
                      <q-tooltip>{{ t('diachronicViews.synchronicOrganizer.tooltipFixUnifyGeneric') }}</q-tooltip>
                    </q-btn>
                  </template>

                  <template v-else-if="issue.type === 'multi_parent' && !node.isContextualized">
                    <q-btn
                      dense
                      unelevated
                      no-caps
                      size="sm"
                      color="amber-9"
                      icon="mdi-slash-forward-box"
                      :label="t('diachronicViews.synchronicOrganizer.fixContextualizeSlash')"
                      @click="emit('toggleSlash', { categoryKey: node.key, enable: true })"
                    >
                      <q-tooltip>{{ t('diachronicViews.synchronicOrganizer.tooltipFixContextualizeSlash') }}</q-tooltip>
                    </q-btn>
                  </template>

                  <template v-else-if="issue.type === 'partial_root'">
                    <q-btn
                      v-for="parentName in (issue.details.parents ?? []).slice(0, 3)"
                      :key="parentName"
                      dense
                      unelevated
                      no-caps
                      size="sm"
                      color="amber-9"
                      icon="mdi-folder-move-outline"
                      :label="t('diachronicViews.synchronicOrganizer.fixGroupRootsUnder', { parent: parentName })"
                      @click="emit('groupRootsUnderParent', { categoryKey: node.key, parentName })"
                    >
                      <q-tooltip>
                        {{ t('diachronicViews.synchronicOrganizer.tooltipFixGroupRootsUnder', {
                          count: issue.details.rootCount ?? 0,
                          parent: parentName
                        }) }}
                      </q-tooltip>
                    </q-btn>
                    <q-btn
                      dense
                      outline
                      no-caps
                      size="sm"
                      color="amber-10"
                      icon="mdi-folder-plus-outline"
                      :label="t('diachronicViews.synchronicOrganizer.fixGroupRootsUnderOther')"
                      @click="onPromptGroupRootsUnderParent"
                    >
                      <q-tooltip>
                        {{ t('diachronicViews.synchronicOrganizer.tooltipFixGroupRootsUnderOther', {
                          count: issue.details.rootCount ?? 0
                        }) }}
                      </q-tooltip>
                    </q-btn>
                  </template>

                  <template v-else-if="issue.type === 'near_duplicate'">
                    <template
                      v-for="peer in issue.details.nearDuplicatePeers ?? []"
                      :key="peer"
                    >
                      <q-btn
                        dense
                        unelevated
                        no-caps
                        size="sm"
                        color="info"
                        icon="mdi-merge"
                        :label="t('diachronicViews.synchronicOrganizer.fixMergeSourceIntoTarget', {
                          source: node.displayName,
                          target: peer
                        })"
                        @click="emit('mergeInto', { sourceKey: node.key, targetName: peer })"
                      >
                        <q-tooltip>
                          {{ t('diachronicViews.synchronicOrganizer.tooltipFixMergeDirection', {
                            source: node.displayName,
                            target: peer
                          }) }}
                        </q-tooltip>
                      </q-btn>
                      <q-btn
                        dense
                        outline
                        no-caps
                        size="sm"
                        color="info"
                        icon="mdi-merge"
                        :label="t('diachronicViews.synchronicOrganizer.fixMergeSourceIntoTarget', {
                          source: peer,
                          target: node.displayName
                        })"
                        @click="emit('mergeInto', { sourceKey: peer, targetName: node.displayName })"
                      >
                        <q-tooltip>
                          {{ t('diachronicViews.synchronicOrganizer.tooltipFixMergeDirection', {
                            source: peer,
                            target: node.displayName
                          }) }}
                        </q-tooltip>
                      </q-btn>
                    </template>
                  </template>

                  <template v-else-if="issue.type === 'color_conflict'">
                    <q-btn
                      dense
                      unelevated
                      no-caps
                      size="sm"
                      color="primary"
                      icon="mdi-palette-outline"
                      :label="t('diachronicViews.synchronicOrganizer.fixHarmonizeColor')"
                      @click="emit('harmonizeColor', { categoryKey: node.key, color: node.color || '' })"
                    >
                      <q-tooltip>{{ t('diachronicViews.synchronicOrganizer.tooltipFixHarmonizeColor') }}</q-tooltip>
                    </q-btn>
                  </template>

                  <template v-else-if="issue.type === 'singleton'">
                    <q-btn
                      dense
                      outline
                      no-caps
                      size="sm"
                      color="grey-8"
                      icon="mdi-merge"
                      :label="t('diachronicViews.synchronicOrganizer.mergeIntoAction')"
                      @click="onPromptMergeInto"
                    >
                      <q-tooltip>{{ t('diachronicViews.synchronicOrganizer.tooltipFixMergeIntoHierarchy') }}</q-tooltip>
                    </q-btn>
                  </template>

                  <template v-else-if="issue.type === 'no_parent'">
                    <q-btn
                      dense
                      unelevated
                      no-caps
                      size="sm"
                      color="primary"
                      icon="mdi-folder-move-outline"
                      :label="t('diachronicViews.synchronicOrganizer.groupUnderParentAction')"
                      @click="onPromptGroupUnderParent"
                    >
                      <q-tooltip>{{ t('diachronicViews.synchronicOrganizer.tooltipFixGroupUnderParent') }}</q-tooltip>
                    </q-btn>
                  </template>

                  <template v-else-if="issue.type === 'default_name'">
                    <q-btn
                      dense
                      unelevated
                      no-caps
                      size="sm"
                      color="negative"
                      icon="mdi-delete-outline"
                      :label="t('diachronicViews.synchronicOrganizer.deleteCategoryAction')"
                      @click="onConfirmDeleteCategory"
                    >
                      <q-tooltip>{{ t('diachronicViews.synchronicOrganizer.tooltipFixDeleteCategory') }}</q-tooltip>
                    </q-btn>
                  </template>
                </div>
              </div>
            </div>
          </div>

          <!-- Affected instances for THIS specific issue only -->
          <div
            v-if="instancesForIssue(issue).length"
            class="q-mt-md"
          >
            <div class="section-title q-mb-xs">
              {{ t('diachronicViews.synchronicOrganizer.affectedInstancesTitle', { count: instancesForIssue(issue).length }) }}
            </div>

            <div
              v-for="inst in instancesForIssue(issue)"
              :key="inst.id"
              class="instance-card q-pa-sm q-mb-sm"
            >
              <div class="row items-center justify-between q-gutter-xs q-mb-xs">
                <div class="row items-center q-gutter-xs col min-w-0">
                  <q-icon name="mdi-comment-text-outline" size="14px" color="primary" />
                  <span class="text-weight-bold text-caption">{{ inst.interviewLabel }}</span>
                  <span class="text-grey-5">›</span>
                  <q-icon name="mdi-alpha-d-box-outline" size="14px" color="grey-8" />
                  <span class="text-caption text-weight-medium ellipsis moment-name-trigger">
                    {{ inst.momentName }}
                    <q-tooltip
                      anchor="bottom left"
                      self="top left"
                      class="bg-white text-grey-9 shadow-3 moment-desc-tooltip"
                    >
                      <div class="text-weight-bold text-caption q-mb-xs">
                        {{ t('diachronicViews.synchronicOrganizer.momentDescriptemsTooltipTitle', { count: inst.momentDescriptems.length }) }}
                      </div>
                      <div v-if="inst.momentDescriptems.length" class="column q-gutter-xs">
                        <div
                          v-for="md in inst.momentDescriptems"
                          :key="md.id"
                          class="moment-tooltip-quote"
                        >
                          “{{ md.text }}”
                        </div>
                      </div>
                      <div v-else class="text-caption text-grey-6 text-italic">
                        {{ t('diachronicViews.synchronicOrganizer.noMomentDescriptems') }}
                      </div>
                    </q-tooltip>
                  </span>
                </div>

                <div class="row items-center q-gutter-xs">
                  <q-badge
                    v-for="badge in instanceProblemBadges(inst, issue.type)"
                    :key="badge.key"
                    dense
                    :color="badge.color"
                    :text-color="badge.textColor"
                    class="cursor-help"
                  >
                    {{ badge.label }}
                    <q-tooltip>{{ badge.tooltip }}</q-tooltip>
                  </q-badge>
                  <q-btn
                    flat
                    dense
                    size="xs"
                    color="primary"
                    icon="mdi-open-in-new"
                    :title="t('diachronicViews.synchronicOrganizer.openMomentTooltip')"
                    @click="emit('openMoment', { interviewId: inst.interviewId, momentId: inst.momentId, modelId: inst.specificSynchronicModelId })"
                  />
                </div>
              </div>

              <SynchronicMomentModelGraph
                :model-id="inst.specificSynchronicModelId"
                :highlighted-ssc-id="inst.id"
                :interview-id="inst.interviewId"
                :model-records="recordsByModelId?.get(inst.specificSynchronicModelId)"
                :notation="notation ?? 'uml'"
                @select-category="emit('selectCategory', $event)"
              />
            </div>
          </div>
        </q-tab-panel>

        <!-- Instances Tab Panel: Full Moment Graph + Highlighted Category + Descriptems -->
        <q-tab-panel name="instances" class="q-pa-md">
          <div
            v-for="inst in node.instances"
            :key="inst.id"
            class="instance-card q-pa-sm q-mb-md"
          >
            <div class="row items-center justify-between q-gutter-xs q-mb-xs">
              <div class="row items-center q-gutter-xs col min-w-0">
                <q-icon name="mdi-comment-text-outline" size="14px" color="primary" />
                <span class="text-weight-bold text-caption">{{ inst.interviewLabel }}</span>
                <span class="text-grey-5">›</span>
                <q-icon name="mdi-alpha-d-box-outline" size="14px" color="grey-8" />
                <span class="text-caption text-weight-medium ellipsis moment-name-trigger">
                  {{ inst.momentName }}
                  <q-tooltip
                    anchor="bottom left"
                    self="top left"
                    class="bg-white text-grey-9 shadow-3 moment-desc-tooltip"
                  >
                    <div class="text-weight-bold text-caption q-mb-xs">
                      {{ t('diachronicViews.synchronicOrganizer.momentDescriptemsTooltipTitle', { count: inst.momentDescriptems.length }) }}
                    </div>
                    <div v-if="inst.momentDescriptems.length" class="column q-gutter-xs">
                      <div
                        v-for="md in inst.momentDescriptems"
                        :key="md.id"
                        class="moment-tooltip-quote"
                      >
                        “{{ md.text }}”
                      </div>
                    </div>
                    <div v-else class="text-caption text-grey-6 text-italic">
                      {{ t('diachronicViews.synchronicOrganizer.noMomentDescriptems') }}
                    </div>
                  </q-tooltip>
                </span>
              </div>

              <div class="row items-center q-gutter-xs">
                <q-badge
                  v-for="badge in instanceProblemBadges(inst)"
                  :key="badge.key"
                  dense
                  :color="badge.color"
                  :text-color="badge.textColor"
                  class="cursor-help"
                >
                  {{ badge.label }}
                  <q-tooltip>{{ badge.tooltip }}</q-tooltip>
                </q-badge>
                <q-btn
                  flat
                  dense
                  size="xs"
                  color="primary"
                  icon="mdi-open-in-new"
                  :title="t('diachronicViews.synchronicOrganizer.openMomentTooltip')"
                  @click="emit('openMoment', { interviewId: inst.interviewId, momentId: inst.momentId, modelId: inst.specificSynchronicModelId })"
                />
              </div>
            </div>

            <!-- Complete Moment Specific Synchronic Graph (Leaf -> Root) with highlighted category -->
            <SynchronicMomentModelGraph
              :model-id="inst.specificSynchronicModelId"
              :highlighted-ssc-id="inst.id"
              :interview-id="inst.interviewId"
              :model-records="recordsByModelId?.get(inst.specificSynchronicModelId)"
              :notation="notation ?? 'uml'"
              @select-category="emit('selectCategory', $event)"
            />
          </div>
        </q-tab-panel>

        <!-- Hierarchy Tab Panel: Always accessible objective view of the category's neighborhood -->
        <q-tab-panel name="hierarchy" class="q-pa-md">
          <SynchronicContextMiniGraph
            :node="node"
            :notation="notation ?? 'uml'"
            @select-category="emit('selectCategory', $event)"
          />

          <div class="row q-col-gutter-sm q-mb-md">
            <div class="col-12 col-md-6">
              <div class="inspector-card q-pa-sm full-height">
                <div class="text-caption text-weight-bold text-grey-8 q-mb-xs">
                  {{ t('diachronicViews.synchronicOrganizer.parentsLabel') }}
                </div>
                <div v-if="node.parents.length" class="row q-gutter-xs">
                  <q-chip
                    v-for="p in node.parents"
                    :key="p.name"
                    clickable
                    dense
                    square
                    size="sm"
                    color="grey-2"
                    text-color="grey-9"
                    icon="mdi-arrow-up-left"
                    @click="emit('selectCategory', p.name)"
                  >
                    {{ p.name }} ({{ p.count }})
                  </q-chip>
                </div>
                <div v-else class="text-caption text-grey-6 text-italic">
                  {{ t('diachronicViews.synchronicOrganizer.rootInAllInstances') }}
                </div>
              </div>
            </div>

            <div class="col-12 col-md-6">
              <div class="inspector-card q-pa-sm full-height">
                <div class="text-caption text-weight-bold text-grey-8 q-mb-xs">
                  {{ t('diachronicViews.synchronicOrganizer.childrenLabel') }}
                </div>
                <div v-if="node.childrenNames.length" class="row q-gutter-xs">
                  <q-chip
                    v-for="ch in node.childrenNames"
                    :key="ch"
                    clickable
                    dense
                    square
                    size="sm"
                    color="blue-1"
                    text-color="primary"
                    icon="mdi-subdirectory-arrow-right"
                    @click="emit('selectCategory', ch)"
                  >
                    {{ ch }}
                  </q-chip>
                </div>
                <div v-else class="text-caption text-grey-6 text-italic">
                  {{ t('diachronicViews.synchronicOrganizer.noChildren') }}
                </div>
              </div>
            </div>
          </div>
        </q-tab-panel>
      </q-tab-panels>

      <SynchronicCategoryPickerDialog
        v-model="mergePickerOpen"
        :report="report"
        :exclude-key="node.key"
        :source-display-name="node.displayName"
        @confirm="onConfirmMergeTarget"
      />
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useQuasar } from 'quasar'
import { useDiachronicI18n } from 'src/composables/useDiachronicI18n'
import type {
  GenericSynchronicAuditNode,
  RawSscRecord,
  SynchronicAuditFilter,
  SynchronicAuditReport,
  SynchronicIssue,
  SynchronicIssueSeverity,
  SynchronicIssueType
} from 'src/utils/diachronic/synchronicAudit'
import type { SynchronicNotation } from 'src/utils/synchronicGraph/types'
import SynchronicCategoryPickerDialog from './SynchronicCategoryPickerDialog.vue'
import SynchronicContextMiniGraph from './SynchronicContextMiniGraph.vue'
import SynchronicIssueDiagram from './SynchronicIssueDiagram.vue'
import SynchronicMomentModelGraph from './SynchronicMomentModelGraph.vue'

defineOptions({
  name: 'SynchronicCategoryInspector'
})

const props = withDefaults(defineProps<{
  /** Currently selected generic synchronic category node, or null. */
  node: GenericSynchronicAuditNode | null
  /** Complete live synchronic audit report (used by the hierarchical Merge picker). */
  report: SynchronicAuditReport
  /** Pre-indexed SSC records grouped by modelId for zero-ORM moment graph rendering. */
  recordsByModelId?: Map<string, RawSscRecord[]> | undefined
  /** All existing generic category keys in the project (for merge hints). */
  allCategoryKeys: string[]
  /** Active top-bar diagnostic filter so the matching issue tab opens first. */
  preferredIssueFilter?: SynchronicAuditFilter
  /** Active SVG relation notation (UML vs Historic). */
  notation?: SynchronicNotation
}>(), {
  recordsByModelId: undefined,
  preferredIssueFilter: 'all',
  notation: 'uml'
})

const emit = defineEmits<{
  (e: 'selectCategory', key: string): void
  (e: 'renameOrMerge', payload: { sourceKey: string; targetName: string }): void
  (e: 'mergeInto', payload: { sourceKey: string; targetName: string }): void
  (e: 'unifyAbstraction', payload: { categoryKey: string; targetType: '' | 'aggregation' | 'specialization' }): void
  (e: 'toggleSlash', payload: { categoryKey: string; enable: boolean }): void
  (e: 'harmonizeColor', payload: { categoryKey: string; color: string }): void
  (e: 'groupUnderParent', payload: { categoryKey: string; parentName: string }): void
  (e: 'groupRootsUnderParent', payload: { categoryKey: string; parentName: string }): void
  (e: 'deleteCategory', categoryKey: string): void
  (e: 'openMoment', payload: { interviewId: string; momentId: string; modelId: string }): void
}>()

const $q = useQuasar()
const { t } = useDiachronicI18n()

const draftName = ref('')
const activeTab = ref('instances')
const mergePickerOpen = ref(false)

function issueSeverityRank (sev: SynchronicIssueSeverity): number {
  if (sev === 'error') return 3
  if (sev === 'warning') return 2
  return 1
}

const sortedIssues = computed<SynchronicIssue[]>(() => {
  if (!props.node) return []
  return [...props.node.issues].sort(
    (a, b) => issueSeverityRank(b.severity) - issueSeverityRank(a.severity)
  )
})

function pickDefaultTab (node: GenericSynchronicAuditNode | null): string {
  if (!node) return 'instances'
  const pref = props.preferredIssueFilter
  if (pref && pref !== 'all') {
    const exactMatch = node.issues.find((i) => i.type === pref)
    if (exactMatch) return `issue:${exactMatch.type}`
    if (pref === 'error' || pref === 'warning' || pref === 'info') {
      const sevMatch = [...node.issues]
        .sort((a, b) => issueSeverityRank(b.severity) - issueSeverityRank(a.severity))
        .find((i) => i.severity === pref)
      if (sevMatch) return `issue:${sevMatch.type}`
    }
  }
  return 'instances'
}

watch(
  [() => props.node?.key, () => props.preferredIssueFilter],
  () => {
    draftName.value = props.node?.displayName ?? ''
    activeTab.value = pickDefaultTab(props.node)
  },
  { immediate: true }
)

// If the active issue tab was resolved by a quick fix, fall back cleanly
watch(
  () => props.node?.issues.map((i) => i.type).join(','),
  () => {
    if (!props.node) return
    if (activeTab.value.startsWith('issue:')) {
      const targetType = activeTab.value.slice('issue:'.length)
      const stillExists = props.node.issues.some((i) => i.type === targetType)
      if (!stillExists) {
        activeTab.value = pickDefaultTab(props.node)
      }
    }
  }
)

const trimmedDraft = computed(() => draftName.value.trim())

const allCategoryDescriptems = computed(() => {
  if (!props.node) return []
  const items: Array<{ id: string; text: string; interviewLabel: string; momentName: string }> = []
  for (const inst of props.node.instances) {
    for (const d of inst.descriptems) {
      items.push({
        id: `${inst.id}:${d.id}`,
        text: d.text,
        interviewLabel: inst.interviewLabel,
        momentName: inst.momentName
      })
    }
  }
  return items
})

interface InstanceProblemBadge {
  key: string
  label: string
  color: string
  textColor: string
  tooltip: string
}

/**
 * Return ONLY the identified diagnostic problem badges that apply to this
 * specific moment instance, covering all 11 issue types systematically
 * (ordered Error -> Warning -> Info), each with an explanatory tooltip.
 *
 * - When `scopeIssueType` is omitted (`All instances` tab), returns every
 *   problem affecting `inst`.
 * - When `scopeIssueType` is provided (an issue tab), returns the badge for
 *   that specific issue on the filtered instance.
 */
function instanceProblemBadges (
  inst: RawSscRecord,
  scopeIssueType?: SynchronicIssueType
): InstanceProblemBadge[] {
  const node = props.node
  if (!node) return []

  const issueByType = new Map<SynchronicIssueType, SynchronicIssue>(
    node.issues.map((i) => [i.type, i])
  )
  const badges: InstanceProblemBadge[] = []
  const getIssue = (type: SynchronicIssueType): SynchronicIssue | undefined => {
    if (scopeIssueType && scopeIssueType !== type) return undefined
    return issueByType.get(type)
  }

  // 1. ERRORS (red)
  const cycleIssue = getIssue('cycle')
  if (cycleIssue) {
    badges.push({
      key: 'cycle',
      label: t('diachronicViews.synchronicOrganizer.tabIssueCycle'),
      color: 'red-1',
      textColor: 'negative',
      tooltip: t('diachronicViews.synchronicOrganizer.issueCycleDesc', {
        path: (cycleIssue.details.cyclePath ?? []).join(' → ')
      })
    })
  }

  if (getIssue('abstraction_conflict') && inst.childrenGenericNames.length > 0) {
    const absLabel =
      inst.abstractionType === 'aggregation'
        ? t('diachronicViews.synchronicOrganizer.legendAggregation')
        : inst.abstractionType === 'specialization'
          ? t('diachronicViews.synchronicOrganizer.legendSpecialization')
          : t('diachronicViews.synchronicOrganizer.abstractionGenericLabel')
    badges.push({
      key: 'abstraction_conflict',
      label: `${t('diachronicViews.synchronicOrganizer.tabIssueAbstraction')}: ${absLabel}`,
      color: 'red-1',
      textColor: 'negative',
      tooltip: t('diachronicViews.synchronicOrganizer.instanceProblemAbstractionTooltip', {
        type: absLabel,
        category: node.displayName
      })
    })
  }

  // 2. WARNINGS (amber)
  if (getIssue('multi_parent') && inst.parentGenericName) {
    badges.push({
      key: 'multi_parent',
      label: `${t('diachronicViews.synchronicOrganizer.tabIssueMultiParent')}: → ${inst.parentGenericName}`,
      color: 'amber-2',
      textColor: 'amber-10',
      tooltip: t('diachronicViews.synchronicOrganizer.instanceProblemMultiParentTooltip', {
        parent: inst.parentGenericName,
        category: node.displayName
      })
    })
  }

  if (getIssue('partial_root')) {
    if (!inst.isRootInstance && inst.parentGenericName) {
      badges.push({
        key: 'partial_root_child',
        label: `${t('diachronicViews.synchronicOrganizer.tabIssuePartialRoot')}: → ${inst.parentGenericName}`,
        color: 'amber-2',
        textColor: 'amber-10',
        tooltip: t('diachronicViews.synchronicOrganizer.instanceProblemPartialRootChildTooltip', {
          parent: inst.parentGenericName,
          category: node.displayName
        })
      })
    } else if (inst.isRootInstance) {
      badges.push({
        key: 'partial_root_root',
        label: `${t('diachronicViews.synchronicOrganizer.tabIssuePartialRoot')}: ${t('diachronicViews.synchronicOrganizer.rootBadge')}`,
        color: 'amber-2',
        textColor: 'amber-10',
        tooltip: t('diachronicViews.synchronicOrganizer.instanceProblemPartialRootRootTooltip', {
          category: node.displayName
        })
      })
    }
  }

  if (
    getIssue('missing_descriptem') &&
    inst.childrenGenericNames.length === 0 &&
    inst.descriptems.length === 0
  ) {
    badges.push({
      key: 'missing_descriptem',
      label: t('diachronicViews.synchronicOrganizer.tabIssueMissingDescriptem'),
      color: 'amber-2',
      textColor: 'amber-10',
      tooltip: t('diachronicViews.synchronicOrganizer.noDescriptemsOnInstance')
    })
  }

  if (getIssue('dual_role')) {
    const isInternal = inst.childrenGenericNames.length > 0
    const roleLabel = isInternal
      ? t('diachronicViews.synchronicOrganizer.instanceRoleInternalBadge')
      : t('diachronicViews.synchronicOrganizer.instanceRoleLeafBadge')
    badges.push({
      key: 'dual_role',
      label: `${t('diachronicViews.synchronicOrganizer.tabIssueDualRole')}: ${roleLabel}`,
      color: 'amber-2',
      textColor: 'amber-10',
      tooltip: isInternal
        ? t('diachronicViews.synchronicOrganizer.instanceProblemDualRoleInternalTooltip', {
          category: node.displayName
        })
        : t('diachronicViews.synchronicOrganizer.instanceProblemDualRoleLeafTooltip', {
          category: node.displayName
        })
    })
  }

  if (getIssue('color_conflict')) {
    badges.push({
      key: 'color_conflict',
      label: t('diachronicViews.synchronicOrganizer.tabIssueColor'),
      color: 'amber-2',
      textColor: 'amber-10',
      tooltip: t('diachronicViews.synchronicOrganizer.instanceProblemColorTooltip', {
        category: node.displayName
      })
    })
  }

  // 3. INFO / CONVERGENCE (light-blue)
  const nearDupIssue = getIssue('near_duplicate')
  if (nearDupIssue) {
    badges.push({
      key: 'near_duplicate',
      label: t('diachronicViews.synchronicOrganizer.tabIssueNearDuplicate'),
      color: 'light-blue-1',
      textColor: 'light-blue-10',
      tooltip: t('diachronicViews.synchronicOrganizer.issueNearDuplicateDesc', {
        peers: (nearDupIssue.details.nearDuplicatePeers ?? []).join(', ')
      })
    })
  }

  if (getIssue('default_name')) {
    badges.push({
      key: 'default_name',
      label: t('diachronicViews.synchronicOrganizer.tabIssueDefaultName'),
      color: 'light-blue-1',
      textColor: 'light-blue-10',
      tooltip: t('diachronicViews.synchronicOrganizer.issueDefaultNameDesc')
    })
  }

  if (getIssue('no_parent')) {
    badges.push({
      key: 'no_parent',
      label: t('diachronicViews.synchronicOrganizer.tabIssueNoParent'),
      color: 'light-blue-1',
      textColor: 'light-blue-10',
      tooltip: t('diachronicViews.synchronicOrganizer.issueNoParentDesc')
    })
  }

  if (getIssue('singleton')) {
    badges.push({
      key: 'singleton',
      label: t('diachronicViews.synchronicOrganizer.tabIssueSingleton'),
      color: 'light-blue-1',
      textColor: 'light-blue-10',
      tooltip: t('diachronicViews.synchronicOrganizer.issueSingletonDesc')
    })
  }

  return badges
}

/**
 * Return ONLY the specific instances relevant to the given issue tab.
 */
function instancesForIssue (issue: SynchronicIssue): RawSscRecord[] {
  const all = props.node?.instances ?? []
  switch (issue.type) {
    case 'missing_descriptem':
      return all.filter((i) => i.childrenGenericNames.length === 0 && i.descriptems.length === 0)
    case 'partial_root':
      return [...all].sort((a, b) => Number(b.isRootInstance) - Number(a.isRootInstance))
    case 'abstraction_conflict':
      return all.filter((i) => i.childrenGenericNames.length > 0)
    case 'multi_parent':
      return all.filter((i) => !i.isRootInstance && Boolean(i.parentGenericName))
    default:
      return all
  }
}

const canApplyRename = computed(() =>
  Boolean(props.node && trimmedDraft.value && trimmedDraft.value !== props.node.displayName)
)

const isMergeTarget = computed(() =>
  Boolean(
    props.node &&
    trimmedDraft.value &&
    trimmedDraft.value !== props.node.displayName &&
    props.allCategoryKeys.includes(trimmedDraft.value)
  )
)

function onApplyRename (): void {
  if (!props.node || !canApplyRename.value) return
  emit('renameOrMerge', {
    sourceKey: props.node.key,
    targetName: trimmedDraft.value
  })
}

function onPromptMergeInto (): void {
  if (!props.node) return
  mergePickerOpen.value = true
}

function onConfirmMergeTarget (targetName: string): void {
  if (!props.node) return
  const trimmed = (targetName || '').trim()
  if (trimmed && trimmed !== props.node.key) {
    emit('mergeInto', { sourceKey: props.node.key, targetName: trimmed })
  }
}

function onPromptGroupUnderParent (): void {
  if (!props.node) return
  const currentKey = props.node.key
  $q.dialog({
    title: t('diachronicViews.synchronicOrganizer.groupUnderDialogTitle'),
    message: t('diachronicViews.synchronicOrganizer.groupUnderDialogMessage', {
      category: props.node.displayName
    }),
    prompt: {
      model: '',
      type: 'text'
    },
    cancel: true,
    persistent: true
  }).onOk((parentName: string) => {
    const trimmed = (parentName || '').trim()
    if (trimmed && trimmed !== props.node?.displayName) {
      emit('groupUnderParent', { categoryKey: currentKey, parentName: trimmed })
    }
  })
}

function onPromptGroupRootsUnderParent (): void {
  if (!props.node) return
  const currentKey = props.node.key
  $q.dialog({
    title: t('diachronicViews.synchronicOrganizer.groupRootsDialogTitle'),
    message: t('diachronicViews.synchronicOrganizer.groupRootsDialogMessage', {
      count: props.node.rootCount,
      category: props.node.displayName
    }),
    prompt: {
      model: '',
      type: 'text'
    },
    cancel: true,
    persistent: true
  }).onOk((parentName: string) => {
    const trimmed = (parentName || '').trim()
    if (trimmed && trimmed !== props.node?.displayName) {
      emit('groupRootsUnderParent', { categoryKey: currentKey, parentName: trimmed })
    }
  })
}

function onConfirmDeleteCategory (): void {
  if (!props.node) return
  const currentKey = props.node.key
  $q.dialog({
    title: t('diachronicViews.synchronicOrganizer.deleteDialogTitle'),
    message: t('diachronicViews.synchronicOrganizer.deleteDialogMessage', {
      category: props.node.displayName || currentKey,
      count: props.node.instanceCount
    }),
    cancel: true,
    persistent: true,
    ok: {
      color: 'negative',
      unelevated: true,
      noCaps: true,
      label: t('diachronicViews.synchronicOrganizer.deleteCategoryAction')
    }
  }).onOk(() => {
    emit('deleteCategory', currentKey)
  })
}

function issueHasActions (issue: SynchronicIssue): boolean {
  switch (issue.type) {
    case 'abstraction_conflict':
    case 'partial_root':
    case 'color_conflict':
    case 'singleton':
    case 'no_parent':
    case 'default_name':
      return true
    case 'multi_parent':
      return Boolean(props.node && !props.node.isContextualized)
    case 'near_duplicate':
      return Boolean(issue.details.nearDuplicatePeers?.length)
    default:
      return false
  }
}

function issueIcon (sev: SynchronicIssueSeverity): string {
  if (sev === 'error') return 'mdi-alert-circle'
  if (sev === 'warning') return 'mdi-alert'
  return 'mdi-information-outline'
}

function formatIssueTabLabel (issue: SynchronicIssue): string {
  switch (issue.type) {
    case 'cycle':
      return t('diachronicViews.synchronicOrganizer.tabIssueCycle')
    case 'abstraction_conflict':
      return t('diachronicViews.synchronicOrganizer.tabIssueAbstraction')
    case 'multi_parent':
      return t('diachronicViews.synchronicOrganizer.tabIssueMultiParent')
    case 'partial_root':
      return t('diachronicViews.synchronicOrganizer.tabIssuePartialRoot')
    case 'missing_descriptem':
      return t('diachronicViews.synchronicOrganizer.tabIssueMissingDescriptem')
    case 'dual_role':
      return t('diachronicViews.synchronicOrganizer.tabIssueDualRole')
    case 'color_conflict':
      return t('diachronicViews.synchronicOrganizer.tabIssueColor')
    case 'near_duplicate':
      return t('diachronicViews.synchronicOrganizer.tabIssueNearDuplicate')
    case 'default_name':
      return t('diachronicViews.synchronicOrganizer.tabIssueDefaultName')
    case 'singleton':
      return t('diachronicViews.synchronicOrganizer.tabIssueSingleton')
    case 'no_parent':
      return t('diachronicViews.synchronicOrganizer.tabIssueNoParent')
  }
}

function formatIssueTitle (issue: SynchronicIssue): string {
  switch (issue.type) {
    case 'cycle':
      return t('diachronicViews.synchronicOrganizer.issueCycleTitle')
    case 'abstraction_conflict':
      return issue.details.isOnlyEmptyMix
        ? t('diachronicViews.synchronicOrganizer.issueAbstractionMissingTitle')
        : t('diachronicViews.synchronicOrganizer.issueAbstractionConflictTitle')
    case 'multi_parent':
      return t('diachronicViews.synchronicOrganizer.issueMultiParentTitle')
    case 'partial_root':
      return t('diachronicViews.synchronicOrganizer.issuePartialRootTitle')
    case 'missing_descriptem':
      return t('diachronicViews.synchronicOrganizer.issueMissingDescriptemTitle')
    case 'dual_role':
      return t('diachronicViews.synchronicOrganizer.issueDualRoleTitle')
    case 'color_conflict':
      return t('diachronicViews.synchronicOrganizer.issueColorConflictTitle')
    case 'near_duplicate':
      return t('diachronicViews.synchronicOrganizer.issueNearDuplicateTitle')
    case 'default_name':
      return t('diachronicViews.synchronicOrganizer.issueDefaultNameTitle')
    case 'singleton':
      return t('diachronicViews.synchronicOrganizer.issueSingletonTitle')
    case 'no_parent':
      return t('diachronicViews.synchronicOrganizer.issueNoParentTitle')
  }
}

function formatIssueDescription (issue: SynchronicIssue): string {
  switch (issue.type) {
    case 'cycle':
      return t('diachronicViews.synchronicOrganizer.issueCycleDesc', {
        path: (issue.details.cyclePath ?? []).join(' → ')
      })
    case 'abstraction_conflict':
      return t('diachronicViews.synchronicOrganizer.issueAbstractionConflictDesc', {
        types: (issue.details.abstractionTypes ?? []).join(', ')
      })
    case 'multi_parent':
      return t('diachronicViews.synchronicOrganizer.issueMultiParentDesc', {
        count: issue.details.parents?.length ?? 0,
        parents: (issue.details.parents ?? []).join(', ')
      })
    case 'partial_root':
      return t('diachronicViews.synchronicOrganizer.issuePartialRootDesc', {
        roots: issue.details.rootCount ?? 0,
        total: issue.details.totalCount ?? 0,
        parents: (issue.details.parents ?? []).join(', ')
      })
    case 'missing_descriptem': {
      const leafTotal = issue.details.totalCount ?? 0
      const allTotal = issue.details.totalCategoryInstances ?? leafTotal
      return allTotal > leafTotal
        ? t('diachronicViews.synchronicOrganizer.issueMissingDescriptemDescWithTotal', {
          missing: issue.details.missingDescriptemCount ?? 0,
          total: leafTotal,
          allTotal
        })
        : t('diachronicViews.synchronicOrganizer.issueMissingDescriptemDesc', {
          missing: issue.details.missingDescriptemCount ?? 0,
          total: leafTotal
        })
    }
    case 'dual_role':
      return t('diachronicViews.synchronicOrganizer.issueDualRoleDesc', {
        internal: issue.details.internalCount ?? 0,
        leaf: issue.details.leafCount ?? 0
      })
    case 'color_conflict':
      return t('diachronicViews.synchronicOrganizer.issueColorConflictDesc')
    case 'near_duplicate':
      return t('diachronicViews.synchronicOrganizer.issueNearDuplicateDesc', {
        peers: (issue.details.nearDuplicatePeers ?? []).join(', ')
      })
    case 'default_name':
      return t('diachronicViews.synchronicOrganizer.issueDefaultNameDesc')
    case 'singleton':
      return t('diachronicViews.synchronicOrganizer.issueSingletonDesc')
    case 'no_parent':
      return t('diachronicViews.synchronicOrganizer.issueNoParentDesc')
  }
}
</script>

<style scoped>
.synchronic-category-inspector {
  background: #fafafa;
}

.inspector-header {
  border-bottom: 1px solid #e2e8f0;
}

.rename-input :deep(.q-field__native) {
  font-size: 18px;
  font-weight: 700;
  color: #0f172a;
}

.inspector-tabs {
  border-bottom: 1px solid #e2e8f0;
  min-height: 36px;
}

.inspector-tabs :deep(.tab-sev-error) {
  color: #dc2626;
}

.inspector-tabs :deep(.tab-sev-warning) {
  color: #b45309;
}

.inspector-tabs :deep(.tab-sev-info) {
  color: #0369a1;
}

.inspector-panels {
  background: #fafafa;
  overflow-y: auto;
  min-height: 0;
}

.inspector-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
}

.section-title {
  font-size: 11.5px;
  font-weight: 700;
  color: #334155;
  text-transform: uppercase;
  letter-spacing: 0.03em;
}

.issue-banner {
  border-radius: 6px;
  border-left: 4px solid transparent;
}

.issue-error {
  background: #fef2f2;
  border-color: #dc2626;
  color: #7f1d1d;
}

.issue-warning {
  background: #fffbeb;
  border-color: #d97706;
  color: #78350f;
}

.issue-info {
  background: #f0f9ff;
  border-color: #0284c7;
  color: #0c4a6e;
}

.issue-title {
  font-size: 13.5px;
}

.issue-desc {
  line-height: 1.4;
}

.issue-actions-col {
  border-left: 1px solid rgba(15, 23, 42, 0.1);
}

@media (max-width: 1023px) {
  .issue-actions-col {
    border-left: none;
    border-top: 1px solid rgba(15, 23, 42, 0.1);
    padding-top: 8px;
  }
}

.instance-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
}

.moment-name-trigger {
  cursor: help;
  text-decoration: underline dotted #94a3b8;
  text-underline-offset: 2px;
}

.moment-desc-tooltip {
  max-width: 340px;
  border: 1px solid #cbd5e1;
}

.moment-tooltip-quote {
  font-style: italic;
  font-size: 11.5px;
  line-height: 1.35;
  background: #f8fafc;
  border-left: 3px solid #94a3b8;
  padding: 3px 6px;
  border-radius: 0 3px 3px 0;
}

.min-w-0 {
  min-width: 0;
}
</style>
