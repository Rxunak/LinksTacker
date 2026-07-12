import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type ReactNode,
} from 'react';
import type { User } from '@/types';
import { seedUsers } from '@/store/seed';

const STORAGE_KEY = 'kinotify:auth:v1';

interface AuthState {
  users: User[];
  currentUserId: string | null;
}

type Action =
  | { type: 'SIGNUP'; user: User }
  | { type: 'LOGIN'; userId: string }
  | { type: 'LOGOUT' };

function reducer(state: AuthState, action: Action): AuthState {
  switch (action.type) {
    case 'SIGNUP':
      return { users: [...state.users, action.user], currentUserId: action.user.id };
    case 'LOGIN':
      return { ...state, currentUserId: action.userId };
    case 'LOGOUT':
      return { ...state, currentUserId: null };
    default:
      return state;
  }
}

function loadInitialState(): AuthState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { users: seedUsers, currentUserId: null };
    const parsed = JSON.parse(raw) as AuthState;
    if (!Array.isArray(parsed.users)) throw new Error('bad shape');
    return parsed;
  } catch {
    return { users: seedUsers, currentUserId: null };
  }
}

type AuthResult = { ok: true; user: User } | { ok: false; error: string };

interface AuthContextValue {
  user: User | null;
  signup: (input: { name: string; email: string; password: string }) => AuthResult;
  login: (input: { email: string; password: string }) => AuthResult;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadInitialState);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const signup: AuthContextValue['signup'] = ({ name, email, password }) => {
    const cleanEmail = email.trim().toLowerCase();
    if (state.users.some((u) => u.email.toLowerCase() === cleanEmail)) {
      return { ok: false, error: 'An account with that email already exists — log in instead.' };
    }
    const user: User = {
      id: `u-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      name: name.trim(),
      email: cleanEmail,
      password,
    };
    dispatch({ type: 'SIGNUP', user });
    return { ok: true, user };
  };

  const login: AuthContextValue['login'] = ({ email, password }) => {
    const cleanEmail = email.trim().toLowerCase();
    const user = state.users.find((u) => u.email.toLowerCase() === cleanEmail);
    if (!user || user.password !== password) {
      return { ok: false, error: 'Incorrect email or password.' };
    }
    dispatch({ type: 'LOGIN', userId: user.id });
    return { ok: true, user };
  };

  const logout = () => dispatch({ type: 'LOGOUT' });

  const user = state.users.find((u) => u.id === state.currentUserId) ?? null;

  const value = useMemo<AuthContextValue>(
    () => ({ user, signup, login, logout }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [state]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
