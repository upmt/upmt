import type { TextSelection } from 'components/util'

/**
 * Pure helpers for the textual diachronic moments view.
 */

export interface MomentNodeLike {
  id: string
  children: Array<{ id: string }>
}

const ORDER_STORAGE_PREFIX = 'upmt:textual-descriptem-order:'

/**
 * Safely parse a serialized `upmt/selection` drag payload into a valid TextSelection.
 */
export function parseTextSelection (payload: string): TextSelection | null {
  if (!payload) {
    return null
  }
  try {
    const parsed: unknown = JSON.parse(payload)
    if (typeof parsed !== 'object' || parsed === null) {
      return null
    }
    const candidate = parsed as Record<string, unknown>
    if (
      typeof candidate.interviewId === 'string' &&
      candidate.interviewId.length > 0 &&
      typeof candidate.startIndex === 'number' &&
      typeof candidate.endIndex === 'number' &&
      candidate.endIndex > candidate.startIndex
    ) {
      return {
        interviewId: candidate.interviewId,
        startIndex: candidate.startIndex,
        endIndex: candidate.endIndex,
        ...(typeof candidate.text === 'string' ? { text: candidate.text } : {})
      }
    }
    return null
  } catch {
    return null
  }
}

/**
 * Return true if `targetId` is `sourceId` itself or one of its descendants,
 * preventing cyclic reparenting when dragging moments.
 */
export function isDescendantOrSelf (
  targetId: string,
  sourceId: string,
  getMomentById: (id: string) => MomentNodeLike | null
): boolean {
  if (!targetId || !sourceId) {
    return false
  }
  if (targetId === sourceId) {
    return true
  }
  const visited = new Set<string>()
  const queue: string[] = [sourceId]
  while (queue.length > 0) {
    const currentId = queue.shift()
    if (!currentId || visited.has(currentId)) {
      continue
    }
    visited.add(currentId)
    const node = getMomentById(currentId)
    if (!node) {
      continue
    }
    for (const child of node.children) {
      if (child.id === targetId) {
        return true
      }
      queue.push(child.id)
    }
  }
  return false
}

export interface DescriptemKeyLike {
  id: string
  startIndex: number
  endIndex: number
}

/**
 * Stable key for a descriptem that survives project reload (when Pinia-ORM regenerates UUIDs).
 */
export function getDescriptemStableKey (descriptem: DescriptemKeyLike): string {
  return `${descriptem.startIndex}:${descriptem.endIndex}`
}

/**
 * Order descriptems according to a local custom stable-key order, keeping any unlisted items
 * at the end in their original transcript order.
 */
export function orderDescriptems<T extends DescriptemKeyLike> (
  items: readonly T[],
  customOrder: readonly string[] | undefined
): T[] {
  if (!customOrder || customOrder.length === 0) {
    return [...items]
  }
  const rank = new Map<string, number>()
  customOrder.forEach((key, index) => rank.set(key, index))
  return [...items].sort((a, b) => {
    const rankA = rank.get(getDescriptemStableKey(a))
    const rankB = rank.get(getDescriptemStableKey(b))
    if (rankA !== undefined && rankB !== undefined) {
      return rankA - rankB
    }
    if (rankA !== undefined) {
      return -1
    }
    if (rankB !== undefined) {
      return 1
    }
    return 0
  })
}

/**
 * Move `draggedId` before or after `targetId` inside `currentIds`.
 */
export function reorderIdList (
  currentIds: readonly string[],
  draggedId: string,
  targetId: string,
  position: 'before' | 'after'
): string[] {
  if (!draggedId || !targetId || draggedId === targetId) {
    return [...currentIds]
  }
  const filtered = currentIds.filter(id => id !== draggedId)
  const targetIndex = filtered.indexOf(targetId)
  if (targetIndex === -1) {
    return [...currentIds]
  }
  const insertIndex = position === 'before' ? targetIndex : targetIndex + 1
  filtered.splice(insertIndex, 0, draggedId)
  return filtered
}

/**
 * Load the per-moment local descriptem order map for a project from localStorage.
 */
export function loadDescriptemOrderMap (projectId: string): Record<string, string[]> {
  if (!projectId) {
    return {}
  }
  try {
    const raw = window.localStorage.getItem(`${ORDER_STORAGE_PREFIX}${projectId}`)
    if (!raw) {
      return {}
    }
    const parsed: unknown = JSON.parse(raw)
    if (typeof parsed !== 'object' || parsed === null) {
      return {}
    }
    const result: Record<string, string[]> = {}
    for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
      if (Array.isArray(value) && value.every(v => typeof v === 'string')) {
        result[key] = value
      }
    }
    return result
  } catch {
    return {}
  }
}

/**
 * Compute the stable path key for a new sibling moment created next to `currentKey`.
 */
export function computeSiblingMomentKey (currentKey: string, newName: string): string {
  const slashIdx = currentKey.lastIndexOf('/')
  if (slashIdx !== -1) {
    return `${currentKey.slice(0, slashIdx)}/${newName}`
  }
  const colonIdx = currentKey.indexOf('::')
  return colonIdx !== -1 ? `${currentKey.slice(0, colonIdx)}::${newName}` : newName
}

/**
 * Persist the per-moment local descriptem order map for a project in localStorage.
 */
export function saveDescriptemOrderMap (
  projectId: string,
  orderMap: Record<string, string[]>
): void {
  if (!projectId) {
    return
  }
  try {
    window.localStorage.setItem(`${ORDER_STORAGE_PREFIX}${projectId}`, JSON.stringify(orderMap))
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}
