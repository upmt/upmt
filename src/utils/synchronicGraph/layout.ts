/**
 * Pure TypeScript layout engine for synchronic graphs (forests & DAGs).
 *
 * Key visual guarantees:
 * 1. Uniform node sizing: every category node in the graph shares the exact same
 *    width and height (`uniformW × uniformH`) for clean architectural rhythm.
 * 2. Left / Bottom leaf alignment:
 *    - Horizontal: descriptems aligned on the far left, leaves aligned on column 0,
 *      abstracting left-to-right toward roots.
 *    - Vertical: descriptems aligned on the far bottom, leaves aligned on row 0,
 *      abstracting bottom-to-top toward roots.
 * 3. Unbroken odd-branch rakes: when a parent has an odd number of children, it is
 *    aligned directly with its middle child so the central tine and parent stem form
 *    a single continuous straight line with zero kink.
 */

import type {
  LayoutCategoryNode,
  LayoutCrossEdge,
  LayoutDescriptemBox,
  LayoutRelationGroup,
  SynchronicGraphData,
  SynchronicGraphEdge,
  SynchronicGraphNode,
  SynchronicLayoutOptions,
  SynchronicLayoutResult
} from './types'

interface Metrics {
  padding: number
  nodeMinWidth: number
  nodeMaxWidth: number
  nodeMinHeight: number
  nodePadX: number
  nodePadY: number
  lineHeight: number
  charWidth: number
  maxNodeLines: number
  descWidth: number
  descPadX: number
  descPadY: number
  descLineHeight: number
  descCharWidth: number
  maxDescLines: number
  siblingGap: number
  rootGap: number
  levelGapH: number
  levelGapV: number
  descGapH: number
  descGapV: number
}

function getMetrics(compact: boolean, mini: boolean): Metrics {
  if (mini) {
    return {
      padding: 3,
      nodeMinWidth: 52,
      nodeMaxWidth: 52,
      nodeMinHeight: 13,
      nodePadX: 3,
      nodePadY: 1,
      lineHeight: 8.5,
      charWidth: 4.1,
      maxNodeLines: 1,
      descWidth: 96,
      descPadX: 4,
      descPadY: 2,
      descLineHeight: 9,
      descCharWidth: 4.4,
      maxDescLines: 2,
      siblingGap: 2,
      rootGap: 5,
      levelGapH: 15,
      levelGapV: 13,
      descGapH: 14,
      descGapV: 12
    }
  }
  if (compact) {
    return {
      padding: 24,
      nodeMinWidth: 138,
      nodeMaxWidth: 178,
      nodeMinHeight: 36,
      nodePadX: 10,
      nodePadY: 6,
      lineHeight: 15,
      charWidth: 6.8,
      maxNodeLines: 2,
      descWidth: 185,
      descPadX: 8,
      descPadY: 5,
      descLineHeight: 13.5,
      descCharWidth: 5.9,
      maxDescLines: 3,
      siblingGap: 10,
      rootGap: 26,
      levelGapH: 64,
      levelGapV: 54,
      descGapH: 42,
      descGapV: 34
    }
  }
  return {
    padding: 32,
    nodeMinWidth: 158,
    nodeMaxWidth: 208,
    nodeMinHeight: 42,
    nodePadX: 12,
    nodePadY: 8,
    lineHeight: 17,
    charWidth: 7.4,
    maxNodeLines: 3,
    descWidth: 228,
    descPadX: 10,
    descPadY: 7,
    descLineHeight: 15,
    descCharWidth: 6.4,
    maxDescLines: 4,
    siblingGap: 14,
    rootGap: 36,
    levelGapH: 82,
    levelGapV: 66,
    descGapH: 52,
    descGapV: 42
  }
}

/**
 * Word-wrap a label into at most `maxLines` lines, adding an ellipsis only
 * when the text exceeds the line budget.
 */
export function wrapText(text: string, maxChars: number, maxLines: number): string[] {
  const clean = (text || '').replace(/\s+/g, ' ').trim()
  if (!clean) return ['']

  const words = clean.split(' ')
  const lines: string[] = []
  let current = ''

  for (const word of words) {
    if (!current) {
      if (word.length <= maxChars) {
        current = word
      } else {
        let rest = word
        while (rest.length > maxChars && lines.length < maxLines - 1) {
          lines.push(rest.slice(0, maxChars - 1) + '–')
          rest = rest.slice(maxChars - 1)
        }
        current = rest
      }
    } else if (current.length + 1 + word.length <= maxChars) {
      current = `${current} ${word}`
    } else {
      lines.push(current)
      current = word
      if (lines.length === maxLines) {
        break
      }
    }
  }

  if (current && lines.length < maxLines) {
    lines.push(current)
  }

  if (lines.length >= maxLines) {
    const joinedWords = words.join(' ')
    const rendered = lines.slice(0, maxLines).join(' ')
    if (rendered.length < joinedWords.length || lines[maxLines - 1]!.length > maxChars) {
      const last = lines[maxLines - 1]!
      lines[maxLines - 1] =
        last.length >= maxChars ? `${last.slice(0, Math.max(1, maxChars - 1))}…` : `${last}…`
    }
    return lines.slice(0, maxLines)
  }

  return lines
}

interface TreeBuildNode {
  id: string
  node: SynchronicGraphNode
  depth: number
  /** 0 for leaf/collapsed nodes, 1 + max(child.levelFromLeaf) for parents. */
  levelFromLeaf: number
  children: TreeBuildNode[]
  isLeaf: boolean
  isCollapsed: boolean
  hiddenDescendantCount: number
  width: number
  height: number
  lines: string[]
  descBoxes: Array<{
    id: string
    descriptemId: string
    width: number
    height: number
    lines: string[]
    fullText: string
    interviewLabel?: string | undefined
    rotated: boolean
  }>
  /** Subtree bounding span along the transverse axis (height in H, width in V). */
  span: number
  x: number
  y: number
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val))
}

function measureCategoryText(
  node: SynchronicGraphNode,
  metrics: Metrics
): { desiredWidth: number; desiredHeight: number; lines: string[] } {
  // Reserve room for left S-in-square icon + right brush, comment, and 3-dots icons
  const chromeWidth = metrics.nodeMinWidth < 100 ? 6 : 64
  const usableMaxWidth = Math.max(54, metrics.nodeMaxWidth - metrics.nodePadX * 2 - chromeWidth)
  const maxChars = Math.max(9, Math.floor(usableMaxWidth / metrics.charWidth))
  const lines = wrapText(node.name, maxChars, metrics.maxNodeLines)

  const longestLine = Math.max(...lines.map((l) => l.length), 4)
  const textWidth = longestLine * metrics.charWidth
  const desiredWidth = Math.min(
    metrics.nodeMaxWidth,
    Math.max(metrics.nodeMinWidth, Math.ceil(textWidth + metrics.nodePadX * 2 + chromeWidth))
  )
  const desiredHeight = Math.max(
    metrics.nodeMinHeight,
    lines.length * metrics.lineHeight + metrics.nodePadY * 2
  )

  return { desiredWidth, desiredHeight, lines }
}

function measureDescriptemBox(
  text: string,
  metrics: Metrics,
  rotated: boolean
): { width: number; height: number; lines: string[]; rotated: boolean } {
  const quoteIconReserve = 18
  if (rotated) {
    const tallSpan = Math.min(200, Math.max(136, Math.round(metrics.descWidth * 0.8)))
    const usableSpan = tallSpan - metrics.descPadX * 2 - quoteIconReserve
    const maxChars = Math.max(12, Math.floor(usableSpan / metrics.descCharWidth))
    const lines = wrapText(text, maxChars, 3)
    const width = Math.max(
      24,
      Math.ceil(lines.length * metrics.descLineHeight + metrics.descPadY * 2)
    )
    const longest = Math.max(...lines.map((l) => l.length), 8)
    const height = Math.min(
      tallSpan,
      Math.max(88, Math.ceil(longest * metrics.descCharWidth + metrics.descPadX * 2 + quoteIconReserve))
    )
    return { width, height, lines, rotated: true }
  }

  const usableWidth = metrics.descWidth - metrics.descPadX * 2 - quoteIconReserve
  const maxChars = Math.max(12, Math.floor(usableWidth / metrics.descCharWidth))
  const lines = wrapText(text, maxChars, metrics.maxDescLines)
  const width = metrics.descWidth
  const height = Math.max(
    metrics.descLineHeight + metrics.descPadY * 2,
    lines.length * metrics.descLineHeight + metrics.descPadY * 2
  )
  return { width, height, lines, rotated: false }
}

/**
 * Compute the complete 2D pixel layout for a `SynchronicGraphData`.
 */
export function computeSynchronicLayout(
  data: SynchronicGraphData,
  options: SynchronicLayoutOptions
): SynchronicLayoutResult {
  const isMini = Boolean(options.mini)
  const metrics = getMetrics(options.compact, isMini)
  const nodeMap = new Map<string, SynchronicGraphNode>()
  for (const n of data.nodes) {
    nodeMap.set(n.id, n)
  }

  const edgesByParent = new Map<string, SynchronicGraphEdge[]>()
  for (const e of data.edges) {
    if (!nodeMap.has(e.parentId) || !nodeMap.has(e.childId)) continue
    const list = edgesByParent.get(e.parentId) ?? []
    list.push(e)
    edgesByParent.set(e.parentId, list)
  }

  const claimed = new Set<string>()
  const hiddenByCollapse = new Set<string>()
  const crossEdges: LayoutCrossEdge[] = []
  const relationGroups: LayoutRelationGroup[] = []

  // Precompute full-graph structural levelFromLeaf (independent of collapsedNodeIds)
  // so collapsing a parent keeps it firmly in its original column/row instead of jumping.
  const fullLevelFromLeaf = new Map<string, number>()
  function computeFullLevel(nodeId: string, visiting: Set<string>): number {
    const cached = fullLevelFromLeaf.get(nodeId)
    if (cached !== undefined) return cached
    if (visiting.has(nodeId)) return 0
    visiting.add(nodeId)
    const out = edgesByParent.get(nodeId) ?? []
    let lvl = 0
    for (const e of out) {
      if (!visiting.has(e.childId)) {
        lvl = Math.max(lvl, 1 + computeFullLevel(e.childId, visiting))
      }
    }
    visiting.delete(nodeId)
    fullLevelFromLeaf.set(nodeId, lvl)
    return lvl
  }
  for (const n of data.nodes) {
    computeFullLevel(n.id, new Set())
  }

  function markCollapsedDescendants(nodeId: string): number {
    let count = 0
    for (const e of edgesByParent.get(nodeId) ?? []) {
      if (hiddenByCollapse.has(e.childId) || claimed.has(e.childId)) continue
      hiddenByCollapse.add(e.childId)
      count += 1 + markCollapsedDescendants(e.childId)
    }
    return count
  }

  const allBuiltNodes: TreeBuildNode[] = []

  function buildTree(
    nodeId: string,
    depth: number,
    ancestors: Set<string>
  ): TreeBuildNode | null {
    const node = nodeMap.get(nodeId)
    if (!node) return null

    claimed.add(nodeId)
    const nextAncestors = new Set(ancestors)
    nextAncestors.add(nodeId)

    const outEdges = edgesByParent.get(nodeId) ?? []
    const isCollapsed = !isMini && options.collapsedNodeIds.has(nodeId) && outEdges.length > 0
    const children: TreeBuildNode[] = []
    const groupChildIds: string[] = []
    const groupEdgeCounts: Record<string, number> = {}
    let groupHasConflict = Boolean(
      node.errors?.some((err) => err.toLowerCase().includes('abstraction'))
    )

    if (!isCollapsed) {
      for (const e of outEdges) {
        if (nextAncestors.has(e.childId)) {
          crossEdges.push({
            id: e.id,
            parentId: e.parentId,
            childId: e.childId,
            abstractionType: e.abstractionType,
            count: e.count,
            isCycle: true,
            hasConflict: Boolean(e.hasConflict)
          })
          continue
        }
        if (claimed.has(e.childId)) {
          crossEdges.push({
            id: e.id,
            parentId: e.parentId,
            childId: e.childId,
            abstractionType: e.abstractionType,
            count: e.count,
            isCycle: false,
            hasConflict: Boolean(e.hasConflict)
          })
          continue
        }

        const childTree = buildTree(e.childId, depth + 1, nextAncestors)
        if (childTree) {
          children.push(childTree)
          groupChildIds.push(childTree.id)
          if (e.count !== undefined) {
            groupEdgeCounts[childTree.id] = e.count
          }
          if (e.hasConflict) {
            groupHasConflict = true
          }
        }
      }
    }

    if (groupChildIds.length > 0) {
      relationGroups.push({
        id: `rel-${nodeId}`,
        parentId: nodeId,
        childIds: groupChildIds,
        abstractionType: node.abstractionType,
        criterion: node.criterion,
        hasConflict: groupHasConflict,
        edgeCounts: groupEdgeCounts
      })
    }

    const isLeaf = outEdges.length === 0
    const showDescriptems =
      !isMini &&
      !isCollapsed &&
      node.descriptems.length > 0 &&
      (options.descriptemsMode === 'all' || (options.descriptemsMode === 'leaves' && isLeaf))

    const useRotatedDesc =
      options.orientation === 'vertical' && Boolean(options.verticalDescriptems)

    const descBoxes = showDescriptems
      ? node.descriptems.map((d, idx) => {
          const display = options.shortenDescriptems ? d.shortText || d.text : d.text
          const measured = measureDescriptemBox(display, metrics, useRotatedDesc)
          return {
            id: `${nodeId}__desc__${d.id || idx}`,
            descriptemId: d.id,
            width: measured.width,
            height: measured.height,
            lines: measured.lines,
            fullText: d.text,
            interviewLabel: d.interviewLabel,
            rotated: measured.rotated
          }
        })
      : []

    const measured = measureCategoryText(node, metrics)
    const hiddenDescendantCount = isCollapsed ? markCollapsedDescendants(nodeId) : 0
    const levelFromLeaf = fullLevelFromLeaf.get(nodeId) ?? 0

    const built: TreeBuildNode = {
      id: nodeId,
      node,
      depth,
      levelFromLeaf,
      children,
      isLeaf,
      isCollapsed,
      hiddenDescendantCount,
      width: measured.desiredWidth,
      height: measured.desiredHeight,
      lines: measured.lines,
      descBoxes,
      span: 0,
      x: 0,
      y: 0
    }
    allBuiltNodes.push(built)
    return built
  }

  const roots: TreeBuildNode[] = []
  for (const rid of data.rootIds) {
    if (!claimed.has(rid)) {
      const t = buildTree(rid, 0, new Set())
      if (t) roots.push(t)
    }
  }
  for (const n of data.nodes) {
    if (!claimed.has(n.id) && !hiddenByCollapse.has(n.id)) {
      const t = buildTree(n.id, 0, new Set())
      if (t) roots.push(t)
    }
  }

  if (roots.length === 0) {
    return {
      width: 240,
      height: 120,
      nodes: [],
      nodeById: {},
      descriptems: [],
      relationGroups: [],
      crossEdges: []
    }
  }

  // Enforce strict uniform width & height across all category nodes in the full graph.
  // In `mini` mode, lock every miniature graph to the exact same minimal box size so all
  // moment previews across the interview share identical, ultra-compact category boxes.
  let uniformW = metrics.nodeMinWidth
  let uniformH = metrics.nodeMinHeight
  if (!isMini) {
    for (const n of data.nodes) {
      const m = measureCategoryText(n, metrics)
      uniformW = Math.max(uniformW, m.desiredWidth)
      uniformH = Math.max(uniformH, m.desiredHeight)
    }
  }
  for (const n of allBuiltNodes) {
    n.width = uniformW
    n.height = uniformH
  }

  const hasAnyCriteria = data.nodes.some((n) => Boolean(n.criterion?.trim()))
  const hasLeafDescriptems =
    !isMini &&
    options.descriptemsMode !== 'none' &&
    data.nodes.some((n) => (fullLevelFromLeaf.get(n.id) ?? 0) === 0 && n.descriptems.length > 0)
  const maxLevelFromLeaf = Math.max(...Array.from(fullLevelFromLeaf.values()), 0)

  const layoutNodes: LayoutCategoryNode[] = []
  const nodeById: Record<string, LayoutCategoryNode> = {}
  const layoutDescriptems: LayoutDescriptemBox[] = []

  if (options.orientation === 'horizontal') {
    // --- HORIZONTAL: Descriptems aligned far-left -> Leaves aligned on col 0 -> Roots right ---
    const colGap = metrics.levelGapH + (hasAnyCriteria ? 24 : 0)
    const descColLeft = metrics.padding
    const baseCatLeft = hasLeafDescriptems
      ? metrics.padding + metrics.descWidth + metrics.descGapH
      : metrics.padding
    const descGap = Math.max(6, metrics.siblingGap - 4)

    const computeSpanH = (t: TreeBuildNode): number => {
      const childSpans = t.children.map((c) => computeSpanH(c))
      const childrenTotalH =
        childSpans.length > 0
          ? childSpans.reduce((a, b) => a + b, 0) + (childSpans.length - 1) * metrics.siblingGap
          : 0
      const descTotalH =
        t.descBoxes.length > 0
          ? t.descBoxes.reduce((a, d) => a + d.height, 0) + (t.descBoxes.length - 1) * descGap
          : 0

      let combinedSubH = childrenTotalH
      if (descTotalH > 0) {
        combinedSubH = childrenTotalH > 0 ? childrenTotalH + metrics.siblingGap + descTotalH : descTotalH
      }

      t.span = Math.max(t.height, combinedSubH)
      return t.span
    }

    roots.forEach((r) => computeSpanH(r))

    const placeH = (t: TreeBuildNode, topY: number): void => {
      // Align all leaves to the left (levelFromLeaf = 0 at baseCatLeft)
      t.x = baseCatLeft + t.levelFromLeaf * (uniformW + colGap)

      const childSpansTotal =
        t.children.length > 0
          ? t.children.reduce((a, c) => a + c.span, 0) + (t.children.length - 1) * metrics.siblingGap
          : 0
      const descTotalH =
        t.descBoxes.length > 0
          ? t.descBoxes.reduce((a, d) => a + d.height, 0) + (t.descBoxes.length - 1) * descGap
          : 0
      const combinedSubH =
        childSpansTotal > 0 && descTotalH > 0
          ? childSpansTotal + metrics.siblingGap + descTotalH
          : Math.max(childSpansTotal, descTotalH)

      let cursorY = topY + Math.max(0, (t.span - combinedSubH) / 2)

      for (const child of t.children) {
        placeH(child, cursorY)
        cursorY += child.span + metrics.siblingGap
      }

      // Place descriptems: leaf descriptems align at far-left; non-leaf descriptems sit immediately left of their owner
      const descX =
        t.levelFromLeaf === 0
          ? descColLeft
          : Math.max(metrics.padding, t.x - metrics.descGapH - metrics.descWidth)
      const descStartIndex = layoutDescriptems.length
      for (const db of t.descBoxes) {
        layoutDescriptems.push({
          id: db.id,
          descriptemId: db.descriptemId,
          ownerNodeId: t.id,
          x: descX,
          y: cursorY,
          width: db.width,
          height: db.height,
          lines: db.lines,
          fullText: db.fullText,
          interviewLabel: db.interviewLabel,
          rotated: db.rotated
        })
        cursorY += db.height + descGap
      }

      // Align parent vertically:
      // Odd number of children -> align directly on middle child so rake has zero kink!
      // Even number of children -> center between first and last child.
      if (t.children.length > 0) {
        let targetCy: number
        if (t.children.length % 2 === 1) {
          const mid = t.children[Math.floor(t.children.length / 2)]!
          targetCy = mid.y + mid.height / 2
        } else {
          const firstCy = t.children[0]!.y + t.children[0]!.height / 2
          const lastCy = t.children[t.children.length - 1]!.y + t.children[t.children.length - 1]!.height / 2
          targetCy = (firstCy + lastCy) / 2
        }
        t.y = clamp(targetCy - t.height / 2, topY, topY + t.span - t.height)
      } else if (t.descBoxes.length > 0) {
        const owned = layoutDescriptems.slice(descStartIndex)
        let targetCy: number
        if (owned.length % 2 === 1) {
          const mid = owned[Math.floor(owned.length / 2)]!
          targetCy = mid.y + mid.height / 2
        } else {
          const firstCy = owned[0]!.y + owned[0]!.height / 2
          const lastCy = owned[owned.length - 1]!.y + owned[owned.length - 1]!.height / 2
          targetCy = (firstCy + lastCy) / 2
        }
        t.y = clamp(targetCy - t.height / 2, topY, topY + t.span - t.height)
      } else {
        t.y = topY + (t.span - t.height) / 2
      }

      const ln: LayoutCategoryNode = {
        id: t.id,
        node: t.node,
        x: t.x,
        y: t.y,
        width: t.width,
        height: t.height,
        lines: t.lines,
        depth: t.depth,
        isLeaf: t.isLeaf,
        isCollapsed: t.isCollapsed,
        hiddenDescendantCount: t.hiddenDescendantCount
      }
      layoutNodes.push(ln)
      nodeById[t.id] = ln
    }

    let rootCursorY = metrics.padding
    for (const root of roots) {
      placeH(root, rootCursorY)
      rootCursorY += root.span + metrics.rootGap
    }
  } else {
    // --- VERTICAL: Descriptems aligned far-bottom -> Leaves aligned on row 0 -> Roots top ---
    const rowGap = metrics.levelGapV + (hasAnyCriteria ? 20 : 0)
    const descGap = Math.max(8, metrics.siblingGap - 2)
    const leafRowY = metrics.padding + maxLevelFromLeaf * (uniformH + rowGap)
    const leafDescTopY = leafRowY + uniformH + metrics.descGapV

    const computeSpanV = (t: TreeBuildNode): number => {
      const childSpans = t.children.map((c) => computeSpanV(c))
      const childrenTotalW =
        childSpans.length > 0
          ? childSpans.reduce((a, b) => a + b, 0) + (childSpans.length - 1) * metrics.siblingGap
          : 0
      const descTotalW =
        t.descBoxes.length > 0
          ? t.descBoxes.reduce((a, d) => a + d.width, 0) + (t.descBoxes.length - 1) * descGap
          : 0

      let combinedSubW = childrenTotalW
      if (descTotalW > 0) {
        combinedSubW = childrenTotalW > 0 ? childrenTotalW + metrics.siblingGap + descTotalW : descTotalW
      }

      t.span = Math.max(t.width, combinedSubW)
      return t.span
    }

    roots.forEach((r) => computeSpanV(r))

    const placeV = (t: TreeBuildNode, leftX: number): void => {
      // Align all leaves to the bottom (levelFromLeaf = 0 at leafRowY)
      t.y = leafRowY - t.levelFromLeaf * (uniformH + rowGap)

      const childSpansTotal =
        t.children.length > 0
          ? t.children.reduce((a, c) => a + c.span, 0) + (t.children.length - 1) * metrics.siblingGap
          : 0
      const descTotalW =
        t.descBoxes.length > 0
          ? t.descBoxes.reduce((a, d) => a + d.width, 0) + (t.descBoxes.length - 1) * descGap
          : 0
      const combinedSubW =
        childSpansTotal > 0 && descTotalW > 0
          ? childSpansTotal + metrics.siblingGap + descTotalW
          : Math.max(childSpansTotal, descTotalW)

      let cursorX = leftX + Math.max(0, (t.span - combinedSubW) / 2)

      for (const child of t.children) {
        placeV(child, cursorX)
        cursorX += child.span + metrics.siblingGap
      }

      const descY = t.levelFromLeaf === 0 ? leafDescTopY : t.y + uniformH + metrics.descGapV
      const descStartIndex = layoutDescriptems.length
      for (const db of t.descBoxes) {
        layoutDescriptems.push({
          id: db.id,
          descriptemId: db.descriptemId,
          ownerNodeId: t.id,
          x: cursorX,
          y: descY,
          width: db.width,
          height: db.height,
          lines: db.lines,
          fullText: db.fullText,
          interviewLabel: db.interviewLabel,
          rotated: db.rotated
        })
        cursorX += db.width + descGap
      }

      // Align parent horizontally:
      // Odd number of children -> align directly above middle child (zero kink in rake!)
      // Even number of children -> center between first and last child.
      if (t.children.length > 0) {
        let targetCx: number
        if (t.children.length % 2 === 1) {
          const mid = t.children[Math.floor(t.children.length / 2)]!
          targetCx = mid.x + mid.width / 2
        } else {
          const firstCx = t.children[0]!.x + t.children[0]!.width / 2
          const lastCx = t.children[t.children.length - 1]!.x + t.children[t.children.length - 1]!.width / 2
          targetCx = (firstCx + lastCx) / 2
        }
        t.x = clamp(targetCx - t.width / 2, leftX, leftX + t.span - t.width)
      } else if (t.descBoxes.length > 0) {
        const owned = layoutDescriptems.slice(descStartIndex)
        let targetCx: number
        if (owned.length % 2 === 1) {
          const mid = owned[Math.floor(owned.length / 2)]!
          targetCx = mid.x + mid.width / 2
        } else {
          const firstCx = owned[0]!.x + owned[0]!.width / 2
          const lastCx = owned[owned.length - 1]!.x + owned[owned.length - 1]!.width / 2
          targetCx = (firstCx + lastCx) / 2
        }
        t.x = clamp(targetCx - t.width / 2, leftX, leftX + t.span - t.width)
      } else {
        t.x = leftX + (t.span - t.width) / 2
      }

      const ln: LayoutCategoryNode = {
        id: t.id,
        node: t.node,
        x: t.x,
        y: t.y,
        width: t.width,
        height: t.height,
        lines: t.lines,
        depth: t.depth,
        isLeaf: t.isLeaf,
        isCollapsed: t.isCollapsed,
        hiddenDescendantCount: t.hiddenDescendantCount
      }
      layoutNodes.push(ln)
      nodeById[t.id] = ln
    }

    let rootCursorX = metrics.padding
    for (const root of roots) {
      placeV(root, rootCursorX)
      rootCursorX += root.span + metrics.rootGap
    }
  }

  // Normalize bounding box so minimum x/y starts cleanly at `metrics.padding`
  let minX = Infinity
  let minY = Infinity
  let maxX = -Infinity
  let maxY = -Infinity

  for (const n of layoutNodes) {
    minX = Math.min(minX, n.x)
    minY = Math.min(minY, n.y)
    maxX = Math.max(maxX, n.x + n.width)
    maxY = Math.max(maxY, n.y + n.height)
  }
  for (const d of layoutDescriptems) {
    minX = Math.min(minX, d.x)
    minY = Math.min(minY, d.y)
    maxX = Math.max(maxX, d.x + d.width)
    maxY = Math.max(maxY, d.y + d.height)
  }

  const shiftX = Number.isFinite(minX) ? metrics.padding - minX : 0
  const shiftY = Number.isFinite(minY) ? metrics.padding - minY : 0

  if (shiftX !== 0 || shiftY !== 0) {
    for (const n of layoutNodes) {
      n.x += shiftX
      n.y += shiftY
    }
    for (const d of layoutDescriptems) {
      d.x += shiftX
      d.y += shiftY
    }
    maxX += shiftX
    maxY += shiftY
  }

  return {
    width: Math.max(isMini ? 40 : 120, Math.ceil(maxX + metrics.padding)),
    height: Math.max(isMini ? 20 : 60, Math.ceil(maxY + metrics.padding)),
    nodes: layoutNodes,
    nodeById,
    descriptems: layoutDescriptems,
    relationGroups,
    crossEdges
  }
}
