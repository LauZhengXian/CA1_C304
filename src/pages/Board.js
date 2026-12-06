import React, { useState } from 'react';
import { rooms, statuses } from '../data';
import ItemCard from '../components/ItemCard';
import EditItemForm from '../components/EditItemForm';

export default function Board({ items, onUpdateStatus, onDeleteItem, onEditItem }) {
  // Filters, search and sort. An empty string means "show all".
  const [room, setRoom] = useState('');
  const [status, setStatus] = useState('');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('date');

  // The id of the card being edited. null means no card is being edited.
  const [editingId, setEditingId] = useState(null);

  // Derived value: worked out from props and state, so it does not need its own useState.
  const visibleItems = items.filter((item) => {
    const roomMatches = room === '' || item.room === room;
    const statusMatches = status === '' || item.status === status;
    const titleMatches = item.title.toLowerCase().includes(search.trim().toLowerCase());
    return roomMatches && statusMatches && titleMatches;
  });

  // sort() changes the array it is called on, so we sort a copy made with the spread syntax.
  const sortedItems = [...visibleItems].sort((a, b) => {
    if (sortBy === 'room') {
      return a.room.localeCompare(b.room);
    }
    if (sortBy === 'status') {
      return statuses.indexOf(a.status) - statuses.indexOf(b.status);
    }
    // 'date': newest first
    return b.dateLogged.localeCompare(a.dateLogged);
  });

  // Contractors can move an item to any status except "Verified".
  const contractorStatuses = statuses.filter((s) => s !== 'Verified');

  function handleClearFilters() {
    setRoom('');
    setStatus('');
    setSearch('');
  }

  function handleSave(updatedItem) {
    onEditItem(updatedItem);
    setEditingId(null);
  }

  return (
    <>
      <h1>Rooms board</h1>

      <div className="filters">
        <label className="search">
          Search
          <input
            placeholder="Search item titles"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>

        <label>
          Room
          <select value={room} onChange={(e) => setRoom(e.target.value)}>
            <option value="">All rooms</option>
            {rooms.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </label>

        <label>
          Status
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">All statuses</option>
            {statuses.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>

        <label>
          Sort by
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="date">Date logged (newest)</option>
            <option value="room">Room</option>
            <option value="status">Status</option>
          </select>
        </label>
      </div>

      {sortedItems.length === 0 && (
        <p className="empty">
          No items match these filters.{' '}
          <button className="secondary" onClick={handleClearFilters}>
            Clear filters
          </button>
        </p>
      )}

      <div className="cards">
        {sortedItems.map((item) => (
          <ItemCard key={item.id} item={item}>
            {item.status === 'Ready to check' && (
              <p className="note">Awaiting site visit with designer and homeowner</p>
            )}

            {item.status !== 'Ready to check' && item.status !== 'Verified' && (
              <label>
                Update progress
                <select
                  value={item.status}
                  onChange={(e) => onUpdateStatus(item.id, e.target.value)}
                >
                  {contractorStatuses.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>
            )}

            {editingId === item.id ? (
              <EditItemForm item={item} onSave={handleSave} onCancel={() => setEditingId(null)} />
            ) : (
              <div className="actions">
                <button className="secondary" onClick={() => setEditingId(item.id)}>
                  Edit
                </button>
                <button className="secondary danger" onClick={() => onDeleteItem(item.id)}>
                  Delete
                </button>
              </div>
            )}
          </ItemCard>
        ))}
      </div>
    </>
  );
}