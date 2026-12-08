/**
 * Approach 2 — Unit tests for `src/utils/diachronic/transitionGraph.ts`.
 */
import test from 'node:test'
import assert from 'node:assert/strict'
import { buildGdcTree } from '../../src/utils/diachronic/gdcTree'
import { computeTransitionGraph } from '../../src/utils/diachronic/transitionGraph'
import type { GdcNode, ParsedInterview, ParsedMoment } from '../../src/utils/diachronic/types'

function makeMoment (id: string, interviewId: string, gdc: GdcNode | null, idx: number): ParsedMoment {
  return {
    id,
    name: id,
    color: '',
    isTransitional: false,
    childIndex: idx,
    interviewId,
    interviewName: interviewId,
    interviewShort: interviewId,
    participantName: '',
    descriptems: [],
    gdc,
    inheritedGdc: gdc,
    synchronicTree: [],
    synchronicCategoriesFlat: [],
    synchronicLeaves: [],
    children: []
  }
}

test('computeTransitionGraph computes conditional probabilities summing to 1 and skips unassigned gaps', () => {
  const { map, preOrderIndex } = buildGdcTree([
    { id: 'A', name: 'Phase A', color: '', parentId: null },
    { id: 'B', name: 'Phase B', color: '', parentId: null },
    { id: 'C', name: 'Phase C', color: '', parentId: null }
  ])

  const i1Moments = [
    makeMoment('m1', 'i1', map['A'] ?? null, 0),
    makeMoment('mUnassigned', 'i1', null, 1), // skipped unassigned moment
    makeMoment('m2', 'i1', map['B'] ?? null, 2)
  ]
  const i2Moments = [
    makeMoment('m3', 'i2', map['A'] ?? null, 0),
    makeMoment('m4', 'i2', map['C'] ?? null, 1)
  ]

  const interviews: ParsedInterview[] = [
    {
      interview: {
        id: 'i1', name: 'I1', label: 'I1', shortLabel: 'I1',
        participantName: '', date: '', color: '', isActive: true
      },
      macroMoment: { id: 'root1', name: 'Root', descriptems: [] },
      sequenceMoments: i1Moments,
      allMomentsFlat: i1Moments
    },
    {
      interview: {
        id: 'i2', name: 'I2', label: 'I2', shortLabel: 'I2',
        participantName: '', date: '', color: '', isActive: true
      },
      macroMoment: { id: 'root2', name: 'Root', descriptems: [] },
      sequenceMoments: i2Moments,
      allMomentsFlat: i2Moments
    }
  ]

  const graph = computeTransitionGraph(interviews, [], map, preOrderIndex, {
    directSuffix: '(direct)',
    rootFolderLabel: 'Model'
  })
  const edgesFromA = graph.edges.filter((e) => e.sourceId === 'A')
  assert.equal(edgesFromA.length, 2)

  const probSum = edgesFromA.reduce((acc, e) => acc + e.probabilityPct, 0)
  assert.equal(probSum, 100, `Expected outgoing probabilities to sum to 100%, got ${probSum}`)

  const edgeAB = edgesFromA.find((e) => e.targetId === 'B')
  assert.equal(edgeAB?.count, 1)
  assert.equal(edgeAB?.uncategorizedMoments.length, 1)
})
