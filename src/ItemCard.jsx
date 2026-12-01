import React from 'react'

export default function ItemCard({ item, children }) {
  return <article>
    <small>{item.room} · {item.type}</small>
    <h2>{item.title}</h2>
    <p>{item.trade} <span className="badge">{item.status}</span></p>
    {item.notes && <p>{item.notes}</p>}
    {children}
  </article>
}
