import type { TrackedLink } from '@/types';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';

interface DeleteLinkDialogProps {
  link: TrackedLink | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: (id: string) => void;
}

export function DeleteLinkDialog({ link, open, onOpenChange, onConfirm }: DeleteLinkDialogProps) {
  function handleConfirm() {
    if (!link) return;
    onConfirm(link.id);
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="w-full max-w-[380px] rounded-[22px] bg-[#FFFBFC] p-0 px-8.5 py-9 pb-7 text-center shadow-[0_40px_80px_-30px_rgba(176,69,95,0.5)] sm:max-w-[380px]"
      >
        <div className="mx-auto mb-4.5 flex size-13 items-center justify-center rounded-full bg-[#FCE9EE] text-xl text-[#C0546A]">
          ✕
        </div>
        <DialogTitle className="font-heading mb-2.5 text-center text-[22px] font-semibold text-[#6B3B4A] italic">
          Stop tracking this?
        </DialogTitle>
        <p className="mb-6.5 text-sm leading-relaxed font-light text-[#9A5C6D]">
          &quot;{link?.name}&quot; will be removed and Kiana won&apos;t get notified about it anymore.
        </p>
        <div className="flex gap-2.5">
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="flex-1 cursor-pointer rounded-xl border border-[#B0455F]/25 bg-transparent py-3.25 text-sm font-medium text-[#B0455F]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            className="flex-1 cursor-pointer rounded-xl border-none bg-[#C0546A] py-3.25 text-sm font-medium text-white shadow-[0_10px_20px_-8px_rgba(192,84,106,0.4)]"
          >
            Delete
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
