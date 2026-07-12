export type LinkStatus = 'in-stock' | 'waiting' | 'link-broken' | 'expired';

/** Client-only demo store — password sits in localStorage in the clear. Fine for this prototype, never for a real backend. */
export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
}

export interface TrackedLink {
  id: string;
  name: string;
  url: string;
  email: string;
  status: LinkStatus;
  lastCheckedAt: number;
  checkCount: number;
}

export interface AlertEntry {
  id: string;
  linkId: string;
  email: string;
  title: string;
  detail: string;
  status: LinkStatus;
  createdAt: number;
}
