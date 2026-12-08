/**
 * Approach 2 — Unit tests for `src/utils/diachronic/diachronicSynchronicMatrix.ts`.
 */
import test from 'node:test'
import assert from 'node:assert/strict'
import { buildGdcTree } from '../../src/utils/diachronic/gdcTree'
import {
  buildDefaultMatrixColumns,
  buildAllSyncRowMeta,
  computeMatrixLookup,
  computeFoldedCellInfo
} from '../../src/utils/diachronic/diachronicSynchronicMatrix'
import type {
  GdcNode,
  GenericSynchronicTreeNode,
  ParsedInterview,
  ParsedMoment
} from '../../src/utils/diachronic/types'

function makeMoment (
  id: string,
  interviewId: string,
  gdc: GdcNode | null,
  syncCategories: string[]
): ParsedMoment {
  return {
    id,
    name: id,
    color: '',
    isTransitional: false,
    childIndex: 0,
    interviewId,
    interviewName: interviewId,
    interviewShort: interviewId,
    participantName: '',
    descriptems: [],
    gdc,
    inheritedGdc: gdc,
    synchronicTree: [],
    synchronicCategoriesFlat: syncCategories.map((name, idx) => ({
      id: `ssc-${idx}`,
      name,
      abstractionType: '',
      path: syncCategories.slice(0, idx + 1),
      descriptems: []
    })),
    synchronicLeaves: syncCategories.slice(-1),
    children: []
  }
}

test('Matrix builds natural GDC columns and computes folded-row masked summaries accurately', () => {
  const { roots, map } = buildGdcTree([
    { id: 'g1', name: 'Tightness', color: '', parentId: null }
  ])

  const syncTree: GenericSynchronicTreeNode[] = [
    {
      name: 'Bodily feeling',
      color: '',
      abstractionType: 'aggregation',
      children: [
        {
          name: 'Location',
          color: '',
          abstractionType: 'specialization',
          children: [
            {
              name: 'Chest',
              color: '',
              abstractionType: '',
              children: []
            }
          ]
        }
      ]
    }
  ]

  const m1 = makeMoment('m1', 'i1', map['g1'] ?? null, ['Bodily feeling', 'Location', 'Chest'])
  const interviews: ParsedInterview[] = [
    {
      interview: {
        id: 'i1', name: 'I1', label: 'I1', shortLabel: 'I1',
        participantName: '', date: '', color: '', isActive: true
      },
      macroMoment: { id: 'root1', name: 'Root', descriptems: [] },
      sequenceMoments: [m1],
      allMomentsFlat: [m1]
    }
  ]

  const columns = buildDefaultMatrixColumns(roots, map, interviews, 1, 'Model', '(direct)')
  const g1Col = columns.find((c) => c.gdcId === 'g1')
  assert.ok(g1Col, 'Column for g1 must exist')

  const { rows: allSyncRows } = buildAllSyncRowMeta(syncTree)
  const lookup = computeMatrixLookup(allSyncRows, columns, interviews, map, true)
  const bodilyRow = allSyncRows.find((r) => r.name === 'Bodily feeling')
  assert.ok(bodilyRow, 'Bodily feeling row meta must exist')

  // Folding "Bodily feeling" should surface its hidden active leaf ("Chest")
  const folded = computeFoldedCellInfo(bodilyRow, g1Col.colKey, lookup)
  assert.equal(folded.activeLeavesCount, 1)
  assert.equal(folded.hiddenLeafOccurrences, 1)
  assert.ok(folded.summaryNames.includes('Chest'))
})
