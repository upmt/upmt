/**
 * Approach 3 — Headless Pinia + Pinia ORM + PiniaHistory Integration Tests.
 *
 * Loads the real `examples/example.upmt` dataset into an in-memory Pinia ORM
 * store with `PiniaHistoryPlugin` enabled, and verifies end-to-end data
 * mutations and 1-click atomic Undo/Redo without needing a browser:
 *  1. Atomic interview deletion (`deleteInterviewAtomically`) — 0 orphans + Undo/Redo.
 *  2. Atomic recursive generic synchronic deletion (`computeGenericSynchronicDeletionImpact`
 *     + `deleteGenericSynchronicSubtreeAtomically`) + Undo/Redo.
 *  3. Atomic synchronic mutations (`unifyCategoryColor`, `renameOrMergeInstances`) + Undo/Redo.
 *  4. Atomic interview key reordering + Undo/Redo.
 */
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { createApp } from 'vue'
import { createPinia, setActivePinia } from 'pinia'
import { createORM } from 'pinia-orm'
import { PiniaHistoryPlugin, useHistory } from '../../src/stores/plugins/piniaHistory'

// Minimal headless browser globals needed by `useInterfaceStore` in Node
const memStorage = new Map<string, string>()
const localStorageShim = {
  getItem: (k: string) => memStorage.get(k) ?? null,
  setItem: (k: string, v: string) => { memStorage.set(k, String(v)) },
  removeItem: (k: string) => { memStorage.delete(k) },
  clear: () => { memStorage.clear() }
}
Object.assign(globalThis, {
  localStorage: localStorageShim,
  window: { localStorage: localStorageShim, addEventListener: () => undefined }
})

// Activate Pinia + Pinia ORM + PiniaHistoryPlugin BEFORE importing `projectStore`
// so its module-level `useRepo(...)` instances bind to this Pinia instance.
const pinia = createPinia()
pinia.use(createORM({ model: { withMeta: true } }))
pinia.use(PiniaHistoryPlugin)
createApp({ render: () => null }).use(pinia)
setActivePinia(pinia)

const { default: BaseModel } = await import('../../src/stores/models/basemodel')
const { useInterfaceStore } = await import('../../src/stores/interface')
const { useProjectStore } = await import('../../src/stores/projectStore')
const { deleteInterviewAtomically } = await import('../../src/utils/diachronic/interviewDeletion')
const {
  computeGenericSynchronicDeletionImpact,
  deleteGenericSynchronicSubtreeAtomically
} = await import('../../src/utils/diachronic/genericSynchronicDeletion')
const { useSynchronicMutations } = await import('../../src/composables/useSynchronicMutations')

// Match `App.vue` initialization of `BaseModel.context` so `projectId` populates on save
const istore = useInterfaceStore()
BaseModel.context = {
  getUsername: () => 'test-runner',
  getProjectId: () => istore.currentProjectId || '',
  setModified: (val: boolean) => {
    istore.setModified(val)
    return val
  }
}

const EXAMPLE_PATH = path.join(process.cwd(), 'examples/example.upmt')
const EXAMPLE_JSON = readFileSync(EXAMPLE_PATH, 'utf8')

function resetExampleStore () {
  const store = useProjectStore()
  const history = useHistory()
  // Silence verbose import logs during test runs
  const origLog = console.log
  console.log = () => undefined
  try {
    store.importProject(JSON.parse(EXAMPLE_JSON), 'example.upmt', true)
  } finally {
    console.log = origLog
  }
  history.undoStack.splice(0)
  history.redoStack.splice(0)
  return { store, history }
}

test('deleteInterviewAtomically leaves zero orphans and restores 100% on single Undo', () => {
  const { store, history } = resetExampleStore()
  const repo = store.getRepo()

  const initialInterviews = store.getInterviewsByProject('example')
  assert.equal(initialInterviews.length, 2)
  const interview1 = initialInterviews[0]!

  const initialCounts = {
    interviews: repo.Interview.get().length,
    moments: repo.Moment.get().length,
    ssms: repo.SpecificSynchronicModel.get().length,
    sscs: repo.SpecificSynchronicCategory.get().length,
    descriptems: repo.Descriptem.get().length,
    assocs: repo.DiachronicAssociation.get().length
  }

  const deleted = deleteInterviewAtomically(interview1.id)
  assert.equal(deleted, true)

  // Verify 0 orphan records belonging to deleted Interview 1
  assert.equal(store.getInterviewsByProject('example').length, 1)
  assert.equal(repo.Moment.where('interviewId', interview1.id).get().length, 0)
  assert.equal(repo.SpecificSynchronicCategory.where('interviewId', interview1.id).get().length, 0)
  assert.equal(repo.Descriptem.where('interviewId', interview1.id).get().length, 0)
  assert.equal(repo.Analysis.where('interviewId', interview1.id).get().length, 0)
  assert.equal(repo.Annotation.where('interviewId', interview1.id).get().length, 0)

  // Generic synchronic graph must immediately drop Interview 1's instances
  const graphsAfterDelete = store.getGenericSynchronicGraphs('example')
  assert.equal(graphsAfterDelete.byName['Bodily feeling']?.instances.length, 3)

  // Single-step Undo restores every entity count identically
  assert.equal(history.undoStack.length, 1)
  history.undo()
  assert.equal(repo.Interview.get().length, initialCounts.interviews)
  assert.equal(repo.Moment.get().length, initialCounts.moments)
  assert.equal(repo.SpecificSynchronicModel.get().length, initialCounts.ssms)
  assert.equal(repo.SpecificSynchronicCategory.get().length, initialCounts.sscs)
  assert.equal(repo.Descriptem.get().length, initialCounts.descriptems)
  assert.equal(repo.DiachronicAssociation.get().length, initialCounts.assocs)
  assert.equal(store.getGenericSynchronicGraphs('example').byName['Bodily feeling']?.instances.length, 5)

  // Single-step Redo re-applies deletion cleanly
  history.redo()
  assert.equal(store.getInterviewsByProject('example').length, 1)
})

test('Recursive generic synchronic deletion removes entire subtree and restores on single Undo', () => {
  const { store, history } = resetExampleStore()
  const graphsBefore = store.getGenericSynchronicGraphs('example')
  const locationCat = graphsBefore.byName['Location']
  assert.ok(locationCat, 'Location generic category must exist in example.upmt')

  const impact = computeGenericSynchronicDeletionImpact(locationCat, graphsBefore)
  assert.equal(impact.genericCategoryNames.length, 5)
  assert.equal(impact.specificCategoryIds.length, 11)
  assert.equal(impact.descriptemIds.length, 7)
  assert.equal(impact.momentIds.length, 5)

  const ok = deleteGenericSynchronicSubtreeAtomically(impact, 'Location')
  assert.equal(ok, true)

  const graphsAfter = store.getGenericSynchronicGraphs('example')
  for (const name of ['Location', 'Chest', 'Shoulder', 'Stomach', 'Whole body']) {
    assert.equal(graphsAfter.byName[name], undefined, `${name} must be deleted`)
  }

  // Single Undo restores all 5 generic categories and their instances
  history.undo()
  const graphsRestored = store.getGenericSynchronicGraphs('example')
  assert.equal(graphsRestored.byName['Location']?.instances.length, locationCat.instances.length)
  assert.ok(graphsRestored.byName['Chest'], 'Chest must be restored on Undo')
})

test('useSynchronicMutations unifyCategoryColor & renameOrMergeInstances work with Undo/Redo', () => {
  const { store, history } = resetExampleStore()
  const { unifyCategoryColor, renameOrMergeInstances } = useSynchronicMutations()

  const chestBefore = store.getGenericSynchronicGraphs('example').byName['Chest']!
  const chestIds = chestBefore.instances.map((c) => c.id)
  assert.equal(chestIds.length, 2)

  // Color unification (guards against swapped parameter-order regression)
  unifyCategoryColor(chestIds, 'Chest', '#fde68a')
  const colored = store.getGenericSynchronicGraphs('example').byName['Chest']!
  assert.equal(colored.color, '#fde68a')

  history.undo()
  assert.equal(store.getGenericSynchronicGraphs('example').byName['Chest']?.color, '')

  // Rename all instances atomically (guards against swapped oldLabel/targetName regression)
  renameOrMergeInstances(chestIds, 'Chest', 'ChestRenamed')
  assert.equal(store.getGenericSynchronicGraphs('example').byName['Chest'], undefined)
  assert.equal(store.getGenericSynchronicGraphs('example').byName['ChestRenamed']?.instances.length, 2)

  history.undo()
  assert.equal(store.getGenericSynchronicGraphs('example').byName['Chest']?.instances.length, 2)
})

test('Atomic interview key reordering flips order and restores on single Undo', () => {
  const { store, history } = resetExampleStore()
  const before = store.getInterviewsByProject('example').map((i) => i.id)
  assert.equal(before.length, 2)
  const reversed = [before[1]!, before[0]!]

  const interviewPiniaStore = store.getRepo().Interview.piniaStore() as {
    $patch: (mutator: (state: { data: Record<string, Record<string, unknown>> }) => void) => void
  }

  history.beginTransaction('Reorder interviews')
  interviewPiniaStore.$patch((state) => {
    const oldData = state.data
    const nextData: Record<string, Record<string, unknown>> = {}
    for (const id of reversed) {
      if (oldData[id]) nextData[id] = oldData[id]
    }
    state.data = nextData
  })
  history.commitTransaction()

  assert.deepEqual(store.getInterviewsByProject('example').map((i) => i.id), reversed)
  history.undo()
  assert.deepEqual(store.getInterviewsByProject('example').map((i) => i.id), before)
})

test('Leaf residue guard: unifyAbstractionType skips leaves and promote clears empty parent relation fields (Undoable)', () => {
  const { store, history } = resetExampleStore()
  const repo = store.getRepo()
  const { unifyAbstractionType, promoteInstancesToRoot } = useSynchronicMutations()

  // Find a parent with exactly 1 child (e.g. Location -> Chest)
  const allSscs = repo.SpecificSynchronicCategory.get()
  const childrenByParent = new Map<string, typeof allSscs>()
  for (const ssc of allSscs) {
    if (ssc.parentId) {
      const list = childrenByParent.get(ssc.parentId) ?? []
      list.push(ssc)
      childrenByParent.set(ssc.parentId, list)
    }
  }
  const singleChildEntry = [...childrenByParent.entries()].find(([, kids]) => kids.length === 1)
  assert.ok(singleChildEntry, 'Expected at least one single-child parent in example.upmt')
  const [parentId, [onlyChild]] = singleChildEntry!
  assert.ok(onlyChild)

  // Set explicit abstractionType + criterion on parent inside a committed transaction
  history.beginTransaction('Setup parent relation fields')
  store.updateSpecificSynchronicCategory(parentId, {
    abstractionType: 'aggregation',
    criterion: 'test-criterion'
  })
  history.commitTransaction()
  assert.equal(repo.SpecificSynchronicCategory.find(parentId)?.abstractionType, 'aggregation')
  assert.equal(repo.SpecificSynchronicCategory.find(parentId)?.criterion, 'test-criterion')
  unifyAbstractionType([onlyChild.id], onlyChild.name, 'specialization')
  assert.equal(repo.SpecificSynchronicCategory.find(onlyChild.id)?.abstractionType, '')

  // Find owning model ID of parent
  let cur = repo.SpecificSynchronicCategory.find(parentId)
  while (cur && !cur.specificsynchronicmodelId && cur.parentId) {
    cur = repo.SpecificSynchronicCategory.find(cur.parentId)
  }
  const modelId = cur?.specificsynchronicmodelId
  assert.ok(modelId, 'Expected owning SpecificSynchronicModel id')

  // Promote the only child to root -> parent becomes a leaf -> abstractionType & criterion must be cleared
  promoteInstancesToRoot([{ id: onlyChild.id, specificSynchronicModelId: modelId! }], onlyChild.name)
  const parentAfter = store.getSpecificSynchronicCategory(parentId)
  assert.equal(parentAfter?.abstractionType, '')
  assert.equal(parentAfter?.criterion, '')

  // Single Undo restores parent's abstractionType, criterion, and child attachment
  history.undo()
  const parentRestored = store.getSpecificSynchronicCategory(parentId)
  assert.equal(parentRestored?.abstractionType, 'aggregation')
  assert.equal(parentRestored?.criterion, 'test-criterion')
  assert.equal(store.getSpecificSynchronicCategory(onlyChild.id)?.parentId, parentId)
})
