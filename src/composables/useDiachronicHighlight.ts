/**
 * Pure UI-only reactive state for highlighting moments matching a Generic
 * Diachronic Category (GDC) across global diachronic views (e.g. Sequence
 * Alignment) when clicking a category's instance count pill in the sidebar.
 *
 * Kept strictly local to view UI state (never enters `piniaHistory`).
 */

import { readonly, ref } from 'vue'

const highlightedGdcId = ref<string | null>(null)

export function useDiachronicHighlight () {
  function toggleHighlightedGdc (categoryId: string): void {
    if (!categoryId) return
    highlightedGdcId.value = highlightedGdcId.value === categoryId ? null : categoryId
  }

  function clearHighlightedGdc (): void {
    highlightedGdcId.value = null
  }

  return {
    highlightedGdcId: readonly(highlightedGdcId),
    toggleHighlightedGdc,
    clearHighlightedGdc
  }
}
