import React, { useState } from 'react';
import { rooms } from '../data';

// A small form shown inside a card. It starts with the item's current values.
export default function EditItemForm({ item, onSave, onCancel }) {
  const [room, setRoom] = useState(item.room);
  const [trade, setTrade] = useState(item.trade);
  const [notes, setNotes] = useState(item.notes);
  const [photoLink, setPhotoLink] = useState(item.photoLink);
  const [contractorComment, setContractorComment] = useState(item.contractorComment);
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();

    if (trade.trim() === '') {
      setError('Enter the responsible trade.');
      return;
    }
    if (photoLink.trim() !== '' && !photoLink.trim().startsWith('http')) {
      setError('The photo link should start with http:// or https://');
      return;
    }

    // Copy the old item, then replace only the fields that can be edited.
    const updatedItem = {
      ...item,
      room: room,
      trade: trade.trim(),
      notes: notes.trim(),
      photoLink: photoLink.trim(),
      contractorComment: contractorComment.trim(),
    };
    onSave(updatedItem);
  }

  return (
    <form className="edit-form" onSubmit={handleSubmit}>
      <label>
        Room
        <select value={room} onChange={(e) => setRoom(e.target.value)}>
          {rooms.map((r) => (
            <option key={r}>{r}</option>
          ))}
        </select>
      </label>

      <label>
        Responsible trade
        <input value={trade} onChange={(e) => setTrade(e.target.value)} />
      </label>

      <label>
        Notes
        <textarea value={notes} onChange={(e) => setNotes(e.target.value)} />
      </label>

      <label>
        Photo link of the fix
        <input
          placeholder="https://..."
          value={photoLink}
          onChange={(e) => setPhotoLink(e.target.value)}
        />
      </label>

      <label>
        Contractor comment
        <textarea
          placeholder="What was fixed?"
          value={contractorComment}
          onChange={(e) => setContractorComment(e.target.value)}
        />
      </label>

      {error !== '' && <p className="error">{error}</p>}

      <div className="actions">
        <button type="submit">Save</button>
        <button type="button" className="secondary" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}