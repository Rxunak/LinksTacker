import { useEffect, useState } from "react";
import type { TrackedLink } from "@/types";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

interface EditLinkDialogProps {
  link: TrackedLink | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (id: string, input: { name: string; url: string }) => void;
}

export function EditLinkDialog({
  link,
  open,
  onOpenChange,
  onSave,
}: EditLinkDialogProps) {
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");

  useEffect(() => {
    if (link) {
      setName(link.name);
      setUrl(link.url);
    }
  }, [link]);

  function handleSave() {
    if (!link) return;
    if (!name.trim() || !url.trim()) return;
    onSave(link.id, { name, url });
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="w-full max-w-105 rounded-[22px] bg-[#FFFBFC] p-0 px-8.5 py-8.5 pb-7 shadow-[0_40px_80px_-30px_rgba(176,69,95,0.5)] sm:max-w-[420px]"
      >
        <DialogTitle className="font-heading mb-5.5 text-2xl font-semibold text-[#6B3B4A] italic">
          Edit tracked link
        </DialogTitle>

        <Label className="mb-1.5 block text-xs text-[#B0455F]/70">Name</Label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mb-4 w-full rounded-xl border border-[#B0455F]/20 bg-white px-4 py-3.25 text-sm text-[#6B3B4A] outline-none focus:border-[#FF6F91]/50"
        />

        <Label className="mb-1.5 block text-xs text-[#B0455F]/70">
          Product URL
        </Label>
        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="mb-6.5 w-full rounded-xl border border-[#B0455F]/20 bg-white px-4 py-3.25 text-sm text-[#6B3B4A] outline-none focus:border-[#FF6F91]/50"
        />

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
            onClick={handleSave}
            className="flex-1 cursor-pointer rounded-xl border-none bg-gradient-to-br from-[#FF6F91] to-[#E85E82] py-3.25 text-sm font-medium text-white shadow-[0_10px_20px_-8px_rgba(232,94,130,0.5)]"
          >
            Save changes
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
