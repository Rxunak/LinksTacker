import type { LinkStatus } from '@/types';

export interface CheckResult {
  nextStatus: LinkStatus;
  detail: string;
}

function roll(chance: number): boolean {
  return Math.random() < chance;
}

export function simulateCheck(current: LinkStatus): CheckResult {
  switch (current) {
    case 'in-stock': {
      if (roll(0.05)) {
        return { nextStatus: 'waiting', detail: "Back out of stock — we'll keep watching" };
      }
      return { nextStatus: 'in-stock', detail: 'Still in stock' };
    }
    case 'waiting': {
      if (roll(0.3)) {
        return { nextStatus: 'in-stock', detail: 'Back in stock — go grab it' };
      }
      return { nextStatus: 'waiting', detail: 'Still out of stock, checking again soon' };
    }
    case 'link-broken': {
      if (roll(0.25)) {
        return { nextStatus: 'waiting', detail: 'The link is responding again — back to watching' };
      }
      return { nextStatus: 'link-broken', detail: 'Still not responding — the retailer may have removed the page' };
    }
    case 'expired': {
      return { nextStatus: 'expired', detail: 'This tracking link has expired — edit it with a fresh URL' };
    }
  }
}
