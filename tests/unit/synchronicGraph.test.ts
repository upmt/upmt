/**
 * Approach 2 — Unit tests for `src/utils/synchronicGraph/layout.ts` & `edgeGeometry.ts`.
 */
import test from 'node:test'
import assert from 'node:assert/strict'
import { computeSynchronicLayout } from '../../src/utils/synchronicGraph/layout'
import { computeAllRelationGeometries } from '../../src/utils/synchronicGraph/edgeGeometry'
import type { SynchronicGraphData, SynchronicLayoutOptions } from '../../src/utils/synchronicGraph/types'

function sampleGraph (): SynchronicGraphData {
  return {
    title: 'Sample',
    isGeneric: false,
    rootIds: ['root'],
    nodes: [
      {
        id: 'root', name: 'Bodily feeling', fullName: 'Bodily feeling',
        color: '', abstractionType: 'aggregation', criterion: '', note: '',
        isRoot: true, descriptems: [], errors: [], instanceCount: 1
      },
      {
        id: 'loc', name: 'Location', fullName: 'Location',
        color: '', abstractionType: 'specialization', criterion: '', note: '',
        isRoot: false, descriptems: [], errors: [], instanceCount: 1
      },
      {
        id: 'chest', name: 'Chest', fullName: 'Chest',
        color: '', abstractionType: '', criterion: '', note: '',
        isRoot: false, descriptems: [], errors: [], instanceCount: 1
      }
    ],
    edges: [
      {
        id: 'e1', parentId: 'root', childId: 'loc',
        abstractionType: 'aggregation', isCycle: false, hasConflict: false
      },
      {
        id: 'e2', parentId: 'loc', childId: 'chest',
        abstractionType: 'specialization', isCycle: false, hasConflict: false
      }
    ]
  }
}

test('computeSynchronicLayout produces non-overlapping boxes in horizontal and vertical modes', () => {
  const data = sampleGraph()
  for (const orientation of ['horizontal', 'vertical'] as const) {
    const opts: SynchronicLayoutOptions = {
      orientation,
      notation: 'uml',
      descriptemsMode: 'none',
      shortenDescriptems: false,
      directEdgeStyle: 'straight',
      compact: true,
      mini: true,
      collapsedNodeIds: new Set()
    }
    const layout = computeSynchronicLayout(data, opts)
    assert.equal(layout.nodes.length, 3)
    assert.ok(layout.width > 0 && layout.height > 0)

    // Verify pairwise non-overlap of node bounding boxes
    for (let i = 0; i < layout.nodes.length; i++) {
      for (let j = i + 1; j < layout.nodes.length; j++) {
        const a = layout.nodes[i]!
        const b = layout.nodes[j]!
        const overlapX = a.x < b.x + b.width && a.x + a.width > b.x
        const overlapY = a.y < b.y + b.height && a.y + a.height > b.y
        assert.equal(overlapX && overlapY, false, `Nodes ${a.id} and ${b.id} overlap in ${orientation} mode`)
      }
    }
  }
})

test('computeAllRelationGeometries switches markers between UML and Historic notations', () => {
  const data = sampleGraph()
  const base: Omit<SynchronicLayoutOptions, 'notation'> = {
    orientation: 'horizontal',
    descriptemsMode: 'none',
    shortenDescriptems: false,
    directEdgeStyle: 'straight',
    compact: true,
    mini: true,
    collapsedNodeIds: new Set()
  }

  const umlOpts: SynchronicLayoutOptions = { ...base, notation: 'uml' }
  const umlRels = computeAllRelationGeometries(computeSynchronicLayout(data, umlOpts), umlOpts)
  const umlMarkers = umlRels.flatMap((r) => r.markers.map((m) => m.kind))
  assert.ok(umlMarkers.includes('hollow-diamond'), 'UML aggregation must render hollow-diamond')
  assert.ok(umlMarkers.includes('hollow-triangle'), 'UML specialization must render hollow-triangle')

  const histOpts: SynchronicLayoutOptions = { ...base, notation: 'historic' }
  const histRels = computeAllRelationGeometries(computeSynchronicLayout(data, histOpts), histOpts)
  const histMarkers = histRels.flatMap((r) => r.markers.map((m) => m.kind))
  assert.ok(histMarkers.includes('solid-triangle'), 'Historic specialization must render solid-triangle')
})
