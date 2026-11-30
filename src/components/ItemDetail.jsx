import { useEffect, useRef, useState } from 'react'
import StatusBadge from './StatusBadge'
import { formatDate, formatDateTime, isOverdue } from '../utils'

// Modal panel with the full record, status history, and edit / delete actions.
export default function ItemDetail({ item, onClose, onEdit, onDelete }) {
  const [confirming, setConfirming] = useState(false)
  const closeRef = useRef(null)

  const closeHandler = useRef(onClose)
  useEffect(() => { closeHandler.current = onClose })

  // Focus the Close button once when the panel opens; Escape closes it.
  useEffect(() => {
    closeRef.current?.focus()
    function onKey(event) { if (event.key === 'Escape') closeHandler.current() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return <div className="overlay" onClick={onClose}>
    <section className="panel" role="dialog" aria-modal="true" aria-labelledby="detail-title" onClick={event => event.stopPropagation()}>
      <div className="panel-head">
        <small>{item.room} · {item.type}</small>
        <button ref={closeRef} className="secondary" onClick={onClose}>Close</button>
      </div>
      <h2 id="detail-title">{item.title}</h2>
      <p className="meta">
        <StatusBadge status={item.status} />
        <span className={`chip priority-${item.priority.toLowerCase()}`}>{item.priority} priority</span>
        {isOverdue(item) && <span className="chip overdue">Overdue</span>}
      </p>
      <dl className="facts">
        <div><dt>Responsible trade</dt><dd>{item.trade}</dd></div>
        <div><dt>Due</dt><dd>{formatDate(item.dueDate)}</dd></div>
        <div><dt>Logged</dt><dd>{formatDateTime(item.createdAt)}</dd></div>
      </dl>
      <h3>Notes</h3>
      <p>{item.notes || 'No notes added.'}</p>
      <h3>Status history</h3>
      <ol className="timeline">{[...item.history].reverse().map((entry, index) =>
        <li key={index}><strong>{entry.status}</strong> <span>{formatDateTime(entry.at)}</span>{entry.note && <em> – {entry.note}</em>}</li>
      )}</ol>
      <div className="actions">
        <button onClick={() => onEdit(item.id)}>Edit item</button>
        {!confirming && <button className="danger-outline" onClick={() => setConfirming(true)}>Delete</button>}
        {confirming && <>
          <span role="alert">Delete this item permanently?</span>
          <button className="danger" onClick={() => onDelete(item.id)}>Yes, delete</button>
          <button className="secondary" onClick={() => setConfirming(false)}>Keep it</button>
        </>}
      </div>
    </section>
  </div>
}
