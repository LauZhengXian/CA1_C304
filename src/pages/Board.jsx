import React, { useState } from 'react'
import { rooms, statuses } from '../data'
import ItemCard from '../ItemCard'

export default function Board({ items, updateStatus }) {
  // 1. Remember what the user selected.
  const [room, setRoom] = useState('')
  const [status, setStatus] = useState('')

  function clearFilters() {
    setRoom('')
    setStatus('')
  }

  // 2. Find the items that match both dropdowns.
  const visibleItems = []

  for (const item of items) {
    const matchesRoom = room === '' || item.room === room
    const matchesStatus = status === '' || item.status === status

    if (matchesRoom && matchesStatus) {
      visibleItems.push(item)
    }
  }

  // 3. Decide what to show at the bottom of each card.
  function showProgress(item) {
    if (item.status === 'Verified') {
      return null
    }

    if (item.status === 'Ready to check') {
      return <small>Awaiting homeowner inspection</small>
    }

    return (
      <label>
        Update progress
        <select
          value={item.status}
          onChange={event => updateStatus(item.id, event.target.value)}
        >
          {statuses.map(statusName => {
            if (statusName === 'Verified') {
              return null
            }

            return <option key={statusName}>{statusName}</option>
          })}
        </select>
      </label>
    )
  }

  return (
    <>
      <h1>Rooms board</h1>

      <div className="filters">
        <label>
          Room
          <select
            value={room}
            onChange={event => setRoom(event.target.value)}
          >
            <option value="">All rooms</option>

            {rooms.map(roomName => (
              <option key={roomName}>{roomName}</option>
            ))}
          </select>
        </label>

        <label>
          Status
          <select
            value={status}
            onChange={event => setStatus(event.target.value)}
          >
            <option value="">All statuses</option>

            {statuses.map(statusName => (
              <option key={statusName}>{statusName}</option>
            ))}
          </select>
        </label>
      </div>

      <p aria-live="polite">
        Showing {visibleItems.length} of {items.length} items
      </p>

      {visibleItems.length === 0 && (
        <div>
          <p>No items match these filters.</p>
          <button onClick={clearFilters}>Clear filters</button>
        </div>
      )}

      <div className="cards">
        {visibleItems.map(item => (
          <ItemCard key={item.id} item={item}>
            {showProgress(item)}
          </ItemCard>
        ))}
      </div>
    </>
  )
}