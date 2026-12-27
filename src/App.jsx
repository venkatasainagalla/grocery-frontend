import { Autocomplete } from '@base-ui/react/autocomplete'
import { Select } from '@base-ui/react/select'
import { Bean, Carrot, Check, ChevronDown, Droplets, Fish, Flame, Milk, Package, Pencil, Plus, Search, Trash2, Wheat, X } from 'lucide-react'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { CATALOG } from './catalog'
import { SECTIONS, UNITS, filterItems, request, stock } from './items'

const EMPTY = { name: '', section: SECTIONS[0], quantity: '', unit: UNITS[0] }

const LOOK = {
  'Rice and flours': { Icon: Wheat, hue: 75 },
  'Dals and pulses': { Icon: Bean, hue: 50 },
  Spices: { Icon: Flame, hue: 30 },
  'Oils and liquids': { Icon: Droplets, hue: 105 },
  'Dry groceries': { Icon: Package, hue: 300 },
  Produce: { Icon: Carrot, hue: 145 },
  'Dairy and eggs': { Icon: Milk, hue: 240 },
  'Meat and fish': { Icon: Fish, hue: 5 },
}

const SPRING = { type: 'spring', duration: 0.35, bounce: 0.1 }
const EASE_OUT = [0.23, 1, 0.32, 1]
const APPEAR = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, transition: { duration: 0.12 } },
}

function SectionIcon({ name }) {
  const { Icon, hue } = LOOK[name]
  return <span className="tile" style={{ '--hue': hue }}><Icon aria-hidden="true" /></span>
}

function Stock({ quantity, added, unit }) {
  const { old, added: bought, total } = stock(quantity, added)
  return (
    <span className="stock">
      <span>Old <b>{old}</b></span>
      <span>New <b>{bought}</b></span>
      <span>Total <b>{total} {unit}</b></span>
    </span>
  )
}

export default function App() {
  const [items, setItems] = useState(null)
  const [form, setForm] = useState(EMPTY)
  const [section, setSection] = useState('')
  const [search, setSearch] = useState('')
  const [lowOnly, setLowOnly] = useState(false)
  const [error, setError] = useState('')
  const [deleting, setDeleting] = useState(null)
  const nameInput = useRef(null)
  const dialog = useRef(null)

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
      await change?.()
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
    const { id, name, section, unit } = form
    const quantity = Number(form.quantity)
    const saved = await run(() => {
      if (existing) return request(`/items/${existing.id}/purchases`, 'POST', { quantity })
      if (!id) return request('/items', 'POST', { name, section, unit, quantity })
      // Sent only when changed, so renaming cannot undo a purchase made on another phone.
      const before = items.find((item) => item.id === id)?.quantity
      return request(`/items/${id}`, 'PUT', { name, section, unit, quantity: quantity === before ? undefined : quantity })
    })
    if (saved) setForm({ ...EMPTY, section, unit })
  }

  function askToDelete(item) {
    setDeleting(item)
    // The browser keeps the last answer, so Escape would otherwise repeat it.
    dialog.current.returnValue = ''
    dialog.current.showModal()
  }

  async function onDialogClose() {
    if (dialog.current.returnValue !== 'delete') return
    const deleted = await run(() => request(`/items/${deleting.id}`, 'DELETE'))
    if (deleted && form.id === deleting.id) setForm(EMPTY)
  }

  const change = (event) =>
    setForm({ ...form, [event.target.name]: event.target.value })

  // An item picked from the old section's list does not belong to the new one.
  function changeSection(next) {
    const picked = !form.id && CATALOG[form.section].some((group) => group.items.includes(form.name))
    setForm({ ...form, section: next, name: picked ? '' : form.name })
  }

  // Adding something already on the list means more of it was bought.
  const existing = !form.id && items?.find(
    (item) => item.name.toLowerCase() === form.name.trim().toLowerCase(),
  )
  const unit = existing ? existing.unit : form.unit

  const shown = filterItems(items ?? [], section, search, lowOnly)
  const tabs = SECTIONS.filter(
    (name) => name === section || items?.some((item) => item.section === name),
  )

  return (
    <MotionConfig reducedMotion="user" transition={SPRING}>
      <main>
        <div className="side">
          <h1>Home groceries</h1>

          <form className="panel" onSubmit={submit}>
            <h2>{form.id ? 'Edit item' : 'Add an item'}</h2>
            <Select.Root items={SECTIONS} value={form.section} onValueChange={changeSection}>
              <div className="field">
                <Select.Label>Section</Select.Label>
                <Select.Trigger className="picker">
                  <SectionIcon name={form.section} />
                  <Select.Value />
                  <Select.Icon className="chevron"><ChevronDown aria-hidden="true" /></Select.Icon>
                </Select.Trigger>
              </div>
              <Select.Portal>
                <Select.Positioner className="positioner" sideOffset={6} alignItemWithTrigger={false}>
                  <Select.Popup className="popup">
                    <Select.List className="options">
                      {SECTIONS.map((name) => (
                        <Select.Item key={name} value={name} className="option">
                          <SectionIcon name={name} />
                          <Select.ItemText>{name}</Select.ItemText>
                          <Select.ItemIndicator className="chevron"><Check aria-hidden="true" /></Select.ItemIndicator>
                        </Select.Item>
                      ))}
                    </Select.List>
                  </Select.Popup>
                </Select.Positioner>
              </Select.Portal>
            </Select.Root>

            <Autocomplete.Root items={CATALOG[form.section]} value={form.name} onValueChange={(name) => setForm({ ...form, name })} openOnInputClick>
              <div className="field">
                <label htmlFor="item-name">Item</label>
                <Autocomplete.InputGroup className="combo">
                  <Autocomplete.Input id="item-name" ref={nameInput} maxLength={100} placeholder="Choose or search" required />
                  <Autocomplete.Trigger className="icon" aria-label="Show items"><ChevronDown aria-hidden="true" /></Autocomplete.Trigger>
                </Autocomplete.InputGroup>
              </div>
              <Autocomplete.Portal>
                <Autocomplete.Positioner className="positioner" sideOffset={6}>
                  <Autocomplete.Popup className="popup">
                    <Autocomplete.Empty>
                      <p className="no-match">Not in this list. You can still add “{form.name.trim()}”.</p>
                    </Autocomplete.Empty>
                    <Autocomplete.List className="options">
                      {(group) => (
                        <Autocomplete.Group key={group.value} items={group.items}>
                          <Autocomplete.GroupLabel className="group">{group.value}</Autocomplete.GroupLabel>
                          <Autocomplete.Collection>
                            {(name) => <Autocomplete.Item key={name} value={name} className="option">{name}</Autocomplete.Item>}
                          </Autocomplete.Collection>
                        </Autocomplete.Group>
                      )}
                    </Autocomplete.List>
                  </Autocomplete.Popup>
                </Autocomplete.Positioner>
              </Autocomplete.Portal>
            </Autocomplete.Root>

            <div className="field">
              <label htmlFor="quantity">{form.id ? 'Total at home' : 'Quantity bought'}</label>
              <div className="combo">
                <input id="quantity" name="quantity" type="number" inputMode="decimal" step="any" min={form.id ? 0 : 0.001} max={100000} value={form.quantity} onChange={change} required />
                <span className="suffix">{unit}</span>
              </div>
            </div>

            {existing && (
              <motion.div className="bought" role="status" {...APPEAR}>
                <p>{existing.name} is already on your list. This adds to it.</p>
                <Stock quantity={existing.quantity + Number(form.quantity)} added={Number(form.quantity)} unit={unit} />
              </motion.div>
            )}

            {!existing && <fieldset>
              <legend>Unit</legend>
              <div className="units">
                {UNITS.map((name) => (
                  <label key={name}>
                    <input type="radio" name="unit" value={name} checked={form.unit === name} onChange={change} />
                    {form.unit === name && <motion.span layoutId="unit" className="thumb" />}
                    <span>{name}</span>
                  </label>
                ))}
              </div>
            </fieldset>}

            <div className="actions">
              <button className="primary">
                {!form.id && <Plus aria-hidden="true" />}
                {form.id ? 'Save changes' : existing ? 'Add to stock' : 'Add item'}
              </button>
              {form.id && (
                <button type="button" className="quiet" onClick={() => setForm(EMPTY)}>Cancel</button>
              )}
            </div>
          </form>
        </div>

        <div className="content">
          <div className="search">
            <Search aria-hidden="true" />
            <input type="search" aria-label="Search items" placeholder="Search items" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>

          <motion.div layoutScroll className="tabs" role="group" aria-label="Show section">
            {['', ...tabs].map((name) => (
              <button key={name} aria-pressed={section === name} onClick={() => setSection(name)}>
                {section === name && <motion.span layoutId="tab" className="thumb" />}
                <span>{name || 'All'}</span>
                {items && <span className="count">{filterItems(items, name, '').length}</span>}
              </button>
            ))}
            <button aria-pressed={lowOnly} onClick={() => setLowOnly(!lowOnly)}>
              {lowOnly && <span className="thumb" />}
              <span>Running low</span>
            </button>
          </motion.div>

          {items === null && !error && (
            <div className="skeleton" role="status" aria-label="Loading">
              <i /><i /><i /><i />
            </div>
          )}
          {items === null && error && (
            <div className="empty">
              <h2>Your groceries did not load</h2>
              <button className="quiet" onClick={() => run()}>Try again</button>
            </div>
          )}
          {items?.length === 0 && (
            <motion.div className="empty" {...APPEAR}>
              <div className="tiles">{SECTIONS.map((name) => <SectionIcon key={name} name={name} />)}</div>
              <h2>Nothing here yet</h2>
              <p>Add your first item and it will show up here.</p>
            </motion.div>
          )}
          {items?.length > 0 && shown.length === 0 && (
            <div className="empty">
              <h2>No items match</h2>
              <button className="quiet" onClick={() => { setSearch(''); setSection(''); setLowOnly(false) }}>Show all items</button>
            </div>
          )}

          <div className="sections">
            <AnimatePresence mode="popLayout">
              {SECTIONS.map((name, index) => {
                const inSection = shown.filter((item) => item.section === name)
                return inSection.length > 0 && (
                  <motion.section
                    key={name}
                    layout="position"
                    {...APPEAR}
                    transition={{ ...SPRING, opacity: { duration: 0.25, ease: EASE_OUT, delay: index * 0.04 } }}
                  >
                    <h2><SectionIcon name={name} />{name}</h2>
                    <ul>
                      <AnimatePresence mode="popLayout" initial={false}>
                        {inSection.map((item) => (
                          <motion.li key={item.id} layout="position" {...APPEAR} className={form.id === item.id ? 'editing' : undefined}>
                            <div className="item">
                              <span className="name">{item.name}</span>
                              <Stock quantity={item.quantity} added={item.last_added} unit={item.unit} />
                            </div>
                            <button className="icon" aria-label={`Edit ${item.name}`} onClick={() => edit(item)}><Pencil aria-hidden="true" /></button>
                            <button className="icon remove" aria-label={`Delete ${item.name}`} onClick={() => askToDelete(item)}><Trash2 aria-hidden="true" /></button>
                          </motion.li>
                        ))}
                      </AnimatePresence>
                    </ul>
                  </motion.section>
                )
              })}
            </AnimatePresence>
          </div>
        </div>
      </main>

      {/* At the top, because a phone keyboard would cover the bottom. */}
      <div role="alert" className="alert">
        <AnimatePresence>
          {error && (
            <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }}>
              <p>{error}</p>
              {items && <button className="icon" aria-label="Dismiss" onClick={() => setError('')}><X aria-hidden="true" /></button>}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <dialog ref={dialog} closedby="any" aria-labelledby="delete-title" onClose={onDialogClose}>
        <form method="dialog">
          <h2 id="delete-title">Delete {deleting?.name}?</h2>
          <p>This removes it from the list for everyone at home.</p>
          <div className="actions">
            <button className="quiet">Cancel</button>
            <button className="danger" value="delete">Delete</button>
          </div>
        </form>
      </dialog>
    </MotionConfig>
  )
}
