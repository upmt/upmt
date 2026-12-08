/**
 * Exact SVG edge & marker geometry generator for synchronic graphs.
 *
 * Design invariants:
 * 1. Every marker's tip touches the exact anchor port on the target box border.
 * 2. Every path terminates at the exact rear connection point of its marker
 *    (zero overlap inside hollow diamonds/triangles, zero gap or floating offset).
 * 3. Supports both notations cleanly in Horizontal and Vertical orientations:
 *    - `uml`:
 *        - aggregation: rake + hollow diamond at parent border
 *        - specialization: rake + hollow triangle at parent border
 *        - generic: plain rake
 *        - descriptem: dashed rake/line to category
 *    - `historic`:
 *        - aggregation: rake from parent + solid triangle at each component/child border
 *        - specialization: direct arrows (straight or curved) from each child + solid triangle at parent border
 *        - generic: plain rake
 *        - descriptem: line/rake from category + solid triangle at each descriptem border
 */

import type {
  LayoutCategoryNode,
  LayoutDescriptemBox,
  LayoutRelationGroup,
  MarkerKind,
  RenderedEdgeLabel,
  RenderedMarker,
  RenderedRelation,
  SynchronicLayoutOptions,
  SynchronicLayoutResult
} from './types'
import { wrapText } from './layout'

const DIAMOND_LEN = 14
const DIAMOND_HALF_W = 5.5
const HOLLOW_TRI_LEN = 12
const HOLLOW_TRI_HALF_W = 5.5
const SOLID_TRI_LEN = 10
const SOLID_TRI_HALF_W = 4.5
const OPEN_ARROW_LEN = 8
const OPEN_ARROW_HALF_W = 4.5

interface MarkerGeometry {
  marker: RenderedMarker
  /** Exact point where the incoming path must terminate. */
  backX: number
  backY: number
}

function fmt(n: number): string {
  return Number.isInteger(n) ? String(n) : n.toFixed(2)
}

/**
 * Build a marker polygon whose tip sits at `(tipX, tipY)` and points along `angleRad`
 * (direction from path toward target border). Returns the exact rear connection point.
 */
export function buildMarkerGeometry(
  kind: MarkerKind,
  tipX: number,
  tipY: number,
  angleRad: number,
  scale = 1
): MarkerGeometry {
  const ux = Math.cos(angleRad)
  const uy = Math.sin(angleRad)
  const nx = -uy
  const ny = ux

  if (kind === 'hollow-diamond') {
    const len = DIAMOND_LEN * scale
    const hw = DIAMOND_HALF_W * scale
    const midX = tipX - (len / 2) * ux
    const midY = tipY - (len / 2) * uy
    const backX = tipX - len * ux
    const backY = tipY - len * uy
    const p1x = midX + hw * nx
    const p1y = midY + hw * ny
    const p2x = midX - hw * nx
    const p2y = midY - hw * ny
    return {
      marker: {
        kind,
        tipX,
        tipY,
        points: `${fmt(tipX)},${fmt(tipY)} ${fmt(p1x)},${fmt(p1y)} ${fmt(backX)},${fmt(backY)} ${fmt(p2x)},${fmt(p2y)}`
      },
      backX,
      backY
    }
  }

  if (kind === 'hollow-triangle') {
    const len = HOLLOW_TRI_LEN * scale
    const hw = HOLLOW_TRI_HALF_W * scale
    const backX = tipX - len * ux
    const backY = tipY - len * uy
    const b1x = backX + hw * nx
    const b1y = backY + hw * ny
    const b2x = backX - hw * nx
    const b2y = backY - hw * ny
    return {
      marker: {
        kind,
        tipX,
        tipY,
        points: `${fmt(tipX)},${fmt(tipY)} ${fmt(b1x)},${fmt(b1y)} ${fmt(b2x)},${fmt(b2y)}`
      },
      backX,
      backY
    }
  }

  if (kind === 'open-arrow') {
    const len = OPEN_ARROW_LEN * scale
    const hw = OPEN_ARROW_HALF_W * scale
    const baseX = tipX - len * ux
    const baseY = tipY - len * uy
    const w1x = baseX + hw * nx
    const w1y = baseY + hw * ny
    const w2x = baseX - hw * nx
    const w2y = baseY - hw * ny
    return {
      marker: {
        kind,
        tipX,
        tipY,
        points: '',
        d: `M ${fmt(w1x)} ${fmt(w1y)} L ${fmt(tipX)} ${fmt(tipY)} L ${fmt(w2x)} ${fmt(w2y)}`
      },
      backX: tipX,
      backY: tipY
    }
  }

  // solid-triangle: overlap path by 0.6px into base to avoid sub-pixel antialiasing seam
  const len = SOLID_TRI_LEN * scale
  const hw = SOLID_TRI_HALF_W * scale
  const baseX = tipX - len * ux
  const baseY = tipY - len * uy
  const b1x = baseX + hw * nx
  const b1y = baseY + hw * ny
  const b2x = baseX - hw * nx
  const b2y = baseY - hw * ny
  return {
    marker: {
      kind,
      tipX,
      tipY,
      points: `${fmt(tipX)},${fmt(tipY)} ${fmt(b1x)},${fmt(b1y)} ${fmt(b2x)},${fmt(b2y)}`
    },
    backX: tipX - (len - 0.6 * scale) * ux,
    backY: tipY - (len - 0.6 * scale) * uy
  }
}

function buildCriterionLabel(text: string, cx: number, cy: number): RenderedEdgeLabel {
  const lines = wrapText(text, 18, 2)
  const longest = Math.max(...lines.map((l) => l.length), 4)
  const width = Math.min(126, Math.max(44, Math.ceil(longest * 5.8 + 12)))
  const height = lines.length * 12 + 6
  return {
    x: cx,
    y: cy,
    text,
    width,
    height,
    lines,
    kind: 'criterion'
  }
}

/**
 * Distribute N anchor positions along a box edge `[center - maxSpread, center + maxSpread]`.
 */
function distributePorts(center: number, boxSpan: number, count: number): number[] {
  if (count <= 1) return [center]
  const usable = Math.max(4, boxSpan - 12)
  const desiredStep = Math.min(7, usable / Math.max(1, count - 1))
  const totalSpread = desiredStep * (count - 1)
  const start = center - totalSpread / 2
  return Array.from({ length: count }, (_, i) => start + i * desiredStep)
}

function renderRakeGroup(
  group: LayoutRelationGroup,
  parent: LayoutCategoryNode,
  children: LayoutCategoryNode[],
  options: SynchronicLayoutOptions
): RenderedRelation {
  const paths: string[] = []
  const pathChildIds: Array<string | undefined> = []
  const markers: RenderedMarker[] = []
  const labels: RenderedEdgeLabel[] = []
  const isHorizontal = options.orientation === 'horizontal'
  const isHistoricAgg = options.notation === 'historic' && group.abstractionType === 'aggregation'
  const isUml = options.notation === 'uml'
  const mScale = options.mini ? 0.56 : 1
  const singleChildId = children.length === 1 ? children[0]?.id : undefined

  if (isHorizontal) {
    const parentPortX = parent.x
    const parentPortY = parent.y + parent.height / 2
    const maxChildRightX = Math.max(...children.map((c) => c.x + c.width))

    // Place vertical rake bar cleanly between children and parent (leaving room for parent symbol)
    const parentSymbolReserve = isUml
      ? group.abstractionType === 'aggregation'
        ? DIAMOND_LEN * mScale
        : group.abstractionType === 'specialization'
          ? HOLLOW_TRI_LEN * mScale
          : 0
      : 0
    const childSymbolReserve = isHistoricAgg ? SOLID_TRI_LEN * mScale + 6 : 6
    const availableGap = parentPortX - maxChildRightX
    const barX =
      maxChildRightX +
      Math.max(
        childSymbolReserve,
        Math.min(availableGap - parentSymbolReserve - 6, (availableGap - parentSymbolReserve + childSymbolReserve) * 0.45)
      )

    // 1. Stem from rake bar to parent border
    let stemEndX = parentPortX
    if (isUml && group.abstractionType === 'aggregation') {
      const geom = buildMarkerGeometry('hollow-diamond', parentPortX, parentPortY, 0, mScale)
      markers.push(geom.marker)
      stemEndX = geom.backX
    } else if (isUml && group.abstractionType === 'specialization') {
      const geom = buildMarkerGeometry('hollow-triangle', parentPortX, parentPortY, 0, mScale)
      markers.push(geom.marker)
      stemEndX = geom.backX
    }
    paths.push(`M ${fmt(barX)} ${fmt(parentPortY)} L ${fmt(stemEndX)} ${fmt(parentPortY)}`)
    pathChildIds.push(singleChildId)

    // 2. Vertical bar connecting all children centers (and parent center)
    const childCentersY = children.map((c) => c.y + c.height / 2)
    const minY = Math.min(...childCentersY, parentPortY)
    const maxY = Math.max(...childCentersY, parentPortY)
    if (maxY - minY > 0.5) {
      paths.push(`M ${fmt(barX)} ${fmt(minY)} L ${fmt(barX)} ${fmt(maxY)}`)
      pathChildIds.push(singleChildId)
    }

    // 3. Tines to each child
    for (const child of children) {
      const cy = child.y + child.height / 2
      const childPortX = child.x + child.width
      if (isHistoricAgg) {
        const geom = buildMarkerGeometry('solid-triangle', childPortX, cy, Math.PI, mScale)
        markers.push(geom.marker)
        paths.push(`M ${fmt(barX)} ${fmt(cy)} L ${fmt(geom.backX)} ${fmt(cy)}`)
      } else {
        paths.push(`M ${fmt(childPortX)} ${fmt(cy)} L ${fmt(barX)} ${fmt(cy)}`)
      }
      pathChildIds.push(child.id)

      const count = group.edgeCounts[child.id]
      if (count && count > 1) {
        labels.push({
          x: (childPortX + barX) / 2,
          y: cy - 8,
          text: `${count}×`,
          width: 24,
          height: 13,
          lines: [`${count}×`],
          kind: 'count'
        })
      }
    }

    if (group.criterion?.trim()) {
      labels.push(buildCriterionLabel(group.criterion.trim(), (barX + stemEndX) / 2, parentPortY - 16))
    }
  } else {
    // VERTICAL: parent on top (bottom border), children below (top border)
    const parentPortX = parent.x + parent.width / 2
    const parentPortY = parent.y + parent.height
    const minChildTopY = Math.min(...children.map((c) => c.y))

    const parentSymbolReserve = isUml
      ? group.abstractionType === 'aggregation'
        ? DIAMOND_LEN * mScale
        : group.abstractionType === 'specialization'
          ? HOLLOW_TRI_LEN * mScale
          : 0
      : 0
    const childSymbolReserve = isHistoricAgg ? SOLID_TRI_LEN * mScale + 6 : 6
    const availableGap = minChildTopY - parentPortY
    const barY =
      parentPortY +
      Math.max(
        parentSymbolReserve + 6,
        Math.min(availableGap - childSymbolReserve, (availableGap + parentSymbolReserve - childSymbolReserve) * 0.55)
      )

    // 1. Stem from rake bar up to parent bottom border
    let stemEndY = parentPortY
    if (isUml && group.abstractionType === 'aggregation') {
      const geom = buildMarkerGeometry('hollow-diamond', parentPortX, parentPortY, -Math.PI / 2, mScale)
      markers.push(geom.marker)
      stemEndY = geom.backY
    } else if (isUml && group.abstractionType === 'specialization') {
      const geom = buildMarkerGeometry('hollow-triangle', parentPortX, parentPortY, -Math.PI / 2, mScale)
      markers.push(geom.marker)
      stemEndY = geom.backY
    }
    paths.push(`M ${fmt(parentPortX)} ${fmt(barY)} L ${fmt(parentPortX)} ${fmt(stemEndY)}`)
    pathChildIds.push(singleChildId)

    // 2. Horizontal bar connecting all children centers
    const childCentersX = children.map((c) => c.x + c.width / 2)
    const minX = Math.min(...childCentersX, parentPortX)
    const maxX = Math.max(...childCentersX, parentPortX)
    if (maxX - minX > 0.5) {
      paths.push(`M ${fmt(minX)} ${fmt(barY)} L ${fmt(maxX)} ${fmt(barY)}`)
      pathChildIds.push(singleChildId)
    }

    // 3. Tines down to each child
    for (const child of children) {
      const cx = child.x + child.width / 2
      const childPortY = child.y
      if (isHistoricAgg) {
        const geom = buildMarkerGeometry('solid-triangle', cx, childPortY, Math.PI / 2, mScale)
        markers.push(geom.marker)
        paths.push(`M ${fmt(cx)} ${fmt(barY)} L ${fmt(cx)} ${fmt(geom.backY)}`)
      } else {
        paths.push(`M ${fmt(cx)} ${fmt(barY)} L ${fmt(cx)} ${fmt(childPortY)}`)
      }
      pathChildIds.push(child.id)

      const count = group.edgeCounts[child.id]
      if (count && count > 1) {
        labels.push({
          x: cx + 14,
          y: (barY + childPortY) / 2,
          text: `${count}×`,
          width: 24,
          height: 13,
          lines: [`${count}×`],
          kind: 'count'
        })
      }
    }

    if (group.criterion?.trim()) {
      labels.push(buildCriterionLabel(group.criterion.trim(), parentPortX, (barY + stemEndY) / 2))
    }
  }

  return {
    id: group.id,
    parentId: group.parentId,
    childIds: children.map((c) => c.id),
    pathChildIds,
    kind: 'rake',
    abstractionType: group.abstractionType,
    paths,
    markers,
    labels,
    dashed: false,
    isError: group.hasConflict,
    isWarning: false
  }
}

/**
 * Render Historic Specialization: direct arrows (straight or curved) from each
 * child directly to the more general parent class, with solid triangles at the parent border.
 */
function renderDirectSpecializationGroup(
  group: LayoutRelationGroup,
  parent: LayoutCategoryNode,
  children: LayoutCategoryNode[],
  options: SynchronicLayoutOptions
): RenderedRelation {
  const paths: string[] = []
  const pathChildIds: Array<string | undefined> = []
  const markers: RenderedMarker[] = []
  const labels: RenderedEdgeLabel[] = []
  const isHorizontal = options.orientation === 'horizontal'
  const curved = options.directEdgeStyle === 'curved'
  const mScale = options.mini ? 0.56 : 1

  if (isHorizontal) {
    const sorted = [...children].sort((a, b) => a.y - b.y)
    const portsY = distributePorts(parent.y + parent.height / 2, parent.height, sorted.length)
    const tipX = parent.x

    sorted.forEach((child, idx) => {
      const startX = child.x + child.width
      const startY = child.y + child.height / 2
      const tipY = portsY[idx]!

      if (curved) {
        const geom = buildMarkerGeometry('solid-triangle', tipX, tipY, 0, mScale)
        markers.push(geom.marker)
        const dx = Math.max(12, (geom.backX - startX) * 0.52)
        paths.push(
          `M ${fmt(startX)} ${fmt(startY)} C ${fmt(startX + dx)} ${fmt(startY)}, ${fmt(geom.backX - dx)} ${fmt(tipY)}, ${fmt(geom.backX)} ${fmt(tipY)}`
        )
      } else {
        const angle = Math.atan2(tipY - startY, tipX - startX)
        const geom = buildMarkerGeometry('solid-triangle', tipX, tipY, angle, mScale)
        markers.push(geom.marker)
        paths.push(`M ${fmt(startX)} ${fmt(startY)} L ${fmt(geom.backX)} ${fmt(geom.backY)}`)
      }
      pathChildIds.push(child.id)

      const count = group.edgeCounts[child.id]
      if (count && count > 1) {
        labels.push({
          x: startX + (tipX - startX) * 0.35,
          y: startY + (tipY - startY) * 0.35 - 7,
          text: `${count}×`,
          width: 24,
          height: 13,
          lines: [`${count}×`],
          kind: 'count'
        })
      }
    })

    if (group.criterion?.trim()) {
      const maxChildRight = Math.max(...children.map((c) => c.x + c.width))
      labels.push(
        buildCriterionLabel(
          group.criterion.trim(),
          (maxChildRight + tipX) / 2,
          parent.y - 12
        )
      )
    }
  } else {
    // VERTICAL: from each child's top edge directly up to parent's bottom edge
    const sorted = [...children].sort((a, b) => a.x - b.x)
    const portsX = distributePorts(parent.x + parent.width / 2, parent.width, sorted.length)
    const tipY = parent.y + parent.height

    sorted.forEach((child, idx) => {
      const startX = child.x + child.width / 2
      const startY = child.y
      const tipX = portsX[idx]!

      if (curved) {
        const geom = buildMarkerGeometry('solid-triangle', tipX, tipY, -Math.PI / 2, mScale)
        markers.push(geom.marker)
        const dy = Math.max(10, (startY - geom.backY) * 0.52)
        paths.push(
          `M ${fmt(startX)} ${fmt(startY)} C ${fmt(startX)} ${fmt(startY - dy)}, ${fmt(tipX)} ${fmt(geom.backY + dy)}, ${fmt(tipX)} ${fmt(geom.backY)}`
        )
      } else {
        const angle = Math.atan2(tipY - startY, tipX - startX)
        const geom = buildMarkerGeometry('solid-triangle', tipX, tipY, angle, mScale)
        markers.push(geom.marker)
        paths.push(`M ${fmt(startX)} ${fmt(startY)} L ${fmt(geom.backX)} ${fmt(geom.backY)}`)
      }
      pathChildIds.push(child.id)

      const count = group.edgeCounts[child.id]
      if (count && count > 1) {
        labels.push({
          x: startX + (tipX - startX) * 0.35 + 12,
          y: startY + (tipY - startY) * 0.35,
          text: `${count}×`,
          width: 24,
          height: 13,
          lines: [`${count}×`],
          kind: 'count'
        })
      }
    })

    if (group.criterion?.trim()) {
      const minChildTop = Math.min(...children.map((c) => c.y))
      labels.push(
        buildCriterionLabel(
          group.criterion.trim(),
          parent.x + parent.width / 2,
          (tipY + minChildTop) / 2
        )
      )
    }
  }

  return {
    id: group.id,
    parentId: group.parentId,
    childIds: children.map((c) => c.id),
    pathChildIds,
    kind: 'direct',
    abstractionType: group.abstractionType,
    paths,
    markers,
    labels,
    dashed: false,
    isError: group.hasConflict,
    isWarning: false
  }
}

/**
 * Render relations between a category node and its attached descriptem boxes.
 *
 * - For **non-leaf** categories (`!owner.isLeaf`), anchor descriptems cleanly
 *   on the secondary border (bottom border in Horizontal, right border in Vertical)
 *   so descriptem connectors NEVER overlap or corrupt the child->parent abstraction
 *   relation and its diamond/triangle marker.
 * - In `historic` notation: direct arrows (no rake!) pointing into each descriptem
 *   border with a solid triangle.
 * - In `uml` notation: dashed line/rake with an open arrow pointing into the category.
 */
function renderDescriptemRelations(
  owner: LayoutCategoryNode,
  boxes: LayoutDescriptemBox[],
  options: SynchronicLayoutOptions
): RenderedRelation {
  const paths: string[] = []
  const markers: RenderedMarker[] = []
  const isHorizontal = options.orientation === 'horizontal'
  const isHistoric = options.notation === 'historic'
  const curved = options.directEdgeStyle === 'curved'
  const isNonLeaf = !owner.isLeaf

  if (isNonLeaf) {
    // Non-leaf owner: route from/to secondary border (bottom in H, right in V)
    // to stay 100% clear of the child->parent relation on the primary border.
    if (isHorizontal) {
      const anchorX = owner.x + Math.min(36, owner.width * 0.28)
      const anchorY = owner.y + owner.height
      const sorted = [...boxes].sort((a, b) => a.y - b.y)

      if (isHistoric) {
        const startPortsX = distributePorts(anchorX, Math.min(48, owner.width * 0.4), sorted.length)
        sorted.forEach((box, idx) => {
          const sx = startPortsX[idx]!
          const sy = anchorY
          const tipX = box.x + box.width
          const tipY = box.y + box.height / 2
          if (curved) {
            const geom = buildMarkerGeometry('solid-triangle', tipX, tipY, Math.PI)
            markers.push(geom.marker)
            paths.push(
              `M ${fmt(sx)} ${fmt(sy)} C ${fmt(sx)} ${fmt(tipY)}, ${fmt(geom.backX + 18)} ${fmt(tipY)}, ${fmt(geom.backX)} ${fmt(tipY)}`
            )
          } else {
            const angle = Math.atan2(tipY - sy, tipX - sx)
            const geom = buildMarkerGeometry('solid-triangle', tipX, tipY, angle)
            markers.push(geom.marker)
            paths.push(`M ${fmt(sx)} ${fmt(sy)} L ${fmt(geom.backX)} ${fmt(geom.backY)}`)
          }
        })
      } else {
        // UML: dashed L-shaped trunk rising cleanly into the bottom border with an upward open-arrow
        const arrow = buildMarkerGeometry('open-arrow', anchorX, anchorY, -Math.PI / 2)
        markers.push(arrow.marker)
        const maxY = Math.max(...sorted.map((b) => b.y + b.height / 2))
        paths.push(`M ${fmt(anchorX)} ${fmt(maxY)} L ${fmt(anchorX)} ${fmt(arrow.backY)}`)
        for (const box of sorted) {
          const cy = box.y + box.height / 2
          paths.push(`M ${fmt(box.x + box.width)} ${fmt(cy)} L ${fmt(anchorX)} ${fmt(cy)}`)
        }
      }
    } else {
      // VERTICAL non-leaf: anchor on right border of owner (clear of bottom child->parent relation)
      const anchorX = owner.x + owner.width
      const anchorY = owner.y + owner.height * 0.65
      const sorted = [...boxes].sort((a, b) => a.x - b.x)

      if (isHistoric) {
        const startPortsY = distributePorts(anchorY, Math.min(24, owner.height * 0.5), sorted.length)
        sorted.forEach((box, idx) => {
          const sx = anchorX
          const sy = startPortsY[idx]!
          const tipX = box.x + box.width / 2
          const tipY = box.y
          if (curved) {
            const geom = buildMarkerGeometry('solid-triangle', tipX, tipY, Math.PI / 2)
            markers.push(geom.marker)
            paths.push(
              `M ${fmt(sx)} ${fmt(sy)} C ${fmt(tipX)} ${fmt(sy)}, ${fmt(tipX)} ${fmt(geom.backY - 14)}, ${fmt(tipX)} ${fmt(geom.backY)}`
            )
          } else {
            const angle = Math.atan2(tipY - sy, tipX - sx)
            const geom = buildMarkerGeometry('solid-triangle', tipX, tipY, angle)
            markers.push(geom.marker)
            paths.push(`M ${fmt(sx)} ${fmt(sy)} L ${fmt(geom.backX)} ${fmt(geom.backY)}`)
          }
        })
      } else {
        const arrow = buildMarkerGeometry('open-arrow', anchorX, anchorY, Math.PI)
        markers.push(arrow.marker)
        const maxX = Math.max(...sorted.map((b) => b.x + b.width / 2))
        paths.push(`M ${fmt(maxX)} ${fmt(anchorY)} L ${fmt(arrow.backX)} ${fmt(anchorY)}`)
        for (const box of sorted) {
          const cx = box.x + box.width / 2
          paths.push(`M ${fmt(cx)} ${fmt(box.y)} L ${fmt(cx)} ${fmt(anchorY)}`)
        }
      }
    }

    return {
      id: `desc-rel-${owner.id}`,
      parentId: owner.id,
      kind: 'descriptem',
      abstractionType: '',
      paths,
      markers,
      labels: [],
      dashed: !isHistoric,
      isError: false,
      isWarning: false
    }
  }

  if (isHistoric) {
    // Direct arrows (no rake!) from category -> each descriptem with solid triangle at descriptem border
    if (isHorizontal) {
      const sorted = [...boxes].sort((a, b) => a.y - b.y)
      const startPortsY = distributePorts(owner.y + owner.height / 2, owner.height, sorted.length)
      const startX = owner.x

      sorted.forEach((box, idx) => {
        const startY = startPortsY[idx]!
        const tipX = box.x + box.width
        const tipY = box.y + box.height / 2

        if (curved) {
          const geom = buildMarkerGeometry('solid-triangle', tipX, tipY, Math.PI)
          markers.push(geom.marker)
          const dx = Math.max(12, (startX - geom.backX) * 0.5)
          paths.push(
            `M ${fmt(startX)} ${fmt(startY)} C ${fmt(startX - dx)} ${fmt(startY)}, ${fmt(geom.backX + dx)} ${fmt(tipY)}, ${fmt(geom.backX)} ${fmt(tipY)}`
          )
        } else {
          const angle = Math.atan2(tipY - startY, tipX - startX)
          const geom = buildMarkerGeometry('solid-triangle', tipX, tipY, angle)
          markers.push(geom.marker)
          paths.push(`M ${fmt(startX)} ${fmt(startY)} L ${fmt(geom.backX)} ${fmt(geom.backY)}`)
        }
      })
    } else {
      // VERTICAL: from category bottom edge directly down to each descriptem top edge
      const sorted = [...boxes].sort((a, b) => a.x - b.x)
      const startPortsX = distributePorts(owner.x + owner.width / 2, owner.width, sorted.length)
      const startY = owner.y + owner.height

      sorted.forEach((box, idx) => {
        const startX = startPortsX[idx]!
        const tipX = box.x + box.width / 2
        const tipY = box.y

        if (curved) {
          const geom = buildMarkerGeometry('solid-triangle', tipX, tipY, Math.PI / 2)
          markers.push(geom.marker)
          const dy = Math.max(10, (geom.backY - startY) * 0.5)
          paths.push(
            `M ${fmt(startX)} ${fmt(startY)} C ${fmt(startX)} ${fmt(startY + dy)}, ${fmt(tipX)} ${fmt(geom.backY - dy)}, ${fmt(tipX)} ${fmt(geom.backY)}`
          )
        } else {
          const angle = Math.atan2(tipY - startY, tipX - startX)
          const geom = buildMarkerGeometry('solid-triangle', tipX, tipY, angle)
          markers.push(geom.marker)
          paths.push(`M ${fmt(startX)} ${fmt(startY)} L ${fmt(geom.backX)} ${fmt(geom.backY)}`)
        }
      })
    }
  } else if (isHorizontal) {
    // UML Horizontal: dashed rake with open arrow pointing into the category left border
    const ownerPortX = owner.x
    const ownerPortY = owner.y + owner.height / 2
    const maxDescRight = Math.max(...boxes.map((b) => b.x + b.width))
    const barX = maxDescRight + (ownerPortX - maxDescRight) * 0.45

    const arrow = buildMarkerGeometry('open-arrow', ownerPortX, ownerPortY, 0)
    markers.push(arrow.marker)
    paths.push(`M ${fmt(barX)} ${fmt(ownerPortY)} L ${fmt(arrow.backX)} ${fmt(ownerPortY)}`)

    const centersY = boxes.map((b) => b.y + b.height / 2)
    const minY = Math.min(...centersY, ownerPortY)
    const maxY = Math.max(...centersY, ownerPortY)
    if (maxY - minY > 0.5) {
      paths.push(`M ${fmt(barX)} ${fmt(minY)} L ${fmt(barX)} ${fmt(maxY)}`)
    }

    for (const box of boxes) {
      const cy = box.y + box.height / 2
      paths.push(`M ${fmt(box.x + box.width)} ${fmt(cy)} L ${fmt(barX)} ${fmt(cy)}`)
    }
  } else {
    // UML Vertical: dashed rake with open arrow pointing up into the category bottom border
    const ownerPortX = owner.x + owner.width / 2
    const ownerPortY = owner.y + owner.height
    const minDescTop = Math.min(...boxes.map((b) => b.y))
    const barY = ownerPortY + (minDescTop - ownerPortY) * 0.55

    const arrow = buildMarkerGeometry('open-arrow', ownerPortX, ownerPortY, -Math.PI / 2)
    markers.push(arrow.marker)
    paths.push(`M ${fmt(ownerPortX)} ${fmt(barY)} L ${fmt(ownerPortX)} ${fmt(arrow.backY)}`)

    const centersX = boxes.map((b) => b.x + b.width / 2)
    const minX = Math.min(...centersX, ownerPortX)
    const maxX = Math.max(...centersX, ownerPortX)
    if (maxX - minX > 0.5) {
      paths.push(`M ${fmt(minX)} ${fmt(barY)} L ${fmt(maxX)} ${fmt(barY)}`)
    }

    for (const box of boxes) {
      const cx = box.x + box.width / 2
      paths.push(`M ${fmt(cx)} ${fmt(barY)} L ${fmt(cx)} ${fmt(box.y)}`)
    }
  }

  return {
    id: `desc-rel-${owner.id}`,
    parentId: owner.id,
    kind: 'descriptem',
    abstractionType: '',
    paths,
    markers,
    labels: [],
    dashed: !isHistoric,
    isError: false,
    isWarning: false
  }
}

/**
 * Compute all rendered SVG relation geometries for a laid-out graph.
 */
export function computeAllRelationGeometries(
  layout: SynchronicLayoutResult,
  options: SynchronicLayoutOptions
): RenderedRelation[] {
  const relations: RenderedRelation[] = []

  // 1. Primary tree relation groups
  for (const group of layout.relationGroups) {
    const parent = layout.nodeById[group.parentId]
    if (!parent) continue
    const children = group.childIds
      .map((id) => layout.nodeById[id])
      .filter((n): n is LayoutCategoryNode => Boolean(n))
    if (children.length === 0) continue

    const useDirect =
      options.notation === 'historic' && group.abstractionType === 'specialization'

    if (useDirect) {
      relations.push(renderDirectSpecializationGroup(group, parent, children, options))
    } else {
      relations.push(renderRakeGroup(group, parent, children, options))
    }
  }

  // 2. Descriptem relations grouped by owner node
  const descByOwner = new Map<string, LayoutDescriptemBox[]>()
  for (const d of layout.descriptems) {
    const list = descByOwner.get(d.ownerNodeId) ?? []
    list.push(d)
    descByOwner.set(d.ownerNodeId, list)
  }
  for (const [ownerId, boxes] of descByOwner.entries()) {
    const owner = layout.nodeById[ownerId]
    if (!owner || boxes.length === 0) continue
    relations.push(renderDescriptemRelations(owner, boxes, options))
  }

  // 3. Cross-edges (multi-parent DAG links and cycles)
  const isHorizontal = options.orientation === 'horizontal'
  for (const cross of layout.crossEdges) {
    const parent = layout.nodeById[cross.parentId]
    const child = layout.nodeById[cross.childId]
    if (!parent || !child) continue

    const startX = isHorizontal ? child.x + child.width : child.x + child.width / 2
    const startY = isHorizontal ? child.y + child.height / 2 : child.y
    const endX = isHorizontal ? parent.x : parent.x + parent.width / 2
    const endY = isHorizontal ? parent.y + parent.height / 2 : parent.y + parent.height

    const markers: RenderedMarker[] = []
    const labels: RenderedEdgeLabel[] = []
    let pathD = ''

    if (cross.isCycle) {
      const arcOffset = 34
      const mx = (startX + endX) / 2
      const my = Math.min(startY, endY) - arcOffset
      const angle = Math.atan2(endY - my, endX - mx)
      const geom = buildMarkerGeometry('solid-triangle', endX, endY, angle)
      markers.push(geom.marker)
      pathD = `M ${fmt(startX)} ${fmt(startY)} Q ${fmt(mx)} ${fmt(my)}, ${fmt(geom.backX)} ${fmt(geom.backY)}`
      labels.push({
        x: mx,
        y: my - 4,
        text: '↺ cycle',
        width: 48,
        height: 14,
        lines: ['↺ cycle'],
        kind: 'cycle'
      })
    } else {
      const isHistoricAgg = options.notation === 'historic' && cross.abstractionType === 'aggregation'
      const markerKind: MarkerKind | null =
        options.notation === 'uml'
          ? cross.abstractionType === 'aggregation'
            ? 'hollow-diamond'
            : cross.abstractionType === 'specialization'
              ? 'hollow-triangle'
              : null
          : cross.abstractionType === 'aggregation' || cross.abstractionType === 'specialization'
            ? 'solid-triangle'
            : null

      const c1x = isHorizontal ? startX + Math.max(36, Math.abs(endX - startX) * 0.45) : startX
      const c1y = isHorizontal ? startY : startY - Math.max(36, Math.abs(endY - startY) * 0.45)
      const c2x = isHorizontal ? endX - Math.max(36, Math.abs(endX - startX) * 0.45) : endX
      const c2y = isHorizontal ? endY : endY + Math.max(36, Math.abs(endY - startY) * 0.45)

      let pStartX = startX
      let pStartY = startY
      let pEndX = endX
      let pEndY = endY

      if (markerKind) {
        if (isHistoricAgg) {
          const angle = isHorizontal ? Math.PI : Math.PI / 2
          const geom = buildMarkerGeometry(markerKind, startX, startY, angle)
          markers.push(geom.marker)
          pStartX = geom.backX
          pStartY = geom.backY
        } else {
          const angle = isHorizontal ? 0 : -Math.PI / 2
          const geom = buildMarkerGeometry(markerKind, endX, endY, angle)
          markers.push(geom.marker)
          pEndX = geom.backX
          pEndY = geom.backY
        }
      }

      pathD = `M ${fmt(pStartX)} ${fmt(pStartY)} C ${fmt(c1x)} ${fmt(c1y)}, ${fmt(c2x)} ${fmt(c2y)}, ${fmt(pEndX)} ${fmt(pEndY)}`
    }

    relations.push({
      id: cross.id,
      parentId: cross.parentId,
      childId: cross.childId,
      kind: cross.isCycle ? 'cycle' : 'cross',
      abstractionType: cross.abstractionType,
      paths: [pathD],
      markers,
      labels,
      dashed: true,
      isError: cross.isCycle || cross.hasConflict,
      isWarning: !cross.isCycle && !cross.hasConflict
    })
  }

  return relations
}
