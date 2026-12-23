import { expect, test } from 'vitest'
import { filterItems } from './items'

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
