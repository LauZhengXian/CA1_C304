// Mock data for CA1. In CA2 these will come from the backend API.

export const rooms = ['Kitchen', 'Bathroom', 'Bedroom', 'Living room'];

export const statuses = ['Open', 'Scheduled', 'On hold', 'Ready to check', 'Verified'];

export const sampleItems = [
  {
    id: 1,
    projectId: 'flat-001',
    type: 'Defect',
    room: 'Kitchen',
    title: 'Cabinet door catches on the hinge',
    trade: 'Carpentry',
    status: 'Ready to check',
    notes: 'Open the door beside the sink to check the clearance.',
    dateLogged: '2026-11-24',
    photoLink: 'https://example.com/photos/cabinet-hinge-fixed.jpg',
    contractorComment: 'Hinge replaced and door realigned.',
  },
  {
    id: 2,
    projectId: 'flat-001',
    type: 'Milestone',
    room: 'Bathroom',
    title: 'Install shower screen',
    trade: 'Glazing',
    status: 'Scheduled',
    notes: 'Installer will measure after tiling.',
    dateLogged: '2026-11-28',
    photoLink: '',
    contractorComment: '',
  },
  {
    id: 3,
    projectId: 'flat-001',
    type: 'Defect',
    room: 'Bedroom',
    title: 'Wardrobe drawer sticks',
    trade: 'Carpentry',
    status: 'Verified',
    notes: 'Drawer now slides smoothly.',
    dateLogged: '2026-11-20',
    photoLink: '',
    contractorComment: 'Runner replaced.',
  },
];