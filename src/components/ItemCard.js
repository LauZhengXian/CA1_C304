import React from 'react';

// Shows one item. Whatever is placed between <ItemCard> and </ItemCard> arrives as props.children.
export default function ItemCard({ item, children }) {
  // Turn "Ready to check" into "ready-to-check" so each status can have its own colour in CSS.
  const statusName = item.status.toLowerCase().replaceAll(' ', '-');

  return (
    <article className={'card card-' + statusName}>
      <p className="card-room">
        {item.room} · {item.type}
      </p>
      <h2 className="card-title">{item.title}</h2>
      <p className="card-trade">
        {item.trade} <span className={'badge status-' + statusName}>{item.status}</span>
      </p>
      {item.notes !== '' && <p className="card-notes">{item.notes}</p>}

      {item.contractorComment !== '' && (
        <p className="card-comment">
          <strong>Contractor:</strong> {item.contractorComment}
        </p>
      )}
      {item.photoLink !== '' && (
        <a className="card-photo" href={item.photoLink} target="_blank" rel="noreferrer">
          View photo of the fix
        </a>
      )}

      <p className="card-date">Logged {item.dateLogged}</p>
      {children}
    </article>
  );
}