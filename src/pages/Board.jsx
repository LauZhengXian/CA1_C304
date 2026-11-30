import React, { useState } from 'react'
import { rooms, statuses } from '../data'
import ItemCard from '../ItemCard'

export default function Board({ items, updateStatus }) {
  const [room, setRoom] = useState('')
  const [status, setStatus] = useState('')
  const visible = items.filter(item => (!room || item.room === room) && (!status || item.status === status))

  return <>
    <h1>Rooms board</h1>
    <div className="filters">
      <label>Room<select value={room} onChange={e => setRoom(e.target.value)}>
        <option value="">All rooms</option>{rooms.map(r => <option key={r}>{r}</option>)}
      </select></label>
      <label>Status<select value={status} onChange={e => setStatus(e.target.value)}>
        <option value="">All statuses</option>{statuses.map(s => <option key={s}>{s}</option>)}
      </select></label>
    </div>
    {!visible.length && <p>No items match these filters. <button onClick={() => { setRoom(''); setStatus('') }}>Clear filters</button></p>}
    <div className="cards">{visible.map(item =>
      <ItemCard key={item.id} item={item}>
        {item.status === 'Ready to check' && <small>Awaiting homeowner inspection</small>}
        {!['Ready to check', 'Verified'].includes(item.status) &&
          <label>Update progress<select value={item.status} onChange={e => updateStatus(item.id, e.target.value)}>
            {statuses.filter(s => s !== 'Verified').map(s => <option key={s}>{s}</option>)}
          </select></label>}
      </ItemCard>
    )}</div>
  </>
}
