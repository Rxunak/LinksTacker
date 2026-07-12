import { RotateCw } from 'lucide-react';

interface ActionRowProps {
  updateLabel: string;
  updateColor: string;
  dividerColor: string;
  checking: boolean;
  onUpdate: () => void;
  onEdit: () => void;
  onDelete: () => void;
  compact?: boolean;
}

export function ActionRow({
  updateLabel,
  updateColor,
  dividerColor,
  checking,
  onUpdate,
  onEdit,
  onDelete,
  compact = false,
}: ActionRowProps) {
  const divider = <div className="h-3.5 w-px" style={{ background: dividerColor }} />;

  if (compact) {
    return (
      <div className="flex shrink-0 items-center gap-2.5 border-l pl-2.5" style={{ borderColor: dividerColor }}>
        <button
          type="button"
          title="Update"
          onClick={onUpdate}
          disabled={checking}
          className="cursor-pointer border-none bg-transparent text-[13px] disabled:opacity-50"
          style={{ color: updateColor }}
        >
          <RotateCw className={`size-3.5 ${checking ? 'animate-spin' : ''}`} />
        </button>
        <button
          type="button"
          title="Edit"
          onClick={onEdit}
          className="cursor-pointer border-none bg-transparent text-[13px] text-[#6B3B4A]"
        >
          ✎
        </button>
        <button
          type="button"
          title="Delete"
          onClick={onDelete}
          className="cursor-pointer border-none bg-transparent text-[13px] text-[#C0546A]"
        >
          ✕
        </button>
      </div>
    );
  }

  return (
    <div className="mt-3.5 flex items-center gap-1.5 border-t pt-3" style={{ borderColor: dividerColor }}>
      <button
        type="button"
        onClick={onUpdate}
        disabled={checking}
        className="flex flex-1 cursor-pointer items-center justify-center gap-1.5 border-none bg-transparent py-1.5 text-xs font-medium disabled:opacity-50"
        style={{ color: updateColor }}
      >
        <RotateCw className={`size-3 ${checking ? 'animate-spin' : ''}`} />
        {checking ? 'Checking…' : updateLabel}
      </button>
      {divider}
      <button
        type="button"
        onClick={onEdit}
        className="flex-1 cursor-pointer border-none bg-transparent py-1.5 text-xs font-medium text-[#6B3B4A]"
      >
        ✎ Edit
      </button>
      {divider}
      <button
        type="button"
        onClick={onDelete}
        className="flex-1 cursor-pointer border-none bg-transparent py-1.5 text-xs font-medium text-[#C0546A]"
      >
        ✕ Delete
      </button>
    </div>
  );
}
