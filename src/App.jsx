import React, { useState } from 'react'
import { sampleItems } from './data'
import Board from './pages/Board'
import LogItem from './pages/LogItem'
import Checklist from './pages/Checklist'

const pages = ['Rooms board', 'Log item', 'Handover checklist']

export default function App() {
  const [page, setPage] = useState('Rooms board')
  const [items, setItems] = useState(sampleItems)
  const [message, setMessage] = useState('')

  function navigate(nextPage) {
    setMessage('')
    setPage(nextPage)
  }

  function addItem(fields) {
    const item = { ...fields, id: crypto.randomUUID(), projectId: 'flat-001', status: 'Open' }
    setItems(previous => [item, ...previous])
    setPage('Rooms board')
    setMessage('Added “' + item.title + '” to the board.')
  }

  function updateStatus(id, status) {
    setItems(previous => previous.map(item => item.id === id ? { ...item, status } : item))
    setMessage('Item updated to ' + status + '.')
  }

  return <>
    <header><strong>RenoPunch</strong><span>HDB flat handover</span></header>
    <nav aria-label="Main navigation">{pages.map(name =>
      <button key={name} aria-current={name === page ? 'page' : undefined} onClick={() => navigate(name)}>{name}</button>
    )}</nav>
    <main>
      <p role="status" className="message">{message}</p>
      {page === 'Rooms board' && <Board items={items} updateStatus={updateStatus} />}
      {page === 'Log item' && <LogItem addItem={addItem} />}
      {page === 'Handover checklist' && <Checklist items={items} updateStatus={updateStatus} />}
    </main>
  </>
}
