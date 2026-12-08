/**
 * Pure utility functions for working with a project's Generic Diachronic
 * Category (GDC) hierarchy: tree construction, pre-order traversal, ancestor
 * and descendant resolution, dynamic depth discovery, and color derivation.
 */

import type { GdcNode, GdcPivotOptionGroup, GdcVisualMeta } from './types'

/** Minimal input shape needed to build a GDC tree from store models. */
export interface RawGdcInput {
  id: string
  name: string
  color?: string
  parentId?: string | null
}

/** Neutral palette used for unassigned moments or GDCs without a model color. */
export const UNCATEGORIZED_META: GdcVisualMeta = {
  bg: '#f1f5f9',
  badgeBg: '#64748b',
  momentBg: '#ffffff',
  text: '#1e293b',
  border: '#94a3b8'
}

/**
 * Truncate text cleanly with an ellipsis when exceeding `maxLen`.
 */
export function truncateText (text: string, maxLen = 60): string {
  if (!text) return ''
  return text.length > maxLen ? `${text.slice(0, maxLen - 1).trimEnd()}…` : text
}

/**
 * Convert a hex color string (#rgb or #rrggbb) into RGB components.
 * Returns null if the string is not a valid hex color.
 */
function parseHexColor (hex: string): { r: number; g: number; b: number } | null {
  const clean = hex.trim().replace(/^#/, '')
  if (/^[0-9a-fA-F]{3}$/.test(clean)) {
    const r = parseInt(clean.charAt(0) + clean.charAt(0), 16)
    const g = parseInt(clean.charAt(1) + clean.charAt(1), 16)
    const b = parseInt(clean.charAt(2) + clean.charAt(2), 16)
    return { r, g, b }
  }
  if (/^[0-9a-fA-F]{6}$/.test(clean)) {
    const r = parseInt(clean.slice(0, 2), 16)
    const g = parseInt(clean.slice(2, 4), 16)
    const b = parseInt(clean.slice(4, 6), 16)
    return { r, g, b }
  }
  return null
}

/**
 * Mix an RGB color with white (amount in 0..1) to produce a soft pastel tint.
 */
function tintRgb (r: number, g: number, b: number, whiteRatio: number): string {
  const mr = Math.round(r + (255 - r) * whiteRatio)
  const mg = Math.round(g + (255 - g) * whiteRatio)
  const mb = Math.round(b + (255 - b) * whiteRatio)
  return `rgb(${mr}, ${mg}, ${mb})`
}

/**
 * Darken an RGB color (factor in 0..1) for readable text or badge backgrounds.
 */
function shadeRgb (r: number, g: number, b: number, factor: number): string {
  const mr = Math.round(r * factor)
  const mg = Math.round(g * factor)
  const mb = Math.round(b * factor)
  return `rgb(${mr}, ${mg}, ${mb})`
}

/**
 * Build a complete GDC hierarchy map and root list from flat store records.
 * Computes `depth` (1-based), `parentName`, and `fullName` recursively.
 * Guards against orphan `parentId` references and accidental cycles.
 */
export function buildGdcTree (rawCategories: RawGdcInput[]): {
  map: Record<string, GdcNode>
  roots: GdcNode[]
  preOrderIndex: Record<string, number>
  maxDepth: number
} {
  const map: Record<string, GdcNode> = {}
  rawCategories.forEach((raw, idx) => {
    map[raw.id] = {
      id: raw.id,
      name: raw.name || 'Unnamed category',
      color: raw.color || '',
      parentId: raw.parentId || null,
      parentName: null,
      depth: 1,
      fullName: raw.name || 'Unnamed category',
      rawOrder: idx,
      children: []
    }
  })

  const roots: GdcNode[] = []
  for (const node of Object.values(map)) {
    if (node.parentId && map[node.parentId] && node.parentId !== node.id) {
      const parent = map[node.parentId]!
      parent.children.push(node)
      node.parentName = parent.name
    } else {
      node.parentId = null
      roots.push(node)
    }
  }

  let maxDepth = 0
  const visited = new Set<string>()

  function populateDepth (node: GdcNode, depth: number, prefix: string): void {
    if (visited.has(node.id)) return
    visited.add(node.id)
    node.depth = depth
    node.fullName = prefix ? `${prefix} / ${node.name}` : node.name
    if (depth > maxDepth) maxDepth = depth
    for (const child of node.children) {
      populateDepth(child, depth + 1, node.fullName)
    }
  }

  for (const root of roots) {
    populateDepth(root, 1, '')
  }

  const preOrderIndex: Record<string, number> = {}
  let counter = 0
  function walkPreOrder (node: GdcNode): void {
    preOrderIndex[node.id] = counter++
    for (const child of node.children) {
      walkPreOrder(child)
    }
  }
  for (const root of roots) {
    walkPreOrder(root)
  }

  return { map, roots, preOrderIndex, maxDepth }
}

/**
 * Return all descendant IDs of a GDC node, including `gdcId` itself.
 */
export function getGdcDescendantIds (
  gdcId: string,
  gdcMap: Record<string, GdcNode>
): string[] {
  if (gdcId === 'UNCATEGORIZED') return ['UNCATEGORIZED']
  const node = gdcMap[gdcId]
  if (!node) return [gdcId]
  const out: string[] = [node.id]
  for (const child of node.children) {
    out.push(...getGdcDescendantIds(child.id, gdcMap))
  }
  return out
}

/**
 * Return the ancestor chain from top-level root down to `gdcId` (inclusive).
 */
export function getGdcAncestorChain (
  gdcId: string,
  gdcMap: Record<string, GdcNode>
): GdcNode[] {
  const chain: GdcNode[] = []
  const seen = new Set<string>()
  let cur: GdcNode | undefined = gdcMap[gdcId]
  while (cur && !seen.has(cur.id)) {
    seen.add(cur.id)
    chain.unshift(cur)
    cur = cur.parentId ? gdcMap[cur.parentId] : undefined
  }
  return chain
}

/**
 * Derive a readable visual palette strictly from the GDC model's `color` field.
 *
 * - If the GDC defines a `color` in μPMT, derive harmonious background, badge,
 *   text, and border styles from that exact color.
 * - If the GDC has no `color` in the model, never invent a synthetic color:
 *   return the neutral `UNCATEGORIZED_META` palette.
 */
export function getGdcVisualMeta (
  gdcId: string | null | undefined,
  gdcMap: Record<string, GdcNode>
): GdcVisualMeta {
  if (!gdcId || gdcId === 'UNCATEGORIZED') {
    return UNCATEGORIZED_META
  }
  const node = gdcMap[gdcId]
  if (!node) {
    return UNCATEGORIZED_META
  }

  const explicitColor = node.color.trim()
  if (!explicitColor) {
    return UNCATEGORIZED_META
  }

  const rgb = parseHexColor(explicitColor)
  if (rgb) {
    return {
      bg: tintRgb(rgb.r, rgb.g, rgb.b, 0.82),
      badgeBg: shadeRgb(rgb.r, rgb.g, rgb.b, 0.78),
      momentBg: tintRgb(rgb.r, rgb.g, rgb.b, 0.68),
      text: shadeRgb(rgb.r, rgb.g, rgb.b, 0.42),
      border: explicitColor
    }
  }

  return {
    bg: explicitColor,
    badgeBg: explicitColor,
    momentBg: explicitColor,
    text: '#1e293b',
    border: explicitColor
  }
}

/**
 * Build grouped pivot options ordered by depth level (1, 2, 3...) for the
 * Sequence Alignment pivot selector.
 */
export function buildPivotOptionGroups (
  gdcRoots: GdcNode[]
): GdcPivotOptionGroup[] {
  const byDepth: Record<number, GdcPivotOptionGroup['options']> = {}

  function walk (node: GdcNode): void {
    if (!byDepth[node.depth]) {
      byDepth[node.depth] = []
    }
    const label = node.parentName
      ? (node.depth >= 3 ? `↳ ${node.name} (${node.parentName})` : `${node.parentName} › ${node.name}`)
      : node.name
    byDepth[node.depth]!.push({
      id: node.id,
      label,
      fullName: node.fullName
    })
    for (const child of node.children) {
      walk(child)
    }
  }

  for (const root of gdcRoots) {
    walk(root)
  }

  return Object.keys(byDepth)
    .map(Number)
    .sort((a, b) => a - b)
    .map((depth) => ({
      depth,
      options: byDepth[depth] ?? []
    }))
}
