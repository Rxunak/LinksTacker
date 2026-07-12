import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { ArrowLeft, Copy } from 'lucide-react';
import { useTrackedLinks } from '@/store/TrackedLinksContext';
import { useAuth } from '@/store/AuthContext';
import { buildRestockEmailHtml } from '@/email/restockEmailTemplate';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';

function toAbsoluteUrl(url: string): string {
  return /^https?:\/\//i.test(url) ? url : `https://${url}`;
}

export default function EmailPreview() {
  const { links: allLinks } = useTrackedLinks();
  const { user } = useAuth();
  const links = useMemo(() => allLinks.filter((l) => l.email === user?.email), [allLinks, user]);
  const defaultLink = links.find((l) => l.status === 'in-stock') ?? links[0];
  const [selectedId, setSelectedId] = useState(defaultLink?.id ?? '');
  const [recipientName, setRecipientName] = useState(user?.name ?? 'there');

  const selectedLink = links.find((l) => l.id === selectedId) ?? defaultLink;

  const html = useMemo(() => {
    if (!selectedLink) return '';
    return buildRestockEmailHtml({
      recipientName: recipientName || 'there',
      productName: selectedLink.name,
      productUrl: selectedLink.url,
      buyUrl: toAbsoluteUrl(selectedLink.url),
      stopTrackingUrl: '#',
    });
  }, [selectedLink, recipientName]);

  async function handleCopy() {
    await navigator.clipboard.writeText(html);
    toast.success('Email HTML copied to clipboard.');
  }

  return (
    <div className="min-h-screen bg-[#FDF1F4] font-sans text-[#6B3B4A]">
      <header className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-8 py-8 sm:px-16">
        <Link
          to="/dashboard"
          className="flex items-center gap-1.5 text-sm whitespace-nowrap text-[#B0455F]/75 hover:text-[#B0455F]"
        >
          <ArrowLeft className="size-4" />
          Back to dashboard
        </Link>
        <div className="font-heading text-xl font-semibold whitespace-nowrap text-[#B0455F]">
          Restock email preview
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 pb-24 sm:px-16 lg:grid-cols-[280px_1fr]">
        <div className="flex flex-col gap-5 rounded-2xl border border-[#B0455F]/10 bg-white/70 p-5 lg:sticky lg:top-8 lg:h-fit">
          <div>
            <Label className="mb-1.5 block text-xs text-[#B0455F]/70">Tracked link</Label>
            <select
              value={selectedId}
              onChange={(e) => setSelectedId(e.target.value)}
              className="w-full rounded-lg border border-[#B0455F]/20 bg-white px-3 py-2 text-sm text-[#6B3B4A] outline-none"
            >
              {links.length === 0 && <option value="">No tracked links yet</option>}
              {links.map((link) => (
                <option key={link.id} value={link.id}>
                  {link.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <Label className="mb-1.5 block text-xs text-[#B0455F]/70">Recipient name</Label>
            <Input value={recipientName} onChange={(e) => setRecipientName(e.target.value)} />
          </div>
          <Button
            type="button"
            onClick={handleCopy}
            disabled={!html}
            className="mt-1 rounded-xl bg-gradient-to-br from-[#FF6F91] to-[#E85E82] text-white hover:opacity-95"
          >
            <Copy className="size-4" />
            Copy HTML
          </Button>
          <p className="text-xs leading-relaxed text-[#9A5C6D]">
            Table-based markup with inline styles, built to survive Gmail, Outlook and Apple Mail's CSS
            stripping — this is what gets sent when a tracked link flips to <b>In Stock</b>.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-[#B0455F]/10 bg-white/40 p-3 sm:p-6">
          {html ? (
            <iframe
              title="Restock email preview"
              srcDoc={html}
              className="mx-auto h-[820px] w-full min-w-90 max-w-[700px] rounded-xl border border-[#B0455F]/10 bg-white"
            />
          ) : (
            <div className="flex h-[400px] items-center justify-center text-sm text-[#9A5C6D]">
              Track a link first to preview its restock email.
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
