// Must match the choices the backend accepts (app/main.py in the backend repo).
export const SECTIONS = [
  'Rice and flours',
  'Dals and pulses',
  'Spices',
  'Oils and liquids',
  'Dry groceries',
  'Produce',
  'Dairy and eggs',
  'Meat and fish',
]
export const UNITS = ['kg', 'g', 'L', 'ml', 'pieces']

// At or below this amount, in the item's own unit, an item is running low.
export const LOW = 1

export function filterItems(items, section, search, lowOnly = false) {
  const text = search.trim().toLowerCase()
  return items.filter(
    (item) =>
      (!section || item.section === section) &&
      (!lowOnly || (item.quantity && item.quantity <= LOW)) &&
      item.name.toLowerCase().includes(text),
  )
}

// "Old" is what was at home before the latest purchase.
// Rounded because 0.3 - 0.1 is not exactly 0.2 in JavaScript.
export function stock(quantity, added) {
  const round = (number) => Number(number.toFixed(3))
  return { old: round(quantity - added), added: round(added), total: round(quantity) }
}

export async function request(path, method = 'GET', body) {
  let response
  try {
    response = await fetch(`/api${path}`, {
      method,
      headers: body && { 'Content-Type': 'application/json' },
      body: body && JSON.stringify(body),
    })
  } catch {
    throw new Error('Cannot reach the server. Is the backend running?')
  }
  if (response.status === 204) return null
  const data = await response.json().catch(() => null)
  if (!response.ok) {
    throw new Error(
      typeof data?.detail === 'string'
        ? data.detail
        : response.status === 422
          ? 'Please check the name, section, quantity and unit.'
          : `Something went wrong on the server (${response.status}).`,
    )
  }
  return data
}
