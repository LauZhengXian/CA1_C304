import { useState } from 'react'
import { rooms, itemTypes, priorities, trades } from '../data'
import { todayString } from '../utils'

// Used for both "log a new item" and "edit an existing item".
export default function LogItem({ editing, onAdd, onSave }) {
  const [fields, setFields] = useState({
    type: editing?.type || 'Defect',
    room: editing?.room || '',
    title: editing?.title || '',
    trade: editing?.trade || '',
    priority: editing?.priority || 'Medium',
    dueDate: editing?.dueDate || '',
    notes: editing?.notes || ''
  })
  const [errors, setErrors] = useState({})

  function change(event) {
    const { name, value } = event.target
    setFields(previous => ({ ...previous, [name]: value }))
    setErrors(previous => ({ ...previous, [name]: '' }))
  }

  function validate() {
    const next = {}
    const title = fields.title.trim()
    if (!fields.room) next.room = 'Choose a room.'
    if (!title) next.title = 'Enter an item title.'
    else if (title.length < 3) next.title = 'Title needs at least 3 characters.'
    else if (title.length > 80) next.title = 'Keep the title under 80 characters.'
    if (!fields.trade.trim()) next.trade = 'Enter the responsible trade.'
    if (!editing && fields.dueDate && fields.dueDate < todayString()) next.dueDate = 'Pick today or a later date.'
    if (fields.notes.length > 300) next.notes = 'Notes can be up to 300 characters.'
    return next
  }

  function submit(event) {
    event.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      document.getElementById(Object.keys(nextErrors)[0])?.focus()
      return
    }
    const clean = { ...fields, title: fields.title.trim(), trade: fields.trade.trim(), notes: fields.notes.trim() }
    if (editing) onSave(editing.id, clean)
    else onAdd(clean)
  }

  const a11y = name => ({ id: name, name, 'aria-invalid': errors[name] ? 'true' : 'false', 'aria-describedby': errors[name] ? name + '-error' : undefined })
  const error = name => errors[name] && <small className="error" id={name + '-error'}>{errors[name]}</small>

  return <>
    <h1>{editing ? 'Edit item' : 'Log item'}</h1>
    <p className="lead">{editing ? 'Update the details below, then save.' : 'Record a defect to fix or a milestone to track. Room, title and responsible trade are required.'}</p>
    <form onSubmit={submit} noValidate>
      <div className="row">
        <label>Item type<select {...a11y('type')} value={fields.type} onChange={change}>{itemTypes.map(t => <option key={t}>{t}</option>)}</select></label>
        <label>Priority<select {...a11y('priority')} value={fields.priority} onChange={change}>{priorities.map(p => <option key={p}>{p}</option>)}</select></label>
      </div>
      <label>Room<select {...a11y('room')} value={fields.room} onChange={change}><option value="">Choose a room</option>{rooms.map(r => <option key={r}>{r}</option>)}</select>{error('room')}</label>
      <label>Item title<input {...a11y('title')} value={fields.title} onChange={change} />{error('title')}</label>
      <div className="row">
        <label>Responsible trade<input {...a11y('trade')} list="trade-options" placeholder="e.g. Carpentry" value={fields.trade} onChange={change} />{error('trade')}</label>
        <label>Due date (optional)<input {...a11y('dueDate')} type="date" value={fields.dueDate} onChange={change} />{error('dueDate')}</label>
      </div>
      <datalist id="trade-options">{trades.map(t => <option key={t} value={t} />)}</datalist>
      <label>Notes (optional)<textarea {...a11y('notes')} value={fields.notes} onChange={change} />
        <small className="hint">{fields.notes.length}/300</small>{error('notes')}</label>
      <button>{editing ? 'Save changes' : 'Add item'}</button>
    </form>
  </>
}
