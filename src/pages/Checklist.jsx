import { useState } from 'react'
import { rooms } from '../data'
import ItemCard from '../ItemCard'
import StatusBadge from '../components/StatusBadge'
import { formatDateTime } from '../utils'

// One "Ready to check" card. It owns the state of its own follow-up form.
function ReadyCard({ item, updateStatus, onOpen }) {
  const [followUp, setFollowUp] = useState(false)
  const [note, setNote] = useState('')
  const [error, setError] = useState('')

  function sendBack(event) {
    event.preventDefault()
    if (note.trim().length < 5) {
      setError('Describe what still needs fixing (at least 5 characters).')
      return
    }
    updateStatus(item.id, 'Open', 'Follow-up: ' + note.trim())
  }

  return <ItemCard item={item} onOpen={onOpen}>
    {!followUp && <div className="actions">
      <button onClick={() => updateStatus(item.id, 'Verified')}>✓ Verify</button>
      <button className="secondary" onClick={() => setFollowUp(true)}>Needs follow-up</button>
    </div>}
    {followUp && <form className="inline-form" onSubmit={sendBack} noValidate>
      <label>What still needs fixing?
        <textarea value={note} aria-invalid={error ? 'true' : 'false'} aria-describedby={error ? 'note-' + item.id : undefined}
          onChange={e => { setNote(e.target.value); setError('') }} autoFocus />
        {error && <small className="error" id={'note-' + item.id}>{error}</small>}
      </label>
      <div className="actions">
        <button>Send back to contractor</button>
        <button type="button" className="secondary" onClick={() => { setFollowUp(false); setError('') }}>Cancel</button>
      </div>
    </form>}
  </ItemCard>
}

export default function Checklist({ items, updateStatus, onOpen }) {
  const [room, setRoom] = useState('')

  const verified = items.filter(item => item.status === 'Verified')
  const outstanding = items.filter(item => !['Ready to check', 'Verified'].includes(item.status))
  const ready = items.filter(item => item.status === 'Ready to check' && (!room || item.room === room))
  const readyTotal = items.filter(item => item.status === 'Ready to check').length
  const percent = items.length ? Math.round((verified.length / items.length) * 100) : 0
  const allDone = items.length > 0 && verified.length === items.length

  const roomProgress = rooms
    .map(name => {
      const inRoom = items.filter(item => item.room === name)
      return { name, total: inRoom.length, done: inRoom.filter(item => item.status === 'Verified').length }
    })
    .filter(entry => entry.total > 0)

  return <>
    <div className="page-head">
      <h1>Handover checklist</h1>
      <button className="secondary no-print" onClick={() => window.print()}>Print checklist</button>
    </div>

    <p className="lead">Walk through the flat and inspect each item that contractors have finished. Verify it if it is right, or send it back with a note.</p>

    {allDone && <p className="banner success" role="status">All {items.length} items are verified. The flat is ready for handover sign-off.</p>}
    {items.length === 0 && <p className="empty">There is nothing to check yet. Log items on the board first.</p>}

    {items.length > 0 && <section className="summary" aria-label="Handover progress">
      <div className="progress-row">
        <div className="progress" role="progressbar" aria-label="Items verified" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent}>
          <div className="progress-fill" style={{ width: percent + '%' }} />
        </div>
        <span>{verified.length} of {items.length} items verified ({percent}%)</span>
      </div>
      <ul className="room-progress">{roomProgress.map(entry =>
        <li key={entry.name}>
          <span>{entry.name}</span>
          <meter min={0} max={entry.total} value={entry.done} aria-label={entry.name + ' verified'} />
          <span>{entry.done}/{entry.total}</span>
        </li>
      )}</ul>
      {outstanding.length > 0 && <p className="meta-text">{outstanding.length} {outstanding.length === 1 ? 'item is' : 'items are'} still with contractors and not ready to check.</p>}
    </section>}

    <section aria-labelledby="ready-heading">
      <div className="section-head">
        <h2 id="ready-heading">Ready for your inspection ({readyTotal})</h2>
        <label className="inline-label no-print">Room
          <select value={room} onChange={e => setRoom(e.target.value)}>
            <option value="">All rooms</option>{rooms.map(r => <option key={r}>{r}</option>)}
          </select>
        </label>
      </div>
      {!ready.length && !allDone && items.length > 0 && <p className="empty">{room && readyTotal > 0 ? 'Nothing is ready to check in ' + room + '.' : 'No items are ready to check yet. Contractors mark items ready from the Rooms board.'}</p>}
      <div className="cards">{ready.map(item => <ReadyCard key={item.id} item={item} updateStatus={updateStatus} onOpen={onOpen} />)}</div>
    </section>

    {verified.length > 0 && <section aria-labelledby="verified-heading">
      <h2 id="verified-heading">Verified ({verified.length})</h2>
      <ul className="verified-list">{verified.map(item =>
        <li key={item.id}>
          <div>
            <button className="link" onClick={() => onOpen(item.id)}>{item.title}</button>
            <small>{item.room} · verified {formatDateTime(item.history[item.history.length - 1].at)}</small>
          </div>
          <StatusBadge status={item.status} />
          <button className="secondary small no-print" onClick={() => updateStatus(item.id, 'Ready to check', 'Verification undone')}>Undo</button>
        </li>
      )}</ul>
    </section>}
  </>
}
