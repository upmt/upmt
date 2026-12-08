import { computed, inject, provide, type ComputedRef, type InjectionKey } from 'vue'
import { useProjectStore, type GraphInfo } from 'stores/projectStore'

interface SharedGenericGraphsContext {
  projectId: ComputedRef<string>
  genericGraphs: ComputedRef<GraphInfo>
}

const SHARED_GENERIC_GRAPHS_KEY: InjectionKey<SharedGenericGraphsContext> = Symbol(
  'upmt-shared-generic-graphs'
)

/**
 * Provide a single computed `GraphInfo` from `DiachronicViewLayout` so child
 * workspace views reuse the exact same reactive result instead of recomputing
 * `store.getGenericSynchronicGraphs(projectId)` twice on every mutation.
 */
export function provideSharedGenericGraphs (
  projectId: ComputedRef<string>,
  genericGraphs: ComputedRef<GraphInfo>
): void {
  provide(SHARED_GENERIC_GRAPHS_KEY, { projectId, genericGraphs })
}

/**
 * Consume the shared `GraphInfo` provided by `DiachronicViewLayout` when
 * `projectId` matches, falling back to a local computed otherwise.
 */
export function useSharedGenericGraphs (
  projectId: ComputedRef<string>
): ComputedRef<GraphInfo> {
  const shared = inject(SHARED_GENERIC_GRAPHS_KEY, null)
  const store = useProjectStore()
  return computed(() => {
    if (shared && shared.projectId.value === projectId.value) {
      return shared.genericGraphs.value
    }
    return store.getGenericSynchronicGraphs(projectId.value)
  })
}
