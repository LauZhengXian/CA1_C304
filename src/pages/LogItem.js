import React, { useState } from 'react';
import { rooms } from '../data';

export default function LogItem({ onAddItem }) {
  // One piece of state for each input (controlled inputs).
  const [type, setType] = useState('Defect');
  const [room, setRoom] = useState('');
  const [title, setTitle] = useState('');
  const [trade, setTrade] = useState('');
  const [notes, setNotes] = useState('');

  // The validation message. Empty string means no error.
  const [error, setError] = useState('');

  function handleSubmit(e) {
    // Stop the browser from reloading the page.
    e.preventDefault();

    if (room === '') {
      setError('Choose a room.');
      return;
    }
    if (title.trim() === '') {
      setError('Enter an item title.');
      return;
    }
    if (trade.trim() === '') {
      setError('Enter the responsible trade.');
      return;
    }

    const newItem = {
      id: Date.now(),
      projectId: 'flat-001',
      type: type,
      room: room,
      title: title.trim(),
      trade: trade.trim(),
      status: 'Open',
      notes: notes.trim(),
      // Today's date as YYYY-MM-DD in local time (the 'en-CA' format gives this shape).
      dateLogged: new Date().toLocaleDateString('en-CA'),
      photoLink: '',
      contractorComment: '',
    };

    // Send the new item up to App.
    onAddItem(newItem);

    // Clear the form.
    setType('Defect');
    setRoom('');
    setTitle('');
    setTrade('');
    setNotes('');
    setError('');
  }

  return (
    <>
      <h1>Log item</h1>

      <form className="form" onSubmit={handleSubmit}>
        <label>
          Item type
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option>Defect</option>
            <option>Milestone</option>
          </select>
        </label>

        <label>
          Room
          <select value={room} onChange={(e) => setRoom(e.target.value)}>
            <option value="">Choose a room</option>
            {rooms.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </label>

        <label>
          Item title
          <input value={title} onChange={(e) => setTitle(e.target.value)} />
        </label>

        <label>
          Responsible trade
          <input
            placeholder="e.g. Carpentry"
            value={trade}
            onChange={(e) => setTrade(e.target.value)}
          />
        </label>

        <label>
          Notes (optional)
          <textarea value={notes} onChange={(e) => setNotes(e.target.value)} />
        </label>

        {error !== '' && <p className="error">{error}</p>}

        <button type="submit">Add item</button>
      </form>
    </>
  );
}