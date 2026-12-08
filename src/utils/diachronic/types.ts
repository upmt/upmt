/**
 * Shared TypeScript types for the generic diachronic analysis views:
 * - Sequence Alignment
 * - Transition Graph
 * - Diachronic × Synchronic Matrix
 *
 * Domain invariant: a Generic Diachronic Category (GDC) is an abstract type
 * without intrinsic temporal order; chronology comes exclusively from specific
 * moments ordered within each interview.
 */

/** Visual palette derived for a Generic Diachronic Category (GDC). */
export interface GdcVisualMeta {
  bg: string
  badgeBg: string
  momentBg: string
  text: string
  border: string
}

/** Hierarchical node representing a Generic Diachronic Category (GDC) in a project. */
export interface GdcNode {
  id: string
  name: string
  color: string
  parentId: string | null
  parentName: string | null
  depth: number
  fullName: string
  rawOrder: number
  children: GdcNode[]
}

/** Option group for the sequence alignment pivot selector. */
export interface GdcPivotOptionGroup {
  depth: number
  options: Array<{
    id: string
    label: string
    fullName: string
  }>
}

/** Extracted verbatim fragment (descriptem) attached to a moment or synchronic category. */
export interface ParsedDescriptem {
  id: string
  startIndex: number
  endIndex: number
  text: string
}

/** Flattened specific synchronic category occurrence attached to a moment. */
export interface ParsedSynchronicCategory {
  id: string
  name: string
  abstractionType: string
  path: string[]
  descriptems: ParsedDescriptem[]
}

/** Compact branch representation for mini synchronic trees inside alignment cards. */
export interface MiniSyncBranch {
  root: string
  dimension: string
  leaves: string[]
}

/** Normalized specific moment extracted from an interview's analysis tree. */
export interface ParsedMoment {
  id: string
  name: string
  color: string
  isTransitional: boolean
  childIndex: number
  interviewId: string
  interviewName: string
  interviewShort: string
  participantName: string
  descriptems: ParsedDescriptem[]
  /** Direct Generic Diachronic Category assigned to this moment, if any. */
  gdc: GdcNode | null
  /** Direct GDC or nearest ancestor moment's GDC (used when inherited sub-moments are enabled). */
  inheritedGdc: GdcNode | null
  synchronicTree: MiniSyncBranch[]
  synchronicCategoriesFlat: ParsedSynchronicCategory[]
  synchronicLeaves: string[]
  children: ParsedMoment[]
}

/** Lightweight interview summary used across all three diachronic views. */
export interface ParsedInterviewSummary {
  id: string
  name: string
  label: string
  shortLabel: string
  participantName: string
  date: string
  color: string
  isActive: boolean
}

/** Macro-moment header summarizing the root episode of an interview. */
export interface ParsedMacroMoment {
  id: string
  name: string
  descriptems: ParsedDescriptem[]
}

/** Complete parsed diachronic representation of an interview. */
export interface ParsedInterview {
  interview: ParsedInterviewSummary
  macroMoment: ParsedMacroMoment
  /** Top-level chronological moments forming the sequence. */
  sequenceMoments: ParsedMoment[]
  /** Flat list of sequence moments and their nested descendants. */
  allMomentsFlat: ParsedMoment[]
}

// ---------------------------------------------------------------------------
// View 1 — Sequence Alignment types
// ---------------------------------------------------------------------------

/** Manual alignment gaps indexed by interviewId -> anchorKey (momentId or 'END') -> gapIds. */
export type ManualGapsByInterview = Record<string, Record<string, string[]>>

/** Single indented row in a Delta-t ruler column's induced GDC hierarchy. */
export interface RulerHierarchyRow {
  key: string
  gdcId: string
  name: string
  fullName: string
  depth: number
  connector: string
  directCount: number
  isExactPivot: boolean
  isPivotDescendant: boolean
}

/** Column header descriptor in the sticky Delta-t alignment ruler. */
export interface AlignedColumn {
  relIndex: number
  isPivot: boolean
  momentsCount: number
  hierarchyRows: RulerHierarchyRow[]
  uncategorizedCount: number
}

/** Single aligned slot within an interview track. */
export interface AlignedSlot {
  key: string
  relIndex: number
  slotType: 'passive-empty' | 'manual-gap' | 'moment'
  gapId?: string
  insertAnchorKey?: string
  moment: ParsedMoment | null
  isPivotMatch: boolean
  canInsertBefore: string | null
  canInsertAfter: string | null
}

/** Aligned track for one interview. */
export interface AlignedInterviewTrack extends ParsedInterview {
  originalOrder: number
  manualGapsCount: number
  hasPivot: boolean
  pivotIdx: number
  slots: AlignedSlot[]
}

/** Complete output of the sequence alignment computation. */
export interface SequenceAlignmentResult {
  columns: AlignedColumn[]
  tracks: AlignedInterviewTrack[]
}

// ---------------------------------------------------------------------------
// View 2 — Transition Graph types
// ---------------------------------------------------------------------------

/** Node in the directed transition graph (representing a visible GDC at current depth). */
export interface TransitionGraphNode {
  id: string
  gdcId: string
  name: string
  parentLabel: string
  depth: number
  canExpand: boolean
  childCategoriesCount: number
  canCollapseToId: string | null
  collapseTargetName: string
  count: number
  minStepInInt: number
  firstOrder: number
  interviewIds: string[]
  shortInterviews: string
  bg: string
  headerBg: string
  border: string
  rank: number
  orderY: number
  x: number
  y: number
  width: number
  height: number
}

/** Directed transition edge between two visible GDC nodes. */
export interface TransitionGraphEdge {
  id: string
  sourceId: string
  targetId: string
  sourceGdcId: string
  targetGdcId: string
  sourceName: string
  targetName: string
  count: number
  probabilityPct: number
  probLabel: string
  interviewIds: string[]
  uncategorizedMoments: ParsedMoment[]
  uncatCount: number
  isSelfLoop: boolean
  isBackEdge: boolean
  path: string
  labelX: number
  labelY: number
}

/** Complete output of the topological transition graph layout computation. */
export interface TransitionGraphResult {
  width: number
  height: number
  nodes: TransitionGraphNode[]
  edges: TransitionGraphEdge[]
}

// ---------------------------------------------------------------------------
// View 3 — Diachronic × Synchronic Matrix types
// ---------------------------------------------------------------------------

/** Node in the merged generic synchronic category tree. */
export interface GenericSynchronicTreeNode {
  name: string
  abstractionType: string
  color: string
  children: GenericSynchronicTreeNode[]
}

/** Single column in the Diachronic × Synchronic matrix. */
export interface MatrixColumn {
  colKey: string
  gdcId: string
  label: string
  directOnly: boolean
  groupKey: string
  groupLabel: string
  groupGdcId: string | null
}

/** Contiguous parent header group spanning one or more matrix columns. */
export interface MatrixHeaderGroup {
  key: string
  groupKey: string
  label: string
  gdcId: string | null
  meta: GdcVisualMeta
  colspan: number
  colKeys: string[]
}

/** Leaf descriptor used to compute folded-row summaries. */
export interface SyncDescendantLeaf {
  name: string
  pathLabel: string
}

/** Metadata for a row in the generic synchronic hierarchy. */
export interface MatrixSyncRowMeta {
  name: string
  abstractionType: string
  depth: number
  hasChildren: boolean
  descendantLeafNodes: SyncDescendantLeaf[]
  totalDescendantLeavesCount: number
  totalDescendantNodesCount: number
}

/** Visible row in the matrix table respecting the current expand/collapse state. */
export interface VisibleMatrixRow extends MatrixSyncRowMeta {
  isExpanded: boolean
  isFoldedParent: boolean
}

/** Matched moment/verbatim item shown in tooltips and detail popovers. */
export interface MatrixMatchedItem {
  momentName: string
  subcatName: string
  interviewId: string
  interviewLabel: string
  verbatims: string[]
}

/** Aggregated cell data for one (synchronicRow, diachronicColumn) pair. */
export interface MatrixCellData {
  count: number
  interviews: string[]
  sampleVerbatim: string
  matchedItems: MatrixMatchedItem[]
}

/** Breakdown of a single masked leaf inside a folded synchronic parent cell. */
export interface FoldedLeafBreakdown {
  name: string
  pathLabel: string
  count: number
  interviews: string[]
}

/** Summary of masked descendant occurrences inside a folded parent row cell. */
export interface FoldedCellInfo {
  hiddenLeafOccurrences: number
  activeLeavesCount: number
  summaryNames: string
  interviews: string[]
  breakdown: FoldedLeafBreakdown[]
  absentNames: string[]
  verbatimsList: MatrixMatchedItem[]
}

/** Payload describing the currently pinned matrix cell detail popover. */
export interface PinnedMatrixCellPayload {
  rowName: string
  colKey: string
  colLabel: string
  subtitle: string
  isFolded: boolean
  breakdown: FoldedLeafBreakdown[]
  absentNames: string[]
  verbatimsList: MatrixMatchedItem[]
}

/** Floating tooltip item shared across Transition Graph and Matrix views. */
export interface FloatingTooltipItem {
  momentName: string
  interviewLabel: string
  verbatims: string[]
}

/** Floating tooltip state payload. */
export interface FloatingTooltipState {
  visible: boolean
  x: number
  y: number
  title: string
  subtitle: string
  items: FloatingTooltipItem[]
}
