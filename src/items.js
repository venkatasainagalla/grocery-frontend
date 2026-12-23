// Must match the choices the backend accepts (app/main.py in the backend repo).
export const SECTIONS = [
  'Dry groceries',
  'Oils and liquids',
  'Produce',
  'Meat and fish',
  'Dairy and eggs',
]
export const UNITS = ['kg', 'g', 'L', 'ml', 'pieces']

export function filterItems(items, section, search) {
  const text = search.trim().toLowerCase()
  return items.filter(
    (item) =>
      (!section || item.section === section) &&
      item.name.toLowerCase().includes(text),
  )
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
          ? 'Please check the name, section and unit.'
          : `Something went wrong on the server (${response.status}).`,
    )
  }
  return data
}
