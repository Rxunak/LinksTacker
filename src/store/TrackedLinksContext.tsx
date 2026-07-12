import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
  type ReactNode,
} from 'react';
import type { AlertEntry, LinkStatus, TrackedLink } from '@/types';
import { seedAlerts, seedLinks, SEED_EMAIL } from '@/store/seed';
import { simulateCheck } from '@/lib/simulateCheck';

const STORAGE_KEY = 'kinotify:v1';
const MAX_ALERTS = 30;

interface StoreState {
  links: TrackedLink[];
  alerts: AlertEntry[];
}

type Action =
  | { type: 'ADD_LINK'; link: TrackedLink; alert: AlertEntry }
  | { type: 'EDIT_LINK'; id: string; name: string; url: string }
  | { type: 'DELETE_LINK'; id: string }
  | { type: 'RECHECK_RESOLVE'; id: string; status: LinkStatus; alert: AlertEntry };

function reducer(state: StoreState, action: Action): StoreState {
  switch (action.type) {
    case 'ADD_LINK':
      return {
        links: [action.link, ...state.links],
        alerts: [action.alert, ...state.alerts].slice(0, MAX_ALERTS),
      };
    case 'EDIT_LINK':
      return {
        ...state,
        links: state.links.map((l) =>
          l.id === action.id ? { ...l, name: action.name, url: action.url } : l
        ),
      };
    case 'DELETE_LINK':
      return { ...state, links: state.links.filter((l) => l.id !== action.id) };
    case 'RECHECK_RESOLVE':
      return {
        links: state.links.map((l) =>
          l.id === action.id
            ? { ...l, status: action.status, lastCheckedAt: Date.now(), checkCount: l.checkCount + 1 }
            : l
        ),
        alerts: [action.alert, ...state.alerts].slice(0, MAX_ALERTS),
      };
    default:
      return state;
  }
}

function loadInitialState(): StoreState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { links: seedLinks, alerts: seedAlerts };
    const parsed = JSON.parse(raw) as StoreState;
    if (!Array.isArray(parsed.links) || !Array.isArray(parsed.alerts)) throw new Error('bad shape');
    return parsed;
  } catch {
    return { links: seedLinks, alerts: seedAlerts };
  }
}

function deriveNameFromUrl(url: string): string {
  try {
    const withProtocol = /^https?:\/\//i.test(url) ? url : `https://${url}`;
    const { hostname, pathname } = new URL(withProtocol);
    const host = hostname.replace(/^www\./, '');
    const lastSegment = pathname.split('/').filter(Boolean).pop();
    return lastSegment ? `${host} — ${lastSegment.replace(/[-_]/g, ' ')}` : host;
  } catch {
    return url;
  }
}

interface TrackedLinksContextValue {
  links: TrackedLink[];
  alerts: AlertEntry[];
  checkingIds: Set<string>;
  addLink: (input: { name: string; url: string; email: string }) => TrackedLink;
  editLink: (id: string, input: { name: string; url: string }) => void;
  deleteLink: (id: string) => void;
  recheckLink: (id: string) => void;
}

const TrackedLinksContext = createContext<TrackedLinksContextValue | null>(null);

export function TrackedLinksProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadInitialState);
  const [checkingIds, setCheckingIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const addLink: TrackedLinksContextValue['addLink'] = ({ name, url, email }) => {
    const cleanUrl = url.trim();
    const id = `l-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const link: TrackedLink = {
      id,
      name: name.trim() || deriveNameFromUrl(cleanUrl),
      url: cleanUrl,
      email: email.trim() || SEED_EMAIL,
      status: 'waiting',
      lastCheckedAt: Date.now(),
      checkCount: 0,
    };
    const alert: AlertEntry = {
      id: `a-${id}`,
      linkId: id,
      email: link.email,
      title: link.name,
      detail: "Started tracking — we'll email you the moment it's back",
      status: 'waiting',
      createdAt: Date.now(),
    };
    dispatch({ type: 'ADD_LINK', link, alert });
    return link;
  };

  const editLink: TrackedLinksContextValue['editLink'] = (id, { name, url }) => {
    dispatch({ type: 'EDIT_LINK', id, name: name.trim(), url: url.trim() });
  };

  const deleteLink: TrackedLinksContextValue['deleteLink'] = (id) => {
    dispatch({ type: 'DELETE_LINK', id });
  };

  const recheckLink: TrackedLinksContextValue['recheckLink'] = (id) => {
    const link = state.links.find((l) => l.id === id);
    if (!link || checkingIds.has(id)) return;
    setCheckingIds((prev) => new Set(prev).add(id));
    window.setTimeout(() => {
      const { nextStatus, detail } = simulateCheck(link.status);
      const alert: AlertEntry = {
        id: `a-${id}-${Date.now()}`,
        linkId: id,
        email: link.email,
        title: link.name,
        detail,
        status: nextStatus,
        createdAt: Date.now(),
      };
      dispatch({ type: 'RECHECK_RESOLVE', id, status: nextStatus, alert });
      setCheckingIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }, 700 + Math.random() * 500);
  };

  const value = useMemo<TrackedLinksContextValue>(
    () => ({ links: state.links, alerts: state.alerts, checkingIds, addLink, editLink, deleteLink, recheckLink }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [state, checkingIds]
  );

  return <TrackedLinksContext.Provider value={value}>{children}</TrackedLinksContext.Provider>;
}

export function useTrackedLinks(): TrackedLinksContextValue {
  const ctx = useContext(TrackedLinksContext);
  if (!ctx) throw new Error('useTrackedLinks must be used within TrackedLinksProvider');
  return ctx;
}
