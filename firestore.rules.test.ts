// Verification test suite for Firestore Security Rules (Dirty Dozen payloads)
// Designed for @firebase/rules-unit-testing with the Firebase Emulator Suite.

export interface DirtyDozenCase {
  id: number;
  name: string;
  collectionPath: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  expected: 'PERMISSION_DENIED';
  payload?: Record<string, unknown>;
}

export const DIRTY_DOZEN_TESTS: DirtyDozenCase[] = [
  {
    id: 1,
    name: 'Unauthenticated profile overwrite',
    collectionPath: 'portfolio_public/profile',
    operation: 'update',
    expected: 'PERMISSION_DENIED',
    payload: { fullName: 'Attacker' }
  },
  {
    id: 2,
    name: 'Non-admin signed-in project creation',
    collectionPath: 'projects/evil_proj',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    payload: { title: 'Evil', description: 'Test', category: 'others', isVisible: true }
  },
  {
    id: 3,
    name: 'Unverified email spoofing admin write',
    collectionPath: 'education/edu_spoof',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    payload: { examName: 'Fake', institution: 'Fake', year: '2026', isVisible: true }
  },
  {
    id: 4,
    name: 'Public message scraping via list',
    collectionPath: 'messages',
    operation: 'list',
    expected: 'PERMISSION_DENIED'
  },
  {
    id: 5,
    name: 'Public appointment reading via get',
    collectionPath: 'appointments/apt_1',
    operation: 'get',
    expected: 'PERMISSION_DENIED'
  },
  {
    id: 6,
    name: 'Self-assigned admin escalation',
    collectionPath: 'admins/attacker_uid',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    payload: { email: 'attacker@example.com' }
  },
  {
    id: 7,
    name: 'Message status shortcutting on create',
    collectionPath: 'messages/msg_bad_status',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    payload: { name: 'Visitor', contact: 'v@test.com', message: 'Hello there', status: 'replied' }
  },
  {
    id: 8,
    name: 'Appointment timestamp spoofing',
    collectionPath: 'appointments/apt_bad_time',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    payload: {
      name: 'Visitor',
      contact: 'v@test.com',
      date: '2026-12-20',
      time: '10:00 AM',
      subject: 'Meeting',
      status: 'pending',
      createdAt: '2020-01-01T00:00:00Z'
    }
  },
  {
    id: 9,
    name: 'Shadow field injection on message create',
    collectionPath: 'messages/msg_shadow',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    payload: { name: 'Visitor', contact: 'v@test.com', message: 'Hello', status: 'new', isVerified: true }
  },
  {
    id: 10,
    name: 'Denial-of-wallet oversized message payload',
    collectionPath: 'messages/msg_huge',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    payload: { name: 'Visitor', contact: 'v@test.com', message: 'A'.repeat(50000), status: 'new' }
  },
  {
    id: 11,
    name: 'Path ID poisoning on public collection',
    collectionPath: `projects/${'x'.repeat(250)}`,
    operation: 'get',
    expected: 'PERMISSION_DENIED'
  },
  {
    id: 12,
    name: 'Immutable createdAt tampering on message update',
    collectionPath: 'messages/msg_1',
    operation: 'update',
    expected: 'PERMISSION_DENIED',
    payload: { status: 'read', createdAt: '2021-01-01T00:00:00Z' }
  }
];
