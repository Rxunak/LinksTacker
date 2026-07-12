import type { LinkStatus } from '@/types';

export interface StatusMeta {
  label: string;
  color: string;
  bg: string;
  dotColor: string;
}

export const STATUS_META: Record<LinkStatus, StatusMeta> = {
  'in-stock': { label: 'In Stock', color: '#2F8F5B', bg: '#E6F6EC', dotColor: '#2F8F5B' },
  waiting: { label: 'Out of Stock', color: '#B0455F', bg: '#FCE9EE', dotColor: '#E88BAE' },
  'link-broken': { label: 'Link Broken', color: '#8A4B33', bg: '#F6E7DE', dotColor: '#C97B4A' },
  expired: { label: 'Expired', color: '#8A6D1F', bg: '#FBF2DA', dotColor: '#D9A62E' },
};

export function statusMeta(status: LinkStatus): StatusMeta {
  return STATUS_META[status];
}
