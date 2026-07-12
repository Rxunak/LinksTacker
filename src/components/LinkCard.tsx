import type { TrackedLink } from '@/types';
import { statusMeta } from '@/lib/status';
import { formatRelativeTime } from '@/lib/time';
import { ActionRow } from '@/components/ActionRow';

interface LinkCardProps {
  link: TrackedLink;
  checking: boolean;
  onUpdate: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

const VARIANTS = {
  'in-stock': {
    border: 'rgba(47,143,91,0.25)',
    shadow: '0 12px 30px -18px rgba(47,143,91,0.35)',
    divider: 'rgba(47,143,91,0.15)',
    updateColor: '#2F8F5B',
  },
  waiting: {
    border: 'rgba(176,69,95,0.15)',
    shadow: '0 12px 30px -20px rgba(176,69,95,0.2)',
    divider: 'rgba(176,69,95,0.15)',
    updateColor: '#2F8F5B',
  },
} as const;

export function LinkCard({ link, checking, onUpdate, onEdit, onDelete }: LinkCardProps) {
  const meta = statusMeta(link.status);
  const variant = VARIANTS[link.status === 'in-stock' ? 'in-stock' : 'waiting'];
  const surface = link.status === 'in-stock' ? 'bg-white/75' : 'bg-white/60';

  return (
    <div
      className={`rounded-[18px] border px-5.5 py-5 ${surface}`}
      style={{ borderColor: variant.border, boxShadow: variant.shadow }}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="truncate text-[15px] font-medium text-[#6B3B4A]">{link.name}</div>
          <div className="mt-0.5 truncate text-xs text-[#B0455F]/60">{link.url}</div>
        </div>
        <span
          className="shrink-0 rounded-full px-3 py-1.5 text-[11px] font-medium tracking-wide whitespace-nowrap uppercase"
          style={{ background: meta.bg, color: meta.color }}
        >
          {meta.label}
        </span>
      </div>
      <div className="mt-4 text-xs text-[#9A5C6D]/70">checked {formatRelativeTime(link.lastCheckedAt)}</div>
      <ActionRow
        updateLabel="Update"
        updateColor={variant.updateColor}
        dividerColor={variant.divider}
        checking={checking}
        onUpdate={onUpdate}
        onEdit={onEdit}
        onDelete={onDelete}
      />
    </div>
  );
}
