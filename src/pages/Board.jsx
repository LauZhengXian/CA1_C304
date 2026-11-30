import { useState } from 'react'
import { rooms, statuses, sortOptions } from '../data'
import ItemCard from '../ItemCard'
import SummaryStrip from '../components/SummaryStrip'

const priorityRank = { High: 0, Medium: 1, Low: 2 }
const sorters = {
  'Newest first': (a, b) => b.createdAt.localeCompare(a.createdAt),
  'Due date': (a, b) => (a.dueDate || '9999').localeCompare(b.dueDate || '9999'),
  'Priority': (a, b) => priorityRank[a.priority] - priorityRank[b.priority]
}

export default function Board({ items, updateStatus, onOpen }) {
  const [room, setRoom] = useState('')
  const [status, setStatus] = useState('')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState(sortOptions[0])

  const query = search.trim().toLowerCase()
  const visible = items
    .filter(item => (!room || item.room === room) && (!status || item.status === status))
    .filter(item => !query || [item.title, item.trade, item.notes].some(text => text.toLowerCase().includes(query)))
    .sort(sorters[sort])
  const filtering = Boolean(room || status || query)

  function clearFilters() { setRoom(''); setStatus(''); setSearch('') }

  return <>
    <h1>Rooms board</h1>
    <p className="lead">Every defect and milestone in the flat, room by room. Search, filter, or open an item to see its full history.</p>
    <SummaryStrip items={items} />
    <div className="filters">
      <label>Search<input type="search" placeholder="Title, trade or notes" value={search} onChange={e => setSearch(e.target.value)} /></label>
      <label>Room<select value={room} onChange={e => setRoom(e.target.value)}>
        <option value="">All rooms</option>{rooms.map(r => <option key={r}>{r}</option>)}
      </select></label>
      <label>Status<select value={status} onChange={e => setStatus(e.target.value)}>
        <option value="">All statuses</option>{statuses.map(s => <option key={s}>{s}</option>)}
      </select></label>
      <label>Sort by<select value={sort} onChange={e => setSort(e.target.value)}>
        {sortOptions.map(s => <option key={s}>{s}</option>)}
      </select></label>
    </div>
    <p className="result-count">Showing {visible.length} of {items.length} items{filtering && <> · <button className="link" onClick={clearFilters}>Clear filters</button></>}</p>
    {!items.length && <p className="empty">No items yet. Use “Log item” to add the first defect or milestone.</p>}
    {items.length > 0 && !visible.length && <p className="empty">No items match these filters.</p>}
    <div className="cards">{visible.map(item =>
      <ItemCard key={item.id} item={item} onOpen={onOpen}>
        {item.status === 'Ready to check' && <div className="actions">
          <small>Awaiting homeowner inspection</small>
          <button className="secondary small" onClick={() => updateStatus(item.id, 'Scheduled', 'Moved back by contractor')}>Move back to Scheduled</button>
        </div>}
        {!['Ready to check', 'Verified'].includes(item.status) &&
          <label>Update progress<select value={item.status} onChange={e => updateStatus(item.id, e.target.value)}>
            {statuses.filter(s => s !== 'Verified').map(s => <option key={s}>{s}</option>)}
          </select></label>}
      </ItemCard>
    )}</div>
  </>
}
