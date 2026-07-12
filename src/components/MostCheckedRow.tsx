import type { TrackedLink } from '@/types';
import { statusMeta } from '@/lib/status';
import { ActionRow } from '@/components/ActionRow';

interface MostCheckedRowProps {
  link: TrackedLink;
  rank: number;
  checking: boolean;
  onUpdate: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export function MostCheckedRow({ link, rank, checking, onUpdate, onEdit, onDelete }: MostCheckedRowProps) {
  const meta = statusMeta(link.status);

  return (
    <div className="flex flex-wrap items-center gap-x-4.5 gap-y-2 rounded-2xl border border-[#B0455F]/10 bg-white/55 px-5 py-3.5">
      <div className="font-heading w-7 shrink-0 text-center text-xl font-semibold text-[#E85E82]">{rank}</div>
      <div className="min-w-40 flex-1">
        <div className="truncate text-sm font-medium text-[#6B3B4A]">{link.name}</div>
        <div className="mt-0.5 truncate text-xs text-[#B0455F]/60">{link.url}</div>
      </div>
      <div className="ml-auto flex shrink-0 items-center gap-4.5">
        <div className="shrink-0 text-right">
          <div className="text-[13px] font-medium text-[#7A3E52]">{link.checkCount} checks</div>
          <div className="mt-0.5 text-[11px] text-[#9A5C6D]/70">{meta.label}</div>
        </div>
        <ActionRow
          compact
          updateLabel="Update"
          updateColor="#2F8F5B"
          dividerColor="rgba(176,69,95,0.12)"
          checking={checking}
          onUpdate={onUpdate}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      </div>
    </div>
  );
}
