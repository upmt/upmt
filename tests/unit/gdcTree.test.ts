/**
 * Approach 2 — Unit tests for `src/utils/diachronic/gdcTree.ts`.
 */
import test from 'node:test'
import assert from 'node:assert/strict'
import {
  buildGdcTree,
  getGdcDescendantIds,
  getGdcAncestorChain,
  getGdcVisualMeta,
  truncateText
} from '../../src/utils/diachronic/gdcTree'

test('buildGdcTree computes depths, pre-order indices, and ancestor/descendant chains', () => {
  const { roots, map } = buildGdcTree([
    { id: 'rootA', name: 'Phase A', color: '#fde68a', parentId: null },
    { id: 'childA1', name: 'Sub A1', color: '', parentId: 'rootA' },
    { id: 'leafA1a', name: 'Leaf A1a', color: '#bfdbfe', parentId: 'childA1' },
    { id: 'rootB', name: 'Phase B', color: '', parentId: null }
  ])

  assert.equal(roots.length, 2)
  assert.equal(map['rootA']?.depth, 1)
  assert.equal(map['childA1']?.depth, 2)
  assert.equal(map['leafA1a']?.depth, 3)
  assert.equal(map['rootB']?.depth, 1)

  const descendants = getGdcDescendantIds('rootA', map)
  assert.deepEqual([...descendants].sort(), ['childA1', 'leafA1a', 'rootA'])

  const chain = getGdcAncestorChain('leafA1a', map).map((n) => n.id)
  assert.deepEqual(chain, ['rootA', 'childA1', 'leafA1a'])
})

test('getGdcVisualMeta uses explicit color when set and neutral styling when unset', () => {
  const { map } = buildGdcTree([
    { id: 'colored', name: 'Colored', color: '#fde68a', parentId: null },
    { id: 'plain', name: 'Plain', color: '', parentId: null }
  ])

  const coloredMeta = getGdcVisualMeta('colored', map)
  const plainMeta = getGdcVisualMeta('plain', map)
  assert.notEqual(coloredMeta.bg, plainMeta.bg)
  assert.ok(coloredMeta.bg.startsWith('rgb(') || coloredMeta.bg.startsWith('#'))
  assert.ok(plainMeta.bg.length > 0)
})

test('truncateText preserves short strings and adds ellipsis to long strings', () => {
  assert.equal(truncateText('Short', 20), 'Short')
  const truncated = truncateText('A very long phenolic description that exceeds the limit', 20)
  assert.ok(truncated.length <= 20)
  assert.ok(truncated.endsWith('…'))
})
