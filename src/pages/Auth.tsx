import { type FormEvent, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { AuthHeader } from '@/components/SiteHeader';
import { useAuth } from '@/store/AuthContext';

type Mode = 'login' | 'signup';

export default function Auth() {
  const { user, login, signup } = useAuth();
  const navigate = useNavigate();

  const [mode, setMode] = useState<Mode>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (user) {
    return <Navigate to="/track" replace />;
  }

  const isLogin = mode === 'login';
  const isSignup = mode === 'signup';

  function switchTo(next: Mode) {
    setMode(next);
    setError('');
  }

  function handleForgotPassword() {
    toast.info("Password reset isn't wired up in this demo — try raunakuk2016@gmail.com / restock123.");
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');

    if (isSignup && !name.trim()) {
      setError('Tell us your name.');
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError('Enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setSubmitting(true);
    window.setTimeout(() => {
      const result = isSignup ? signup({ name, email, password }) : login({ email, password });
      setSubmitting(false);

      if (!result.ok) {
        setError(result.error);
        return;
      }

      toast.success(isSignup ? `Welcome, ${result.user.name}!` : 'Welcome back!');
      navigate('/track', { replace: true });
    }, 350);
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_15%_10%,#FFF3F6_0%,#FFE4EC_45%,#FBD4E2_100%)] font-sans text-[#6B3B4A]">
      <div
        className="pointer-events-none absolute -top-16 -right-16 size-65 animate-[float-slow_9s_ease-in-out_infinite] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(255,111,145,0.18), transparent 70%)' }}
      />
      <div
        className="pointer-events-none absolute -bottom-20 -left-10 size-80 animate-[float-slow_11s_ease-in-out_infinite] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(255,111,145,0.14), transparent 70%)', animationDelay: '1.5s' }}
      />

      <AuthHeader />

      <main className="relative z-10 mx-auto max-w-[460px] px-8 pt-7 pb-24">
        <h1 className="font-heading mb-2.5 text-4xl leading-tight font-medium text-[#7A3E52]">
          {isLogin ? 'Welcome back.' : 'Join in seconds.'}
        </h1>
        <p className="mb-7.5 text-[15px] leading-relaxed font-light text-[#9A5C6D]">
          {isLogin
            ? "Log in to see everything you're watching for a restock."
            : 'Create an account to save your tracked links across devices.'}
        </p>

        <div className="mb-6.5 flex gap-1.25 rounded-2xl border border-[#B0455F]/15 bg-white/50 p-1.25">
          <button
            type="button"
            onClick={() => switchTo('login')}
            className={`flex-1 cursor-pointer rounded-xl border-none py-2.75 text-[13px] font-medium tracking-wide ${
              isLogin
                ? 'bg-gradient-to-br from-[#FF6F91] to-[#E85E82] text-white shadow-[0_8px_16px_-6px_rgba(232,94,130,0.5)]'
                : 'bg-transparent text-[#B0455F]'
            }`}
          >
            Log In
          </button>
          <button
            type="button"
            onClick={() => switchTo('signup')}
            className={`flex-1 cursor-pointer rounded-xl border-none py-2.75 text-[13px] font-medium tracking-wide ${
              isSignup
                ? 'bg-gradient-to-br from-[#FF6F91] to-[#E85E82] text-white shadow-[0_8px_16px_-6px_rgba(232,94,130,0.5)]'
                : 'bg-transparent text-[#B0455F]'
            }`}
          >
            Sign Up
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-3.5 rounded-3xl border border-white/80 bg-white/60 p-7 shadow-[0_20px_50px_-20px_rgba(176,69,95,0.25)] backdrop-blur-md"
        >
          {isSignup && (
            <div>
              <label className="mb-1.5 block text-xs text-[#B0455F]/75">Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Kiana"
                className="w-full rounded-2xl border border-[#B0455F]/20 bg-white px-4.5 py-3.75 text-[15px] text-[#6B3B4A] outline-none focus:border-[#FF6F91]/50"
              />
            </div>
          )}

          <div>
            <label className="mb-1.5 block text-xs text-[#B0455F]/75">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
              className="w-full rounded-2xl border border-[#B0455F]/20 bg-white px-4.5 py-3.75 text-[15px] text-[#6B3B4A] outline-none focus:border-[#FF6F91]/50"
            />
          </div>

          <div>
            <div className="flex items-baseline justify-between">
              <label className="mb-1.5 block text-xs text-[#B0455F]/75">Password</label>
              {isLogin && (
                <button
                  type="button"
                  onClick={handleForgotPassword}
                  className="cursor-pointer border-none bg-transparent text-[11px] text-[#B0455F]/65 underline"
                >
                  forgot?
                </button>
              )}
            </div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-2xl border border-[#B0455F]/20 bg-white px-4.5 py-3.75 text-[15px] text-[#6B3B4A] outline-none focus:border-[#FF6F91]/50"
            />
          </div>

          {error && <div className="text-[13px] text-[#C0546A]">{error}</div>}

          <button
            type="submit"
            disabled={submitting}
            className="mt-1.5 rounded-2xl border-none bg-gradient-to-br from-[#FF6F91] to-[#E85E82] p-4 text-[15px] font-medium tracking-wide text-white shadow-[0_12px_24px_-8px_rgba(232,94,130,0.55)] transition-transform hover:-translate-y-px disabled:opacity-60"
          >
            {submitting ? 'One moment…' : isLogin ? 'Log In' : 'Create Account'}
          </button>

          <div className="mt-0.5 text-center text-xs text-[#B0455F]/70">
            {isLogin ? "Don't have an account?" : 'Already have an account?'}{' '}
            <button
              type="button"
              onClick={() => switchTo(isLogin ? 'signup' : 'login')}
              className="cursor-pointer border-none bg-transparent text-[#FF6F91] underline"
            >
              {isLogin ? 'Sign up' : 'Log in'}
            </button>
          </div>
        </form>
      </main>

      <footer className="relative z-10 pb-10 text-center text-xs font-light text-[#B0455F]/60">
        made with love, for Kiana
      </footer>
    </div>
  );
}
