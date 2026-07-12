import { Link } from 'react-router-dom';
import { ArrowLeft, LogOut, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/store/AuthContext';

function Wordmark() {
  return (
    <Link
      to="/"
      className="font-heading text-2xl font-semibold tracking-wide text-[#B0455F]"
    >
      Ki<span className="italic text-[#FF6F91]">Notify</span>
    </Link>
  );
}

export function AuthHeader() {
  return (
    <header className="relative z-10 mx-auto flex max-w-6xl items-center px-8 py-9 sm:px-16">
      <Wordmark />
    </header>
  );
}

export function TrackLinkHeader() {
  const { logout } = useAuth();

  return (
    <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-8 py-9 sm:px-16">
      <Wordmark />
      <div className="flex items-center gap-6">
        <Link
          to="/dashboard"
          className="group flex items-center gap-1 border-b border-[#B0455F]/40 pb-0.5 text-[13px] tracking-[0.15em] text-[#B0455F]/75 uppercase transition-colors hover:text-[#B0455F]"
        >
          <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
          Dashboard
        </Link>
        <button
          type="button"
          onClick={logout}
          className="flex cursor-pointer items-center gap-1 border-none bg-transparent text-[13px] text-[#B0455F]/60 hover:text-[#B0455F]"
        >
          <LogOut className="size-3.5" />
          Log out
        </button>
      </div>
    </header>
  );
}

export function DashboardHeader() {
  const { user, logout } = useAuth();

  return (
    <header className="mx-auto flex max-w-6xl items-center justify-between px-8 py-9 sm:px-16">
      <Wordmark />
      <div className="flex items-center gap-6">
        <div className="hidden text-[13px] tracking-[0.15em] text-[#B0455F]/75 uppercase sm:block">
          {user ? `${user.name}’s Tracked Links` : 'Tracked Links'}
        </div>
        <button
          type="button"
          onClick={logout}
          title="Log out"
          className="flex cursor-pointer items-center gap-1 border-none bg-transparent text-[#B0455F]/60 hover:text-[#B0455F]"
        >
          <LogOut className="size-4" />
        </button>
        <Button
          asChild
          className="rounded-xl bg-gradient-to-br from-[#FF6F91] to-[#E85E82] px-5 py-5 text-white shadow-[0_10px_20px_-8px_rgba(232,94,130,0.5)] hover:opacity-95"
        >
          <Link to="/track">
            <Plus className="size-4" />
            Track a link
          </Link>
        </Button>
      </div>
    </header>
  );
}
