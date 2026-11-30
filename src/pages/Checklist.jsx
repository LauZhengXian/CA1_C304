import React from 'react'
import ItemCard from '../ItemCard'

export default function Checklist({ items, updateStatus }) {
  const ready = items.filter(item => item.status === 'Ready to check')
  const verified = items.filter(item => item.status === 'Verified').length
  return <><h1>Handover checklist</h1>
    <p>{verified} of {items.length} items verified</p>
    {!ready.length && <p>{items.length > 0 && verified === items.length ? 'All items have been verified.' : 'No items are ready to check yet.'}</p>}
    <div className="cards">{ready.map(item =>
      <ItemCard key={item.id} item={item}>
        <div className="actions"><button onClick={() => updateStatus(item.id, 'Verified')}>Verify</button>
          <button className="secondary" onClick={() => updateStatus(item.id, 'Open')}>Needs follow-up</button></div>
      </ItemCard>
    )}</div>
  </>
}
