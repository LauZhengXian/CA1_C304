import React, { useState } from 'react'
import { rooms } from '../data'

export default function LogItem({ addItem }) {
  const [fields, setFields] = useState({ type: 'Defect', room: '', title: '', trade: '', notes: '' })
  const [errors, setErrors] = useState({})

  function change(event) {
    const { name, value } = event.target
    setFields(previous => ({ ...previous, [name]: value }))
    setErrors(previous => ({ ...previous, [name]: '' }))
  }

  function submit(event) {
    event.preventDefault()
    const nextErrors = {}
    if (!fields.room) nextErrors.room = 'Choose a room.'
    if (!fields.title.trim()) nextErrors.title = 'Enter an item title.'
    if (!fields.trade.trim()) nextErrors.trade = 'Enter the responsible trade.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length === 0) {
      addItem({ ...fields, title: fields.title.trim(), trade: fields.trade.trim(), notes: fields.notes.trim() })
    }
  }

  return <><h1>Log item</h1><form onSubmit={submit}>
    <label>Item type<select name="type" value={fields.type} onChange={change}><option>Defect</option><option>Milestone</option></select></label>
    <label>Room<select name="room" value={fields.room} onChange={change}><option value="">Choose a room</option>{rooms.map(r => <option key={r}>{r}</option>)}</select><small className="error">{errors.room}</small></label>
    <label>Item title<input name="title" value={fields.title} onChange={change} /><small className="error">{errors.title}</small></label>
    <label>Responsible trade<input name="trade" placeholder="e.g. Carpentry" value={fields.trade} onChange={change} /><small className="error">{errors.trade}</small></label>
    <label>Notes (optional)<textarea name="notes" value={fields.notes} onChange={change} /></label>
    <button>Add item</button>
  </form></>
}
