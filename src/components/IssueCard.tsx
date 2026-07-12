import type { TrackedLink } from '@/types';
import { statusMeta } from '@/lib/status';
import { ActionRow } from '@/components/ActionRow';

interface IssueCardProps {
  link: TrackedLink;
  checking: boolean;
  onUpdate: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

const ISSUE_DETAIL: Record<string, string> = {
  'link-broken': 'The page stopped responding — the retailer may have removed it.',
  expired: 'This tracking link expired and is no longer being checked.',
};

export function IssueCard({ link, checking, onUpdate, onEdit, onDelete }: IssueCardProps) {
  const meta = statusMeta(link.status);

  return (
    <div
      className="rounded-[18px] border bg-white/65 px-5.5 py-5"
      style={{ borderColor: 'rgba(161,90,46,0.25)', boxShadow: '0 12px 30px -20px rgba(161,90,46,0.25)' }}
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
      <div className="mt-3.5 text-xs leading-relaxed text-[#9A5C6D]/75">
        {ISSUE_DETAIL[link.status] ?? ''}
      </div>
      <ActionRow
        updateLabel="Retry"
        updateColor="#A15A2E"
        dividerColor="rgba(161,90,46,0.2)"
        checking={checking}
        onUpdate={onUpdate}
        onEdit={onEdit}
        onDelete={onDelete}
      />
    </div>
  );
}
