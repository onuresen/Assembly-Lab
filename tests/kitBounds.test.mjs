import test from 'node:test'
import assert from 'node:assert/strict'
import { kitBounds } from '../src/utils/kitBounds.js'

test('kit bounds cover every part box', () => {
  const b = kitBounds([{ pos: [0, 0, 0], size: [2, 2, 2] }, { pos: [10, 1, 0], size: [2, 4, 2] }])
  assert.deepEqual(b, { pos: [5, 1, 0], size: [12, 4, 2] })
})

test('kit bounds accept the legacy position field and skip parts without one', () => {
  assert.deepEqual(kitBounds([{ position: [1, 1, 1], size: [2, 2, 2] }, { id: 'no position' }]), { pos: [1, 1, 1], size: [2, 2, 2] })
  assert.equal(kitBounds([]), null)
})
