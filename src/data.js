// Mock data. Each shape maps to a table/collection planned for the CA2 backend.

export const project = {
  id: 'flat-001',
  name: 'Sample 4-room HDB flat',
  address: 'Blk 123 Tampines Street 11 #08-45',
  handoverDate: '2026-12-15'
}

export const rooms = ['Kitchen', 'Bathroom', 'Bedroom', 'Living room']
export const statuses = ['Open', 'Scheduled', 'On hold', 'Ready to check', 'Verified']
export const priorities = ['High', 'Medium', 'Low']
export const itemTypes = ['Defect', 'Milestone']
export const trades = ['Carpentry', 'Tiling', 'Glazing', 'Electrical', 'Plumbing', 'Painting', 'Flooring', 'Aircon', 'Cleaning']
export const sortOptions = ['Newest first', 'Due date', 'Priority']

const h = (...entries) => entries.map(([status, at, note]) => ({ status, at, note: note || '' }))

export const sampleItems = [
  { id: 'r1', projectId: 'flat-001', type: 'Defect', room: 'Kitchen', title: 'Cabinet door catches on the hinge', trade: 'Carpentry', priority: 'Medium', status: 'Ready to check', dueDate: '2026-11-27', createdAt: '2026-11-10T09:00:00.000Z', notes: 'Open the door beside the sink to check the clearance.',
    history: h(['Open', '2026-11-10T09:00:00.000Z'], ['Scheduled', '2026-11-18T10:30:00.000Z'], ['Ready to check', '2026-11-26T15:00:00.000Z']) },
  { id: 'r2', projectId: 'flat-001', type: 'Milestone', room: 'Bathroom', title: 'Install shower screen', trade: 'Glazing', priority: 'Medium', status: 'Scheduled', dueDate: '2026-12-08', createdAt: '2026-11-12T09:00:00.000Z', notes: 'Installer will measure after tiling.',
    history: h(['Open', '2026-11-12T09:00:00.000Z'], ['Scheduled', '2026-11-20T11:00:00.000Z']) },
  { id: 'r3', projectId: 'flat-001', type: 'Defect', room: 'Bedroom', title: 'Wardrobe drawer sticks', trade: 'Carpentry', priority: 'Low', status: 'Verified', dueDate: '2026-11-20', createdAt: '2026-11-08T09:00:00.000Z', notes: 'Drawer now slides smoothly.',
    history: h(['Open', '2026-11-08T09:00:00.000Z'], ['Ready to check', '2026-11-19T16:00:00.000Z'], ['Verified', '2026-11-21T10:00:00.000Z']) },
  { id: 'r4', projectId: 'flat-001', type: 'Defect', room: 'Living room', title: 'Paint patch visible beside the TV wall', trade: 'Painting', priority: 'Medium', status: 'Ready to check', dueDate: '2026-11-28', createdAt: '2026-11-11T09:00:00.000Z', notes: 'Check in daylight; the patch shows most from the sofa side.',
    history: h(['Open', '2026-11-11T09:00:00.000Z'], ['Scheduled', '2026-11-22T09:30:00.000Z'], ['Ready to check', '2026-11-28T17:00:00.000Z']) },
  { id: 'r5', projectId: 'flat-001', type: 'Defect', room: 'Bathroom', title: 'Floor tile sounds hollow near the drain', trade: 'Tiling', priority: 'High', status: 'Open', dueDate: '2026-11-26', createdAt: '2026-11-15T09:00:00.000Z', notes: 'Tap test: three tiles by the floor trap.',
    history: h(['Open', '2026-11-15T09:00:00.000Z']) },
  { id: 'r6', projectId: 'flat-001', type: 'Milestone', room: 'Kitchen', title: 'Install hob and cooker hood', trade: 'Electrical', priority: 'High', status: 'Scheduled', dueDate: '2026-12-05', createdAt: '2026-11-13T09:00:00.000Z', notes: 'Electrician needs the countertop fitted first.',
    history: h(['Open', '2026-11-13T09:00:00.000Z'], ['Scheduled', '2026-11-24T14:00:00.000Z']) },
  { id: 'r7', projectId: 'flat-001', type: 'Defect', room: 'Bedroom', title: 'Aircon drips onto the window ledge', trade: 'Aircon', priority: 'High', status: 'On hold', dueDate: '2026-12-10', createdAt: '2026-11-16T09:00:00.000Z', notes: 'Waiting for a replacement drain pipe.',
    history: h(['Open', '2026-11-16T09:00:00.000Z'], ['On hold', '2026-11-23T11:00:00.000Z', 'Part on order']) },
  { id: 'r8', projectId: 'flat-001', type: 'Defect', room: 'Living room', title: 'Gap between skirting and floor', trade: 'Flooring', priority: 'Low', status: 'Verified', dueDate: '2026-11-24', createdAt: '2026-11-09T09:00:00.000Z', notes: 'Gap sealed along the east wall.',
    history: h(['Open', '2026-11-09T09:00:00.000Z'], ['Ready to check', '2026-11-23T13:00:00.000Z'], ['Verified', '2026-11-24T09:00:00.000Z']) },
  { id: 'r9', projectId: 'flat-001', type: 'Milestone', room: 'Living room', title: 'Final cleaning before handover', trade: 'Cleaning', priority: 'Low', status: 'Open', dueDate: '2026-12-12', createdAt: '2026-11-17T09:00:00.000Z', notes: '',
    history: h(['Open', '2026-11-17T09:00:00.000Z']) },
  { id: 'r10', projectId: 'flat-001', type: 'Defect', room: 'Kitchen', title: 'Sink tap leaks at the base', trade: 'Plumbing', priority: 'High', status: 'Ready to check', dueDate: '2026-11-29', createdAt: '2026-11-14T09:00:00.000Z', notes: 'Run the tap for a minute, then check under the sink for drips.',
    history: h(['Open', '2026-11-14T09:00:00.000Z'], ['Scheduled', '2026-11-25T09:00:00.000Z'], ['Ready to check', '2026-11-29T12:00:00.000Z']) }
]
