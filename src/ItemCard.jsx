import StatusBadge from './components/StatusBadge'
import { formatDate, isOverdue } from './utils'

// One item as a card. `children` is the place for page-specific actions.
export default function ItemCard({ item, onOpen, children }) {
  return <article className={'item-card card-' + item.status.toLowerCase().replace(/\s+/g, '-')}>
    <small>{item.room} · {item.type}</small>
    <h2>{onOpen ? <button className="link" onClick={() => onOpen(item.id)}>{item.title}</button> : item.title}</h2>
    <p className="meta">
      <StatusBadge status={item.status} />
      <span className={`chip priority-${item.priority.toLowerCase()}`}>{item.priority} priority</span>
      {isOverdue(item) && <span className="chip overdue">Overdue</span>}
    </p>
    <p className="meta-text">{item.trade} · Due {formatDate(item.dueDate)}</p>
    {item.notes && <p>{item.notes}</p>}
    {children}
  </article>
}
