<template>
  <!--
    Bespoke visual SVG mini-diagram embedded inside each diagnostic banner so
    users who conceptualize synchronic models as graphs immediately SEE the
    exact structural pattern (and proposed fix) using their real category names.
    All category boxes are normalized to 148×26 px (1:1 pixel scale) matching
    `SynchronicMomentModelGraph` and `SynchronicContextMiniGraph`.
  -->
  <div class="issue-visual-diagram">
    <!-- 1. CYCLE: A -> B -> ... -> A -->
    <svg
      v-if="issue.type === 'cycle'"
      class="diagram-svg"
      width="380"
      height="72"
      viewBox="0 0 380 72"
    >
      <rect x="12" y="28" width="148" height="26" rx="4" class="box box-error" />
      <text x="86" y="45" class="lbl lbl-bold" text-anchor="middle">{{ trunc(cycleA, 18) }}</text>
      <line x1="160" y1="41" x2="218" y2="41" class="line line-error" />
      <polygon points="220,41 213,37 213,45" class="arrow-error" />
      <rect x="220" y="28" width="148" height="26" rx="4" class="box box-error" />
      <text x="294" y="45" class="lbl" text-anchor="middle">{{ trunc(cycleB, 18) }}</text>
      <path d="M 294 28 C 294 4, 86 4, 86 28" class="line line-error line-dashed" />
      <polygon points="86,28 82,21 90,21" class="arrow-error" />
    </svg>

    <!-- 2. ABSTRACTION CONFLICT: Leaf/children (left) to Category (right) with conflicting markers -->
    <svg
      v-else-if="issue.type === 'abstraction_conflict'"
      class="diagram-svg"
      width="464"
      height="60"
      viewBox="0 0 464 60"
    >
      <rect x="10" y="20" width="24" height="20" rx="3" class="box box-muted" />
      <text x="22" y="34" class="lbl-sm" text-anchor="middle">…</text>
      <line x1="34" y1="30" x2="68" y2="30" class="line line-error" />
      <text x="51" y="24" class="sym sym-error" text-anchor="middle">{{ typeSymbol(firstAbsType) }}</text>
      <rect x="68" y="17" width="148" height="26" rx="4" class="box box-error" />
      <text x="142" y="34" class="lbl lbl-bold" text-anchor="middle">{{ trunc(displayName, 18) }}</text>

      <text x="232" y="35" class="sym sym-error" text-anchor="middle">≠</text>

      <rect x="248" y="20" width="24" height="20" rx="3" class="box box-muted" />
      <text x="260" y="34" class="lbl-sm" text-anchor="middle">…</text>
      <line x1="272" y1="30" x2="306" y2="30" class="line line-error" />
      <text x="289" y="24" class="sym sym-error" text-anchor="middle">{{ typeSymbol(secondAbsType) }}</text>
      <rect x="306" y="17" width="148" height="26" rx="4" class="box box-error" />
      <text x="380" y="34" class="lbl lbl-bold" text-anchor="middle">{{ trunc(displayName, 18) }}</text>
    </svg>

    <!-- 3. MULTI-PARENT: Category (left) to Parents (right) and contextualized split -->
    <svg
      v-else-if="issue.type === 'multi_parent'"
      class="diagram-svg"
      width="704"
      height="78"
      viewBox="0 0 704 78"
    >
      <!-- Current shared node on left feeding two parents on right -->
      <rect x="10" y="26" width="148" height="26" rx="4" class="box box-warn-fill" />
      <text x="84" y="43" class="lbl lbl-bold" text-anchor="middle">{{ trunc(displayName, 18) }}</text>
      <line x1="158" y1="36" x2="190" y2="21" class="line line-warn" />
      <line x1="158" y1="42" x2="190" y2="57" class="line line-warn" />
      <rect x="190" y="8" width="148" height="26" rx="4" class="box box-warn" />
      <text x="264" y="25" class="lbl" text-anchor="middle">{{ trunc(parentA, 18) }}</text>
      <rect x="190" y="44" width="148" height="26" rx="4" class="box box-warn" />
      <text x="264" y="61" class="lbl" text-anchor="middle">{{ trunc(parentB, 18) }}</text>

      <!-- Arrow to contextualized preview -->
      <text x="356" y="43" class="sym sym-ok" text-anchor="middle">⇒</text>

      <!-- Contextualized with / (child on left, parent on right) -->
      <rect x="374" y="8" width="148" height="26" rx="4" class="box box-ok-fill" />
      <text x="448" y="25" class="lbl lbl-bold" text-anchor="middle">{{ trunc(displayName, 17) }}/</text>
      <line x1="522" y1="21" x2="544" y2="21" class="line line-ok" />
      <rect x="544" y="8" width="148" height="26" rx="4" class="box box-ok" />
      <text x="618" y="25" class="lbl" text-anchor="middle">{{ trunc(parentA, 18) }}</text>

      <rect x="374" y="44" width="148" height="26" rx="4" class="box box-ok-fill" />
      <text x="448" y="61" class="lbl lbl-bold" text-anchor="middle">{{ trunc(displayName, 17) }}/</text>
      <line x1="522" y1="57" x2="544" y2="57" class="line line-ok" />
      <rect x="544" y="44" width="148" height="26" rx="4" class="box box-ok" />
      <text x="618" y="61" class="lbl" text-anchor="middle">{{ trunc(parentB, 18) }}</text>
    </svg>

    <!-- 4. PARTIAL ROOT: Category to [Root] vs Category to Parent -->
    <svg
      v-else-if="issue.type === 'partial_root'"
      class="diagram-svg"
      width="704"
      height="66"
      viewBox="0 0 704 66"
    >
      <rect x="10" y="14" width="148" height="26" rx="4" class="box box-warn-fill" />
      <text x="84" y="31" class="lbl lbl-bold" text-anchor="middle">{{ trunc(displayName, 18) }}</text>
      <line x1="158" y1="27" x2="184" y2="27" class="line line-warn line-dashed" />
      <rect x="184" y="14" width="148" height="26" rx="4" class="box box-warn line-dashed" />
      <text x="258" y="31" class="lbl" text-anchor="middle">[Root]</text>
      <text x="84" y="55" class="lbl-xs" text-anchor="middle">{{ issue.details.rootCount ?? 0 }}×</text>

      <text x="352" y="32" class="sym sym-warn" text-anchor="middle">/</text>

      <rect x="372" y="14" width="148" height="26" rx="4" class="box box-warn-fill" />
      <text x="446" y="31" class="lbl lbl-bold" text-anchor="middle">{{ trunc(displayName, 18) }}</text>
      <line x1="520" y1="27" x2="546" y2="27" class="line line-warn" />
      <rect x="546" y="14" width="148" height="26" rx="4" class="box box-warn" />
      <text x="620" y="31" class="lbl" text-anchor="middle">{{ trunc(parentA, 18) }}</text>
      <text x="446" y="55" class="lbl-xs" text-anchor="middle">
        {{ (issue.details.totalCount ?? 0) - (issue.details.rootCount ?? 0) }}×
      </text>
    </svg>

    <!-- 4b. MISSING DESCRIPTEM: Empty quote box (left) feeding leaf category (right) -->
    <svg
      v-else-if="issue.type === 'missing_descriptem'"
      class="diagram-svg"
      width="380"
      height="54"
      viewBox="0 0 380 54"
    >
      <rect x="12" y="14" width="148" height="26" rx="4" class="box box-warn line-dashed" />
      <text x="86" y="31" class="lbl" text-anchor="middle">“ ? ” (0)</text>
      <line x1="160" y1="27" x2="220" y2="27" class="line line-warn line-dashed" />
      <text x="190" y="21" class="lbl-xs" text-anchor="middle">
        {{ issue.details.missingDescriptemCount ?? 0 }}
      </text>
      <rect x="220" y="14" width="148" height="26" rx="4" class="box box-warn-fill" />
      <text x="294" y="31" class="lbl lbl-bold" text-anchor="middle">{{ trunc(displayName, 18) }}</text>
    </svg>

    <!-- 5. DUAL ROLE: Children (left) to Category (right) vs Category (leaf) -->
    <svg
      v-else-if="issue.type === 'dual_role'"
      class="diagram-svg"
      width="416"
      height="66"
      viewBox="0 0 416 66"
    >
      <rect x="10" y="10" width="22" height="14" rx="3" class="box box-muted" />
      <rect x="10" y="30" width="22" height="14" rx="3" class="box box-muted" />
      <line x1="32" y1="17" x2="60" y2="27" class="line line-warn" />
      <line x1="32" y1="37" x2="60" y2="27" class="line line-warn" />
      <rect x="60" y="14" width="148" height="26" rx="4" class="box box-warn-fill" />
      <text x="134" y="31" class="lbl lbl-bold" text-anchor="middle">{{ trunc(displayName, 18) }}</text>
      <text x="134" y="55" class="lbl-xs" text-anchor="middle">{{ issue.details.internalCount ?? 0 }}×</text>

      <text x="232" y="32" class="sym sym-warn" text-anchor="middle">/</text>

      <rect x="256" y="14" width="148" height="26" rx="4" class="box box-warn" />
      <text x="330" y="31" class="lbl lbl-bold" text-anchor="middle">{{ trunc(displayName, 18) }}</text>
      <text x="330" y="55" class="lbl-xs" text-anchor="middle">{{ issue.details.leafCount ?? 0 }}× (leaf)</text>
    </svg>

    <!-- 6. COLOR CONFLICT: two boxes with distinct colors -->
    <svg
      v-else-if="issue.type === 'color_conflict'"
      class="diagram-svg"
      width="364"
      height="54"
      viewBox="0 0 364 54"
    >
      <rect
        x="12"
        y="14"
        width="148"
        height="26"
        rx="4"
        class="box box-warn"
        :style="{ fill: firstColor || '#ffffff' }"
      />
      <text x="86" y="31" class="lbl lbl-bold" text-anchor="middle">{{ trunc(displayName, 18) }}</text>
      <text x="182" y="32" class="sym sym-warn" text-anchor="middle">≠</text>
      <rect
        x="204"
        y="14"
        width="148"
        height="26"
        rx="4"
        class="box box-warn"
        :style="{ fill: secondColor || '#ffffff' }"
      />
      <text x="278" y="31" class="lbl lbl-bold" text-anchor="middle">{{ trunc(displayName, 18) }}</text>
    </svg>

    <!-- 7. NEAR DUPLICATE: [A] ≈ [B] -->
    <svg
      v-else-if="issue.type === 'near_duplicate'"
      class="diagram-svg"
      width="364"
      height="54"
      viewBox="0 0 364 54"
    >
      <rect x="12" y="14" width="148" height="26" rx="4" class="box box-info-fill" />
      <text x="86" y="31" class="lbl lbl-bold" text-anchor="middle">{{ trunc(displayName, 18) }}</text>
      <text x="182" y="32" class="sym sym-info" text-anchor="middle">≈</text>
      <rect x="204" y="14" width="148" height="26" rx="4" class="box box-info line-dashed" />
      <text x="278" y="31" class="lbl" text-anchor="middle">{{ trunc(firstPeer, 18) }}</text>
    </svg>

    <!-- 8. DEFAULT NAME: [SSC57] -> [Rename] -->
    <svg
      v-else-if="issue.type === 'default_name'"
      class="diagram-svg"
      width="364"
      height="54"
      viewBox="0 0 364 54"
    >
      <rect x="12" y="14" width="148" height="26" rx="4" class="box box-info line-dashed" />
      <text x="86" y="31" class="lbl lbl-bold" text-anchor="middle">{{ trunc(displayName || '?', 18) }}</text>
      <text x="182" y="32" class="sym sym-info" text-anchor="middle">→</text>
      <rect x="204" y="14" width="148" height="26" rx="4" class="box box-ok" />
      <text x="278" y="31" class="lbl" text-anchor="middle">…</text>
    </svg>

    <!-- 9. NO PARENT: category on left with dashed arrow to missing parent on right -->
    <svg
      v-else-if="issue.type === 'no_parent'"
      class="diagram-svg"
      width="380"
      height="54"
      viewBox="0 0 380 54"
    >
      <rect x="12" y="14" width="148" height="26" rx="4" class="box box-info-fill" />
      <text x="86" y="31" class="lbl lbl-bold" text-anchor="middle">{{ trunc(displayName, 18) }}</text>
      <line x1="160" y1="27" x2="220" y2="27" class="line line-info line-dashed" />
      <rect x="220" y="14" width="148" height="26" rx="4" class="box box-info line-dashed" />
      <text x="294" y="31" class="lbl" text-anchor="middle">Parent ?</text>
    </svg>

    <!-- 10. SINGLETON: single normalized 148x26 box with 1x usage badge -->
    <svg
      v-else-if="issue.type === 'singleton'"
      class="diagram-svg"
      width="172"
      height="50"
      viewBox="0 0 172 50"
    >
      <rect x="12" y="12" width="148" height="26" rx="4" class="box box-info-fill" />
      <text x="86" y="29" class="lbl lbl-bold" text-anchor="middle">{{ trunc(displayName, 14) }} (1×)</text>
    </svg>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { SynchronicIssue } from 'src/utils/diachronic/synchronicAudit'

defineOptions({
  name: 'SynchronicIssueDiagram'
})

const props = defineProps<{
  /** Diagnostic item to visualize. */
  issue: SynchronicIssue
  /** Display label of the inspected generic category. */
  displayName: string
}>()

const cycleA = computed(() => props.issue.details.cyclePath?.[0] ?? props.displayName)
const cycleB = computed(() => props.issue.details.cyclePath?.[1] ?? '…')
const firstAbsType = computed(() => props.issue.details.abstractionTypes?.[0] ?? 'generic')
const secondAbsType = computed(() => props.issue.details.abstractionTypes?.[1] ?? 'specialization')
const parentA = computed(() => props.issue.details.parents?.[0] ?? 'Parent 1')
const parentB = computed(() => props.issue.details.parents?.[1] ?? 'Parent 2')
const firstPeer = computed(() => props.issue.details.nearDuplicatePeers?.[0] ?? '…')
const firstColor = computed(() => props.issue.details.colors?.[0] ?? '')
const secondColor = computed(() => props.issue.details.colors?.[1] ?? '')

function typeSymbol (absType: string): string {
  if (absType === 'aggregation') return '◊'
  if (absType === 'specialization') return '△'
  return '?'
}

function trunc (text: string, maxLen: number): string {
  if (!text) return ''
  return text.length > maxLen ? `${text.slice(0, maxLen - 1)}…` : text
}
</script>

<style scoped>
.issue-visual-diagram {
  background: rgba(255, 255, 255, 0.78);
  border: 1px solid rgba(15, 23, 42, 0.1);
  border-radius: 4px;
  padding: 4px 6px;
  margin-top: 6px;
  width: fit-content;
  max-width: 100%;
  overflow-x: auto;
}

.diagram-svg {
  display: block;
  flex-shrink: 0;
}

.box {
  fill: #ffffff;
  stroke-width: 1.4;
}

.box-error {
  stroke: #dc2626;
  fill: #fff5f5;
}

.box-warn {
  stroke: #d97706;
  fill: #ffffff;
}

.box-warn-fill {
  stroke: #d97706;
  fill: #fef3c7;
}

.box-info {
  stroke: #0284c7;
  fill: #ffffff;
}

.box-info-fill {
  stroke: #0284c7;
  fill: #e0f2fe;
}

.box-ok {
  stroke: #16a34a;
  fill: #ffffff;
}

.box-ok-fill {
  stroke: #16a34a;
  fill: #dcfce7;
}

.box-muted {
  stroke: #94a3b8;
  fill: #f8fafc;
}

.line {
  fill: none;
  stroke-width: 1.5;
}

.line-error {
  stroke: #dc2626;
}

.line-warn {
  stroke: #d97706;
}

.line-info {
  stroke: #0284c7;
}

.line-ok {
  stroke: #16a34a;
}

.line-dashed {
  stroke-dasharray: 4 3;
}

.arrow-error {
  fill: #dc2626;
}

.lbl {
  font-size: 11px;
  fill: #1e293b;
}

.lbl-sm {
  font-size: 10px;
  fill: #1e293b;
}

.lbl-xs {
  font-size: 9.5px;
  fill: #64748b;
  font-weight: 700;
}

.lbl-bold {
  font-weight: 700;
}

.sym {
  font-size: 13px;
  font-weight: 800;
}

.sym-error {
  fill: #dc2626;
}

.sym-warn {
  fill: #d97706;
}

.sym-info {
  fill: #0284c7;
}

.sym-ok {
  fill: #16a34a;
}
</style>
