import test from 'node:test'
import assert from 'node:assert/strict'
import { paginateDishes } from './menuPagination.js'
import { menu } from './menu.js'

test('menu sheets hold at most five dishes and avoid orphan pages', () => {
  for (const count of [0, 1, 3, 5, 6, 8, 10, 11, 16]) {
    const items = Array.from({ length: count }, (_, i) => i)
    const pages = paginateDishes(items)
    assert.deepEqual(pages.flat(), items)
    assert.ok(pages.every(p => p.length <= 5))
    if (count > 5) assert.ok(pages.every(p => p.length >= 3))
    if (pages.length) assert.ok(Math.max(...pages.map(p => p.length)) - Math.min(...pages.map(p => p.length)) <= 2)
  }
  for (const group of menu) assert.deepEqual(paginateDishes(group.items).flat(), group.items)
  assert.deepEqual(paginateDishes(Array(8).fill(0)).map(p => p.length), [5, 3])
  assert.deepEqual(paginateDishes(Array(11).fill(0)).map(p => p.length), [5, 3, 3])
})
