/**
 * Approach 2 — Unit tests for `src/utils/diachronic/sequenceAlignment.ts`.
 */
import test from 'node:test'
import assert from 'node:assert/strict'
import { buildGdcTree } from '../../src/utils/diachronic/gdcTree'
import {
  computeSequenceAlignment,
  momentMatchesPivot
} from '../../src/utils/diachronic/sequenceAlignment'
import type { GdcNode, ParsedInterview, ParsedMoment } from '../../src/utils/diachronic/types'

function makeMoment (
  id: string,
  interviewId: string,
  name: string,
  gdc: GdcNode | null,
  childIndex: number
): ParsedMoment {
  return {
    id,
    name,
    color: '',
    isTransitional: false,
    childIndex,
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

test('computeSequenceAlignment sorts pivot-matching interviews first and aligns Δt = 0 on pivot', () => {
  const { roots, map } = buildGdcTree([
    { id: 'g1', name: 'Tightness', color: '', parentId: null },
    { id: 'g2', name: 'Auditory', color: '', parentId: null },
    { id: 'g2sub', name: 'Bird song', color: '', parentId: 'g2' }
  ])

  const i1Moments = [makeMoment('m1', 'i1', 'M1', map['g1'] ?? null, 0)]
  const i2Moments = [
    makeMoment('m2a', 'i2', 'M2a', map['g1'] ?? null, 0),
    makeMoment('m2b', 'i2', 'M2b', map['g2sub'] ?? null, 1)
  ]

  const interviews: ParsedInterview[] = [
    {
      interview: {
        id: 'i1', name: 'Interview without pivot', label: 'Interview without pivot',
        shortLabel: 'I1', participantName: 'A', date: '', color: '', isActive: true
      },
      macroMoment: { id: 'root1', name: 'Root', descriptems: [] },
      sequenceMoments: i1Moments,
      allMomentsFlat: i1Moments
    },
    {
      interview: {
        id: 'i2', name: 'Interview with descendant pivot', label: 'Interview with descendant pivot',
        shortLabel: 'I2', participantName: 'B', date: '', color: '', isActive: true
      },
      macroMoment: { id: 'root2', name: 'Root', descriptems: [] },
      sequenceMoments: i2Moments,
      allMomentsFlat: i2Moments
    }
  ]

  assert.equal(momentMatchesPivot(i2Moments[1]!, 'g2', map), true)

  const result = computeSequenceAlignment(interviews, 'g2', {}, roots, map)
  // AGENTS.md §5.1: pivot-matching interview must appear first even though it was second in raw order
  assert.equal(result.tracks[0]?.interview.id, 'i2')
  assert.equal(result.tracks[0]?.hasPivot, true)
  assert.equal(result.tracks[1]?.interview.id, 'i1')
  assert.equal(result.tracks[1]?.hasPivot, false)

  // Pivot moment sits at relative Δt = 0
  const pivotSlot = result.tracks[0]?.slots.find((s) => s.relIndex === 0)
  assert.equal(pivotSlot?.slotType, 'moment')
  assert.equal(pivotSlot?.moment?.id, 'm2b')
  assert.equal(pivotSlot?.isPivotMatch, true)
})
