/**
 * Core types for the generic SVG synchronic graph engine.
 *
 * The engine is intentionally decoupled from Pinia/uPMT stores so it can render
 * Specific Synchronic Models, Generic Synchronic Graphs, Detached Models, or
 * standalone previews using the exact same layout and SVG geometry pipeline.
 */

export type SynchronicAbstractionType = '' | 'generic' | 'aggregation' | 'specialization'

/** Visual notation for abstraction and descriptem relations. */
export type SynchronicNotation = 'uml' | 'historic'

/** Layout orientation (always oriented Leaves/Descriptems -> Roots). */
export type SynchronicOrientation = 'horizontal' | 'vertical'

/** Which nodes display their attached verbatim descriptems as child boxes. */
export type SynchronicDescriptemsMode = 'none' | 'leaves' | 'all'

/** Shape of direct edges (used for historic specialization and cross-edges). */
export type SynchronicDirectEdgeStyle = 'straight' | 'curved'

export interface SynchronicDescriptemItem {
  id: string
  text: string
  shortText?: string
  interviewLabel?: string | undefined
}

export interface SynchronicGraphNode {
  id: string
  name: string
  fullName?: string | undefined
  color?: string | undefined
  note?: string | undefined
  abstractionType: SynchronicAbstractionType
  criterion?: string | undefined
  descriptems: SynchronicDescriptemItem[]
  isRoot?: boolean | undefined
  isGeneric?: boolean | undefined
  instanceCount?: number | undefined
  errors?: string[] | undefined
  sourceId?: string | undefined
}

export interface SynchronicGraphEdge {
  id: string
  parentId: string
  childId: string
  abstractionType: SynchronicAbstractionType
  count?: number | undefined
  isCycle?: boolean | undefined
  hasConflict?: boolean | undefined
}

export interface SynchronicGraphData {
  title?: string
  isGeneric: boolean
  nodes: SynchronicGraphNode[]
  edges: SynchronicGraphEdge[]
  rootIds: string[]
}

export interface SynchronicLayoutOptions {
  orientation: SynchronicOrientation
  notation: SynchronicNotation
  descriptemsMode: SynchronicDescriptemsMode
  shortenDescriptems: boolean
  verticalDescriptems?: boolean | undefined
  directEdgeStyle: SynchronicDirectEdgeStyle
  compact: boolean
  mini?: boolean | undefined
  collapsedNodeIds: ReadonlySet<string>
}

export interface LayoutCategoryNode {
  id: string
  node: SynchronicGraphNode
  x: number
  y: number
  width: number
  height: number
  lines: string[]
  depth: number
  isLeaf: boolean
  isCollapsed: boolean
  hiddenDescendantCount: number
}

export interface LayoutDescriptemBox {
  id: string
  descriptemId: string
  ownerNodeId: string
  x: number
  y: number
  width: number
  height: number
  lines: string[]
  fullText: string
  interviewLabel?: string | undefined
  rotated?: boolean | undefined
}

export interface LayoutRelationGroup {
  id: string
  parentId: string
  childIds: string[]
  abstractionType: SynchronicAbstractionType
  criterion?: string | undefined
  hasConflict: boolean
  edgeCounts: Record<string, number>
}

export interface LayoutCrossEdge {
  id: string
  parentId: string
  childId: string
  abstractionType: SynchronicAbstractionType
  count?: number | undefined
  isCycle: boolean
  hasConflict: boolean
}

export interface SynchronicLayoutResult {
  width: number
  height: number
  nodes: LayoutCategoryNode[]
  nodeById: Record<string, LayoutCategoryNode>
  descriptems: LayoutDescriptemBox[]
  relationGroups: LayoutRelationGroup[]
  crossEdges: LayoutCrossEdge[]
}

export type MarkerKind = 'hollow-diamond' | 'hollow-triangle' | 'solid-triangle' | 'open-arrow'

export interface RenderedMarker {
  kind: MarkerKind
  points: string
  d?: string | undefined
  tipX: number
  tipY: number
}

export interface RenderedEdgeLabel {
  x: number
  y: number
  text: string
  width: number
  height: number
  lines: string[]
  kind: 'criterion' | 'count' | 'cycle'
}

export interface RenderedRelation {
  id: string
  parentId: string
  childId?: string
  childIds?: string[] | undefined
  pathChildIds?: Array<string | undefined> | undefined
  kind: 'rake' | 'direct' | 'descriptem' | 'cross' | 'cycle'
  abstractionType: SynchronicAbstractionType
  paths: string[]
  markers: RenderedMarker[]
  labels: RenderedEdgeLabel[]
  dashed: boolean
  isError: boolean
  isWarning: boolean
}
