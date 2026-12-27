import { expect, test } from 'vitest'
import { CATALOG } from './catalog'
import { SECTIONS, filterItems, stock } from './items'

const rice = { id: 1, name: 'Basmati Rice', section: 'Dry groceries' }
const oil = { id: 2, name: 'Rice bran oil', section: 'Oils and liquids' }
const items = [rice, oil]

test('shows everything when nothing is chosen', () => {
  expect(filterItems(items, '', '')).toEqual(items)
})

test('filters by section', () => {
  expect(filterItems(items, 'Dry groceries', '')).toEqual([rice])
})

test('search ignores case and surrounding spaces', () => {
  expect(filterItems(items, '', ' RICE ')).toEqual(items)
})

test('section and search work together', () => {
  expect(filterItems(items, 'Oils and liquids', 'basmati')).toEqual([])
})

test('running low shows only items with little left', () => {
  const low = { ...rice, quantity: 0.5 }
  const plenty = { ...oil, quantity: 5 }
  expect(filterItems([low, plenty], '', '', true)).toEqual([low])
})

test('stock splits the total into old and new', () => {
  expect(stock(15, 10)).toEqual({ old: 5, added: 10, total: 15 })
  expect(stock(0.3, 0.1)).toEqual({ old: 0.2, added: 0.1, total: 0.3 })
})

test('every section has suggestions', () => {
  expect(Object.keys(CATALOG)).toEqual(SECTIONS)
})

// The backend refuses a name that is already used, in any section.
test('no suggestion appears twice', () => {
  const names = Object.values(CATALOG).flat().flatMap((group) => group.items).map((name) => name.toLowerCase())
  expect(names.filter((name, index) => names.indexOf(name) !== index)).toEqual([])
})
