import React from 'react';
import ItemCard from '../components/ItemCard';

export default function Checklist({ items, onUpdateStatus }) {
  // Derived values, worked out from the items prop.
  const readyItems = items.filter((item) => item.status === 'Ready to check');
  const verifiedCount = items.filter((item) => item.status === 'Verified').length;
  const allVerified = items.length > 0 && verifiedCount === items.length;

  // Percentage verified, rounded to a whole number. Avoid dividing by 0 when there are no items.
  const percent = items.length === 0 ? 0 : Math.round((verifiedCount / items.length) * 100);

  return (
    <>
      <h1>Handover checklist</h1>
      <p className="intro">
        Use this list on site with the homeowner. Verify the items they are happy with, or send an
        item back to the contractor if it needs an adjustment.
      </p>
      <p className="progress">
        {verifiedCount} of {items.length} items verified ({percent}%)
      </p>
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: percent + '%' }}></div>
      </div>

      {readyItems.length === 0 && (
        <p className="empty">
          {allVerified ? 'All items have been verified.' : 'No items are ready to check yet.'}
        </p>
      )}

      <div className="cards">
        {readyItems.map((item) => (
          <ItemCard key={item.id} item={item}>
            <div className="actions">
              <button onClick={() => onUpdateStatus(item.id, 'Verified')}>Verify</button>
              <button className="secondary" onClick={() => onUpdateStatus(item.id, 'Open')}>
                Needs adjustment
              </button>
            </div>
          </ItemCard>
        ))}
      </div>
    </>
  );
}