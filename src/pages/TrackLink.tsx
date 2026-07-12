import { type FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { TrackLinkHeader } from "@/components/SiteHeader";
import { useTrackedLinks } from "@/store/TrackedLinksContext";
import { useAuth } from "@/store/AuthContext";
import { statusMeta } from "@/lib/status";
import { formatRelativeTime } from "@/lib/time";

const STEPS = [
  {
    n: "01",
    label: "Paste",
    copy: "Drop in the link of anything you want back in stock.",
  },
  {
    n: "02",
    label: "Wait",
    copy: "We quietly check the page for you, around the clock.",
  },
  {
    n: "03",
    label: "Buy",
    copy: "Get an email the second it's back, so you can grab it.",
  },
];

function isLikelyUrl(value: string): boolean {
  try {
    const withProtocol = /^https?:\/\//i.test(value)
      ? value
      : `https://${value}`;
    const url = new URL(withProtocol);
    return url.hostname.includes(".");
  } catch {
    return false;
  }
}

export default function TrackLink() {
  const navigate = useNavigate();
  const { addLink, alerts: allAlerts } = useTrackedLinks();
  const { user } = useAuth();
  const [url, setUrl] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // RequireAuth guarantees a session before this page ever mounts.
  if (!user) return null;

  const recentAlerts = allAlerts
    .filter((a) => a.email === user.email)
    .slice(0, 4);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!isLikelyUrl(url)) {
      toast.error(
        "That doesn't look like a valid link — paste the full product URL.",
      );
      return;
    }

    setSubmitting(true);
    const link = addLink({ name: "", url, email: user!.email });
    toast.success(
      `We'll watch "${link.name}" and email you the moment it's back.`,
    );
    navigate("/dashboard");
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_15%_10%,#FFF3F6_0%,#FFE4EC_45%,#FBD4E2_100%)] font-sans text-[#6B3B4A]">
      <div
        className="pointer-events-none absolute -top-16 -right-16 size-65 animate-[float-slow_9s_ease-in-out_infinite] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(255,111,145,0.18), transparent 70%)",
        }}
      />
      <div
        className="pointer-events-none absolute -bottom-20 -left-10 size-80 animate-[float-slow_11s_ease-in-out_infinite] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(255,111,145,0.14), transparent 70%)",
          animationDelay: "1.5s",
        }}
      />

      <TrackLinkHeader />

      <main className="relative z-10 mx-auto max-w-3xl px-8 pt-8 pb-24 text-center">
        <div className="mb-8 inline-block rounded-full border border-[#FF6F91]/40 bg-white/50 px-5 py-2 text-xs tracking-[0.25em] text-[#B0455F] uppercase">
          Made just for Kiana
        </div>

        <h1 className="font-heading mb-6 text-4xl leading-tight font-medium text-[#7A3E52] sm:text-5xl lg:text-[56px]">
          Never miss a <span className="text-[#FF6F91] italic">restock</span>{" "}
          again.
        </h1>

        <p className="mx-auto mb-11 max-w-md text-lg leading-relaxed font-light text-[#9A5C6D]">
          Paste the link of any product. We&apos;ll watch it for you — and tell
          you the moment it&apos;s back in stock, so you can grab it before
          it&apos;s gone.
        </p>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-3.5 rounded-3xl border border-white/80 bg-white/60 p-7 shadow-[0_20px_50px_-20px_rgba(176,69,95,0.25)] backdrop-blur-md"
        >
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Paste product link (e.g. the sneakers, the console...)"
            className="w-full rounded-2xl border border-[#B0455F]/20 bg-white px-5 py-4 text-[15px] text-[#6B3B4A] outline-none placeholder:text-[#9A5C6D]/70 focus:border-[#FF6F91]/50"
          />
          <div className="w-full rounded-2xl border border-[#B0455F]/15 bg-white/70 px-5 py-4 text-left text-[15px] text-[#9A5C6D]">
            Tracking for{" "}
            <span className="font-medium text-[#6B3B4A]">{user.email}</span>
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="mt-1.5 block rounded-2xl border-none bg-gradient-to-br from-[#FF6F91] to-[#E85E82] p-4 text-[15px] font-medium tracking-wide text-white shadow-[0_12px_24px_-8px_rgba(232,94,130,0.55)] transition-transform hover:-translate-y-px disabled:opacity-60"
          >
            Notify Me
          </button>
          <div className="mt-0.5 text-xs text-[#B0455F]/70">
            Signed in — we&apos;ll email the moment it&apos;s back.
          </div>
        </form>

        <div className="mt-14 flex flex-wrap justify-center gap-10">
          {STEPS.map((step) => (
            <div key={step.n} className="text-left">
              <div className="font-heading mb-1 text-[15px] font-semibold text-[#7A3E52]">
                {step.n} · {step.label}
              </div>
              <div className="max-w-[160px] text-[13px] font-light text-[#9A5C6D]">
                {step.copy}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-18 text-left">
          <div className="mb-4.5 flex items-baseline gap-2.5">
            <h2 className="font-heading text-2xl font-semibold text-[#7A3E52] italic">
              Recent Alerts
            </h2>
            <span className="text-[13px] text-[#9A5C6D]/70">
              what&apos;s happened lately
            </span>
          </div>
          <div className="flex flex-col gap-2.5">
            {recentAlerts.length === 0 && (
              <div className="rounded-2xl border border-dashed border-[#B0455F]/25 bg-white/40 px-5 py-8 text-center text-sm font-light text-[#9A5C6D]">
                No alerts yet — track a link above to get started.
              </div>
            )}
            {recentAlerts.map((alert) => {
              const meta = statusMeta(alert.status);
              return (
                <div
                  key={alert.id}
                  className="flex flex-wrap items-center gap-x-3.5 gap-y-2 rounded-2xl border border-[#B0455F]/10 bg-white/60 px-4.5 py-3.5"
                >
                  <div
                    className="size-2 shrink-0 rounded-full"
                    style={{ background: meta.dotColor }}
                  />
                  <div className="min-w-40 flex-1">
                    <div className="truncate text-sm font-medium text-[#6B3B4A]">
                      {alert.title}
                    </div>
                    <div className="mt-0.5 truncate text-xs text-[#9A5C6D]/75">
                      {alert.detail}
                    </div>
                  </div>
                  <div className="ml-auto flex shrink-0 items-center gap-3">
                    <span
                      className="shrink-0 rounded-full px-3 py-1.5 text-[11px] font-medium tracking-wide uppercase"
                      style={{ background: meta.bg, color: meta.color }}
                    >
                      {meta.label}
                    </span>
                    <span className="w-16 shrink-0 text-right text-[11px] text-[#B0455F]/55">
                      {formatRelativeTime(alert.createdAt)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>

      <footer className="relative z-10 pb-10 text-center text-xs font-light text-[#B0455F]/60">
        made with love, for Kiana
      </footer>
    </div>
  );
}
