/**
 * Pure computation engine for View 2: Transition Graph.
 *
 * Extracts directed transition patterns between instances of Generic
 * Diachronic Categories (GDCs) observed chronologically inside interviews,
 * computes conditional outgoing probabilities P(target | source) and skipped
 * unassigned intermediate moments, and lays out a free left-to-right
 * topological DAG (handling true cycles as return arches and self-loops).
 */

import { getGdcAncestorChain, getGdcVisualMeta } from './gdcTree'
import type {
  GdcNode,
  ParsedInterview,
  ParsedMoment,
  TransitionGraphEdge,
  TransitionGraphNode,
  TransitionGraphResult
} from './types'

/** Internal mutable node accumulator during graph aggregation. */
interface MutableGraphNode extends Omit<TransitionGraphNode, 'interviewIds' | 'shortInterviews'> {
  interviewIdsSet: Set<string>
  shortInterviewsSet: Set<string>
}

/** Internal mutable edge accumulator during graph aggregation. */
interface MutableGraphEdge {
  id: string
  sourceId: string
  targetId: string
  sourceGdcId: string
  targetGdcId: string
  count: number
  interviewIdsSet: Set<string>
  uncategorizedMoments: ParsedMoment[]
  isSelfLoop: boolean
  isBackEdge: boolean
}

/**
 * Resolve which GDC ID is currently visible in the graph for a raw moment GDC,
 * walking from root down to the deepest expanded ancestor.
 */
export function resolveVisibleGraphGdcId (
  rawGdcId: string,
  expandedIds: string[],
  gdcMap: Record<string, GdcNode>
): string {
  const chain = getGdcAncestorChain(rawGdcId, gdcMap)
  if (!chain.length) return rawGdcId
  let visible = chain[0]!
  for (let i = 0; i < chain.length - 1; i++) {
    const current = chain[i]!
    if (expandedIds.includes(current.id)) {
      visible = chain[i + 1]!
    } else {
      break
    }
  }
  return visible.id
}

/**
 * Return the list of parent GDC IDs to expand for a target hierarchy depth
 * (level 1 = no parents expanded, level 2 = depth 1 parents expanded, etc.).
 */
export function computeExpandedIdsForLevel (
  level: number,
  gdcMap: Record<string, GdcNode>
): string[] {
  if (level <= 1) return []
  return Object.values(gdcMap)
    .filter((g) => g.depth < level && g.children.length > 0)
    .map((g) => g.id)
}

/**
 * Infer the current effective hierarchy depth indicator (1..maxDepth) from
 * the set of expanded parent GDC IDs.
 */
export function inferGraphDepthLevel (
  expandedIds: string[],
  gdcMap: Record<string, GdcNode>,
  maxDepth: number
): number {
  if (expandedIds.length === 0 || maxDepth <= 1) return 1
  let deepestExpanded = 0
  for (const id of expandedIds) {
    const node = gdcMap[id]
    if (node && node.children.length > 0 && node.depth > deepestExpanded) {
      deepestExpanded = node.depth
    }
  }
  return Math.min(maxDepth, deepestExpanded + 1)
}

/**
 * Compute the complete free topological transition graph (nodes, directed
 * edges, probabilities, Bézier paths, and non-overlapping label positions).
 */
export function computeTransitionGraph (
  activeInterviews: ParsedInterview[],
  expandedIds: string[],
  gdcMap: Record<string, GdcNode>,
  preOrderIndex: Record<string, number>,
  labels: { directSuffix: string; rootFolderLabel: string }
): TransitionGraphResult {
  const nodesDict: Record<string, MutableGraphNode> = {}
  const edgesDict: Record<string, MutableGraphEdge> = {}
  let stepSeqCounter = 0

  for (const pi of activeInterviews) {
    let lastCat: { visId: string; moment: ParsedMoment } | null = null
    let pendingUncat: ParsedMoment[] = []
    let catStepIndexInInt = 0

    for (const m of pi.sequenceMoments) {
      if (m.gdc) {
        const visId = resolveVisibleGraphGdcId(m.gdc.id, expandedIds, gdcMap)
        const gObj = gdcMap[visId]

        if (!nodesDict[visId]) {
          const meta = getGdcVisualMeta(visId, gdcMap)
          const isSelfExpanded = expandedIds.includes(visId)
          const hasChildren = (gObj?.children.length || 0) > 0
          const canCollapseToId = isSelfExpanded ? visId : (gObj?.parentId || null)
          const collapseTargetName = canCollapseToId ? (gdcMap[canCollapseToId]?.name || '') : ''

          nodesDict[visId] = {
            id: visId,
            gdcId: visId,
            name: gObj ? gObj.name : m.gdc.name,
            parentLabel:
              isSelfExpanded && hasChildren && gObj
                ? `${gObj.name} ${labels.directSuffix}`
                : gObj?.parentName || labels.rootFolderLabel,
            depth: gObj?.depth || 1,
            canExpand: hasChildren && !isSelfExpanded,
            childCategoriesCount: gObj?.children.length || 0,
            canCollapseToId,
            collapseTargetName,
            count: 0,
            minStepInInt: catStepIndexInInt,
            firstOrder: stepSeqCounter++,
            interviewIdsSet: new Set<string>(),
            shortInterviewsSet: new Set<string>(),
            bg: meta.bg,
            headerBg: meta.badgeBg,
            border: meta.border,
            rank: 0,
            orderY: 0,
            x: 0,
            y: 0,
            width: 148,
            height: 78
          }
        } else {
          nodesDict[visId].minStepInInt = Math.min(
            nodesDict[visId].minStepInInt,
            catStepIndexInInt
          )
        }
        catStepIndexInInt++

        const node = nodesDict[visId]
        node.count++
        node.interviewIdsSet.add(pi.interview.id)
        node.shortInterviewsSet.add(m.interviewShort)

        if (lastCat !== null) {
          const edgeId = `${lastCat.visId}__to__${visId}`
          if (!edgesDict[edgeId]) {
            edgesDict[edgeId] = {
              id: edgeId,
              sourceId: lastCat.visId,
              targetId: visId,
              sourceGdcId: lastCat.visId,
              targetGdcId: visId,
              count: 0,
              interviewIdsSet: new Set<string>(),
              uncategorizedMoments: [],
              isSelfLoop: false,
              isBackEdge: false
            }
          }
          const edge = edgesDict[edgeId]
          edge.count++
          edge.interviewIdsSet.add(pi.interview.id)
          for (const um of pendingUncat) {
            edge.uncategorizedMoments.push(um)
          }
        }

        lastCat = { visId, moment: m }
        pendingUncat = []
      } else if (lastCat !== null) {
        pendingUncat.push(m)
      }
    }
  }

  const mutableNodes = Object.values(nodesDict).sort((a, b) => {
    if (a.minStepInInt !== b.minStepInInt) return a.minStepInInt - b.minStepInInt
    return (preOrderIndex[a.id] ?? 999) - (preOrderIndex[b.id] ?? 999)
  })

  if (!mutableNodes.length) {
    return { width: 760, height: 260, nodes: [], edges: [] }
  }

  // Outgoing transition totals for conditional probabilities P(target | source)
  const outTotals: Record<string, number> = {}
  for (const e of Object.values(edgesDict)) {
    outTotals[e.sourceId] = (outTotals[e.sourceId] || 0) + e.count
  }

  const orderIdxMap: Record<string, number> = {}
  mutableNodes.forEach((n, idx) => {
    orderIdxMap[n.id] = idx
  })

  // Adjacency for cycle detection (only mark back-edges that belong to an actual cycle)
  const adj: Record<string, string[]> = {}
  for (const n of mutableNodes) adj[n.id] = []
  for (const e of Object.values(edgesDict)) {
    if (e.sourceId !== e.targetId) {
      adj[e.sourceId]?.push(e.targetId)
    }
  }

  function canReach (startId: string, goalId: string): boolean {
    const visited = new Set<string>([startId])
    const queue: string[] = [startId]
    while (queue.length > 0) {
      const cur = queue.shift()!
      if (cur === goalId) return true
      for (const nxt of adj[cur] || []) {
        if (!visited.has(nxt)) {
          visited.add(nxt)
          queue.push(nxt)
        }
      }
    }
    return false
  }

  const forwardEdges: MutableGraphEdge[] = []
  for (const e of Object.values(edgesDict)) {
    e.isSelfLoop = e.sourceId === e.targetId
    const inTrueCycle = !e.isSelfLoop && canReach(e.targetId, e.sourceId)
    e.isBackEdge = inTrueCycle && (orderIdxMap[e.sourceId] ?? 0) > (orderIdxMap[e.targetId] ?? 0)
    if (!e.isSelfLoop && !e.isBackEdge) {
      forwardEdges.push(e)
    }
  }

  // Longest-path topological rank from sources
  const ranks: Record<string, number> = {}
  for (const n of mutableNodes) ranks[n.id] = 0
  for (let iter = 0; iter < mutableNodes.length; iter++) {
    for (const e of forwardEdges) {
      const srcRank = ranks[e.sourceId] ?? 0
      const tgtRank = ranks[e.targetId] ?? 0
      if (tgtRank < srcRank + 1) {
        ranks[e.targetId] = srcRank + 1
      }
    }
  }

  const maxRank = Math.max(0, ...Object.values(ranks))
  const nodesByRank: Record<number, MutableGraphNode[]> = {}
  for (let r = 0; r <= maxRank; r++) nodesByRank[r] = []
  for (const n of mutableNodes) {
    n.rank = ranks[n.id] ?? 0
    nodesByRank[n.rank]!.push(n)
  }

  // Vertical ordering within each rank via predecessor barycenter + GDC pre-order tie-break
  for (let r = 0; r <= maxRank; r++) {
    const col = nodesByRank[r]!
    col.sort((a, b) => {
      const predsA = forwardEdges
        .filter((e) => e.targetId === a.id)
        .map((e) => nodesDict[e.sourceId]?.orderY ?? preOrderIndex[e.sourceId] ?? 0)
      const predsB = forwardEdges
        .filter((e) => e.targetId === b.id)
        .map((e) => nodesDict[e.sourceId]?.orderY ?? preOrderIndex[e.sourceId] ?? 0)
      const baryA = predsA.length
        ? predsA.reduce((s, v) => s + v, 0) / predsA.length
        : (preOrderIndex[a.id] ?? 0)
      const baryB = predsB.length
        ? predsB.reduce((s, v) => s + v, 0) / predsB.length
        : (preOrderIndex[b.id] ?? 0)
      if (Math.abs(baryA - baryB) > 0.01) return baryA - baryB
      return (preOrderIndex[a.id] ?? 0) - (preOrderIndex[b.id] ?? 0)
    })
    col.forEach((n, idx) => {
      n.orderY = idx
    })
  }

  const nodeW = 148
  const nodeH = 78
  const vGap = 54
  const maxColLen = Math.max(1, ...Object.values(nodesByRank).map((c) => c.length))
  const width = Math.max(760, Math.min(1400, 180 + (maxRank + 1) * 215))
  const hasLoopsOrBackEdges = Object.values(edgesDict).some((e) => e.isSelfLoop || e.isBackEdge)
  const contentH = maxColLen * nodeH + Math.max(0, maxColLen - 1) * vGap
  const height = Math.max(hasLoopsOrBackEdges ? 360 : 325, contentH + (hasLoopsOrBackEdges ? 160 : 90))

  const marginX = maxRank <= 1 ? 120 : 24
  const usableW = width - 2 * marginX - nodeW
  const stepX = maxRank > 0 ? usableW / maxRank : 0

  for (let r = 0; r <= maxRank; r++) {
    const colNodes = nodesByRank[r]!
    const rx = Math.round(marginX + r * stepX)

    const hasSkipOverThisRank = forwardEdges.some(
      (e) => (ranks[e.sourceId] ?? 0) < r && (ranks[e.targetId] ?? 0) > r
    )

    if (colNodes.length === 1 && hasSkipOverThisRank) {
      const single = colNodes[0]!
      single.x = rx
      single.y = Math.round(height * 0.56)
      single.width = nodeW
      single.height = nodeH
    } else {
      const totalH = colNodes.length * nodeH + Math.max(0, colNodes.length - 1) * vGap
      const startY = Math.max(hasLoopsOrBackEdges ? 72 : 36, Math.round((height - totalH) / 2))
      colNodes.forEach((n, idx) => {
        n.x = rx
        n.y = startY + idx * (nodeH + vGap)
        n.width = nodeW
        n.height = nodeH
      })
    }
  }

  const edges: TransitionGraphEdge[] = Object.values(edgesDict).map((e) => {
    const src = nodesDict[e.sourceId]!
    const tgt = nodesDict[e.targetId]!
    const srcOut = outTotals[e.sourceId] || 1
    const probabilityPct = Math.round((e.count / srcOut) * 100)
    const probLabel = `${probabilityPct}% (${e.count}/${srcOut})`
    const uncatCount = e.uncategorizedMoments.length

    let path = ''
    let labelX = 0
    let labelY = 0

    if (e.isSelfLoop) {
      const sx = src.x + src.width * 0.32
      const sy = src.y
      const ex = src.x + src.width * 0.68
      const ey = src.y
      const loopTop = src.y - 72
      path = `M ${sx} ${sy} C ${sx - 26} ${loopTop}, ${ex + 26} ${loopTop}, ${ex} ${ey}`
      labelX = Math.round(src.x + src.width * 0.5)
      labelY = Math.round(src.y - 52)
    } else if (e.isBackEdge) {
      const x1 = src.x + src.width * 0.35
      const y1 = src.y + src.height
      const x2 = tgt.x + tgt.width * 0.65
      const y2 = tgt.y + tgt.height
      const archY = Math.max(y1, y2) + 82
      path = `M ${x1} ${y1} C ${x1 - 20} ${archY}, ${x2 + 20} ${archY}, ${x2} ${y2}`
      labelX = Math.round((x1 + x2) / 2)
      labelY = Math.round(0.25 * y1 + 0.75 * archY)
    } else {
      const x1 = src.x + src.width
      const y1 = src.y + src.height / 2
      const x2 = tgt.x
      const y2 = tgt.y + tgt.height / 2
      const dx = Math.max(44, (x2 - x1) * 0.45)

      let cy1 = y1
      let cy2 = y2
      if (tgt.rank - src.rank > 1) {
        cy1 = 38
        cy2 = 38
      } else if (maxRank === 1) {
        cy1 = y1 - 26
        cy2 = y2 - 26
      }

      path = `M ${x1} ${y1} C ${x1 + dx} ${cy1}, ${x2 - dx} ${cy2}, ${x2} ${y2}`
      labelX = Math.round(0.125 * x1 + 0.375 * (x1 + dx) + 0.375 * (x2 - dx) + 0.125 * x2)
      labelY = Math.round(0.125 * y1 + 0.375 * cy1 + 0.375 * cy2 + 0.125 * y2)
    }

    return {
      id: e.id,
      sourceId: e.sourceId,
      targetId: e.targetId,
      sourceGdcId: e.sourceGdcId,
      targetGdcId: e.targetGdcId,
      sourceName: src.name,
      targetName: tgt.name,
      count: e.count,
      probabilityPct,
      probLabel,
      interviewIds: Array.from(e.interviewIdsSet),
      uncategorizedMoments: e.uncategorizedMoments,
      uncatCount,
      isSelfLoop: e.isSelfLoop,
      isBackEdge: e.isBackEdge,
      path,
      labelX,
      labelY
    }
  })

  const nodes: TransitionGraphNode[] = mutableNodes.map((n) => ({
    id: n.id,
    gdcId: n.gdcId,
    name: n.name,
    parentLabel: n.parentLabel,
    depth: n.depth,
    canExpand: n.canExpand,
    childCategoriesCount: n.childCategoriesCount,
    canCollapseToId: n.canCollapseToId,
    collapseTargetName: n.collapseTargetName,
    count: n.count,
    minStepInInt: n.minStepInInt,
    firstOrder: n.firstOrder,
    interviewIds: Array.from(n.interviewIdsSet),
    shortInterviews: Array.from(n.shortInterviewsSet).join(', '),
    bg: n.bg,
    headerBg: n.headerBg,
    border: n.border,
    rank: n.rank,
    orderY: n.orderY,
    x: n.x,
    y: n.y,
    width: n.width,
    height: n.height
  }))

  return { width, height, nodes, edges }
}
