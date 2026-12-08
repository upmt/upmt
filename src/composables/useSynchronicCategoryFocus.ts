import { ref } from 'vue'

/**
 * Payload emitted when a user requests focusing a specific synchronic category
 * instance from the sidebar generic synchronic hierarchy or transcript.
 */
export interface SynchronicCategoryFocusPayload {
  /** SpecificSynchronicCategory instance ID to highlight in mini & full graphs. */
  sscId: string
  /** Parent SpecificSynchronicModel ID to open in the full synchronic editor. */
  modelId: string
  /** Parent Moment ID to center/highlight in the diachronic workspace. */
  momentId: string
}

interface FocusRequestState extends SynchronicCategoryFocusPayload {
  seq: number
}

const focusedSscId = ref<string | null>(null)
const focusRequest = ref<FocusRequestState | null>(null)
let nextSeq = 1

/**
 * Shared reactive state coordinating Specific Synchronic Category highlighting
 * across the sidebar generic synchronic hierarchy, moment SVG mini-graphs,
 * and the full synchronic SVG editor in `InterviewWorkspaceView`.
 */
export function useSynchronicCategoryFocus () {
  function requestFocusSynchronicCategory (payload: SynchronicCategoryFocusPayload): void {
    focusedSscId.value = payload.sscId || null
    focusRequest.value = {
      ...payload,
      seq: nextSeq++
    }
  }

  function setFocusedSscId (sscId: string | null): void {
    focusedSscId.value = sscId
  }

  function clearFocusedSynchronicCategory (): void {
    focusedSscId.value = null
  }

  return {
    focusedSscId,
    focusRequest,
    requestFocusSynchronicCategory,
    setFocusedSscId,
    clearFocusedSynchronicCategory
  }
}
