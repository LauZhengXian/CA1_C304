import { useState } from 'react'
import { sampleItems, project } from './data'
import { formatDate, makeId } from './utils'
import useLocalStorage from './hooks/useLocalStorage'
import Board from './pages/Board'
import LogItem from './pages/LogItem'
import Checklist from './pages/Checklist'
import ItemDetail from './components/ItemDetail'

const pages = ['Rooms board', 'Log item', 'Handover checklist']
const STORAGE_KEY = 'renotracker.items.v1'

export default function App() {
  const [page, setPage] = useState('Rooms board')
  const [items, setItems] = useLocalStorage(STORAGE_KEY, sampleItems)
  const [message, setMessage] = useState('')
  const [openId, setOpenId] = useState(null)
  const [editingId, setEditingId] = useState(null)

  const readyCount = items.filter(item => item.status === 'Ready to check').length
  const openItem = items.find(item => item.id === openId)
  const editingItem = items.find(item => item.id === editingId)

  function navigate(nextPage) {
    setMessage('')
    setEditingId(null)
    setPage(nextPage)
  }

  function addItem(fields) {
    const now = new Date().toISOString()
    const item = { ...fields, id: makeId(), projectId: project.id, status: 'Open', createdAt: now, history: [{ status: 'Open', at: now, note: '' }] }
    setItems(previous => [item, ...previous])
    setPage('Rooms board')
    setMessage('Added “' + item.title + '” to the board.')
  }

  function saveItem(id, fields) {
    setItems(previous => previous.map(item => item.id === id ? { ...item, ...fields } : item))
    setEditingId(null)
    setPage('Rooms board')
    setMessage('Saved changes to “' + fields.title + '”.')
  }

  function deleteItem(id) {
    const removed = items.find(item => item.id === id)
    setItems(previous => previous.filter(item => item.id !== id))
    setOpenId(null)
    setMessage('Deleted “' + removed.title + '”.')
  }

  function updateStatus(id, status, note = '') {
    const target = items.find(item => item.id === id)
    const entry = { status, at: new Date().toISOString(), note }
    setItems(previous => previous.map(item => item.id === id ? { ...item, status, history: [...item.history, entry] } : item))
    setMessage('“' + target.title + '” is now ' + status + '.')
  }

  function startEdit(id) {
    setOpenId(null)
    setEditingId(id)
    setMessage('')
    setPage('Log item')
  }

  function resetSampleData() {
    setItems(sampleItems)
    setMessage('Sample data restored.')
  }

  return <>
    <header>
      <div className="brand"><strong>RenoTracker</strong><span>HDB flat handover</span></div>
      <p className="project">{project.name} · Handover {formatDate(project.handoverDate)}</p>
    </header>
    <nav aria-label="Main navigation">{pages.map(name =>
      <button key={name} aria-current={name === page ? 'page' : undefined} onClick={() => navigate(name)}>
        {name}{name === 'Handover checklist' && readyCount > 0 && <span className="count" aria-label={readyCount + ' items ready to check'}>{readyCount}</span>}
      </button>
    )}</nav>
    <main>
      <p role="status" className="message">{message}</p>
      {page === 'Rooms board' && <Board items={items} updateStatus={updateStatus} onOpen={setOpenId} />}
      {page === 'Log item' && <LogItem key={editingId || 'new'} editing={editingItem} onAdd={addItem} onSave={saveItem} />}
      {page === 'Handover checklist' && <Checklist items={items} updateStatus={updateStatus} onOpen={setOpenId} />}
    </main>
    <footer>
      <span>Prototype data is saved in this browser only.</span>
      <button className="link" onClick={resetSampleData}>Reset sample data</button>
    </footer>
    {openItem && <ItemDetail item={openItem} onClose={() => setOpenId(null)} onEdit={startEdit} onDelete={deleteItem} />}
  </>
}
