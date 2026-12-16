import type { TextSelection } from 'components/util'

/**
 * Pure helpers for the textual diachronic moments view.
 */

export interface MomentNodeLike {
  id: string
  children: Array<{ id: string }>
}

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
