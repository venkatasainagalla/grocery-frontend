import { useEffect, useRef, useState } from 'react'
import { SECTIONS, UNITS, filterItems, request } from './items'

const EMPTY = { name: '', section: SECTIONS[0], unit: UNITS[0] }

export default function App() {
  const [items, setItems] = useState(null)
  const [form, setForm] = useState(EMPTY)
  const [section, setSection] = useState('')
  const [search, setSearch] = useState('')
  const [error, setError] = useState('')
  const nameInput = useRef(null)

  // Focusing also scrolls the form into view when the item is far down the list.
  function edit(item) {
    setForm(item)
    nameInput.current.focus()
  }

  async function load() {
    setItems(await request('/items'))
  }

  // Runs a change, reloads the list, and shows any problem to the user.
  async function run(change) {
    setError('')
    try {
      await change()
      await load()
      return true
    } catch (problem) {
      setError(problem.message)
      return false
    }
  }

  useEffect(() => {
    request('/items')
      .then(setItems)
      .catch((problem) => setError(problem.message))
  }, [])

  async function submit(event) {
    event.preventDefault()
    const { id, ...item } = form
    const saved = await run(() =>
      id ? request(`/items/${id}`, 'PUT', item) : request('/items', 'POST', item),
    )
    if (saved) setForm({ ...EMPTY, section: item.section, unit: item.unit })
  }

  async function remove(item) {
    if (!window.confirm(`Delete ${item.name}?`)) return
    const deleted = await run(() => request(`/items/${item.id}`, 'DELETE'))
    if (deleted && form.id === item.id) setForm(EMPTY)
  }

  const change = (event) =>
    setForm({ ...form, [event.target.name]: event.target.value })

  const shown = filterItems(items ?? [], section, search)

  return (
    <main>
      <h1>Home groceries</h1>

      <form onSubmit={submit}>
        <h2>{form.id ? 'Edit item' : 'Add an item'}</h2>
        <label>
          Name
          <input ref={nameInput} name="name" value={form.name} onChange={change} maxLength={100} required />
        </label>
        <label>
          Section
          <select name="section" value={form.section} onChange={change}>
            {SECTIONS.map((name) => <option key={name}>{name}</option>)}
          </select>
        </label>
        <label>
          Unit
          <select name="unit" value={form.unit} onChange={change}>
            {UNITS.map((name) => <option key={name}>{name}</option>)}
          </select>
        </label>
        <div className="actions">
          <button className="primary">{form.id ? 'Save' : 'Add'}</button>
          {form.id && (
            <button type="button" onClick={() => setForm(EMPTY)}>Cancel</button>
          )}
        </div>
      </form>

      <p role="alert" className="error">{error}</p>

      <div className="filters">
        <label>
          Search
          <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} />
        </label>
        <label>
          Show
          <select value={section} onChange={(e) => setSection(e.target.value)}>
            <option value="">All sections</option>
            {SECTIONS.map((name) => <option key={name}>{name}</option>)}
          </select>
        </label>
      </div>

      {items === null && !error && <p>Loading…</p>}
      {items?.length === 0 && <p>Nothing here yet. Add your first item above.</p>}
      {items?.length > 0 && shown.length === 0 && <p>No items match.</p>}

      {SECTIONS.map((name) => {
        const inSection = shown.filter((item) => item.section === name)
        return inSection.length > 0 && (
          <section key={name}>
            <h2>{name}</h2>
            <ul>
              {inSection.map((item) => (
                <li key={item.id}>
                  <span>{item.name} <small>{item.unit}</small></span>
                  <button aria-label={`Edit ${item.name}`} onClick={() => edit(item)}>Edit</button>
                  <button aria-label={`Delete ${item.name}`} onClick={() => remove(item)}>Delete</button>
                </li>
              ))}
            </ul>
          </section>
        )
      })}
    </main>
  )
}
