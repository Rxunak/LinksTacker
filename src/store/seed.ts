import type { AlertEntry, TrackedLink, User } from '@/types';

const MIN = 60_000;
const HOUR = 60 * MIN;

function ago(ms: number): number {
  return Date.now() - ms;
}

export const SEED_EMAIL = 'raunakuk2016@gmail.com';
export const SEED_PASSWORD = 'restock123';

export const seedUsers: User[] = [
  { id: 'u-kiana', name: 'Kiana', email: SEED_EMAIL, password: SEED_PASSWORD },
];

export const seedLinks: TrackedLink[] = [
  {
    id: 'l-aesop',
    name: 'Aesop Resurrection Hand Wash',
    url: 'aesop.com/resurrection-wash',
    email: SEED_EMAIL,
    status: 'in-stock',
    lastCheckedAt: ago(2 * MIN),
    checkCount: 92,
  },
  {
    id: 'l-dunk',
    name: 'Nike Dunk Low "Panda"',
    url: 'nike.com/t/dunk-low-panda',
    email: SEED_EMAIL,
    status: 'waiting',
    lastCheckedAt: ago(18 * MIN),
    checkCount: 168,
  },
  {
    id: 'l-ps5',
    name: 'PlayStation 5 Pro Console',
    url: 'sony.com/ps5-pro',
    email: SEED_EMAIL,
    status: 'link-broken',
    lastCheckedAt: ago(1 * HOUR),
    checkCount: 214,
  },
  {
    id: 'l-rtx',
    name: 'RTX 5090 Founders Edition',
    url: 'nvidia.com/rtx-5090',
    email: SEED_EMAIL,
    status: 'expired',
    lastCheckedAt: ago(3 * HOUR),
    checkCount: 41,
  },
];

export const seedAlerts: AlertEntry[] = [
  {
    id: 'a-aesop',
    linkId: 'l-aesop',
    email: SEED_EMAIL,
    title: 'Aesop Resurrection Hand Wash',
    detail: 'Back in stock — go grab it',
    status: 'in-stock',
    createdAt: ago(2 * MIN),
  },
  {
    id: 'a-dunk',
    linkId: 'l-dunk',
    email: SEED_EMAIL,
    title: 'Nike Dunk Low "Panda"',
    detail: 'Still out of stock, checking every 30 min',
    status: 'waiting',
    createdAt: ago(18 * MIN),
  },
  {
    id: 'a-ps5',
    linkId: 'l-ps5',
    email: SEED_EMAIL,
    title: 'PlayStation 5 Pro Console',
    detail: 'Link stopped responding — retailer may have removed the page',
    status: 'link-broken',
    createdAt: ago(1 * HOUR),
  },
  {
    id: 'a-rtx',
    linkId: 'l-rtx',
    email: SEED_EMAIL,
    title: 'RTX 5090 Founders Edition',
    detail: 'This tracking link has expired',
    status: 'expired',
    createdAt: ago(3 * HOUR),
  },
];
