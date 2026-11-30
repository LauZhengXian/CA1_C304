// Small helpers shared by several components.

export function todayString() {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
}

export function formatDate(dateString) {
  if (!dateString) return 'No due date'
  return new Date(dateString + 'T00:00:00').toLocaleDateString('en-SG', { day: 'numeric', month: 'short', year: 'numeric' })
}

export function formatDateTime(iso) {
  return new Date(iso).toLocaleString('en-SG', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })
}

// An item is overdue when work is still with the contractor and the due date has passed.
export function isOverdue(item) {
  return Boolean(item.dueDate) && item.dueDate < todayString() && ['Open', 'Scheduled', 'On hold'].includes(item.status)
}

export function makeId() {
  return 'item-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6)
}
