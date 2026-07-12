import { useMemo, useState } from 'react';
import { toast } from 'sonner';
import { DashboardHeader } from '@/components/SiteHeader';
import { LinkCard } from '@/components/LinkCard';
import { IssueCard } from '@/components/IssueCard';
import { MostCheckedRow } from '@/components/MostCheckedRow';
import { EditLinkDialog } from '@/components/EditLinkDialog';
import { DeleteLinkDialog } from '@/components/DeleteLinkDialog';
import { useTrackedLinks } from '@/store/TrackedLinksContext';
import { useAuth } from '@/store/AuthContext';
import type { TrackedLink } from '@/types';

type Modal = { type: 'edit' | 'delete'; link: TrackedLink } | null;

function EmptySection({ border, children }: { border: string; children: React.ReactNode }) {
  return (
    <div
      className="rounded-[18px] border border-dashed bg-white/40 px-8 py-8 text-center text-sm font-light text-[#9A5C6D]"
      style={{ borderColor: border }}
    >
      {children}
    </div>
  );
}

export default function Dashboard() {
  const { links: allLinks, checkingIds, editLink, deleteLink, recheckLink } = useTrackedLinks();
  const { user } = useAuth();
  const [modal, setModal] = useState<Modal>(null);

  const links = useMemo(() => allLinks.filter((l) => l.email === user?.email), [allLinks, user]);

  const inStockLinks = useMemo(() => links.filter((l) => l.status === 'in-stock'), [links]);
  const waitingLinks = useMemo(() => links.filter((l) => l.status === 'waiting'), [links]);
  const issueLinks = useMemo(
    () => links.filter((l) => l.status === 'link-broken' || l.status === 'expired'),
    [links]
  );
  const mostCheckedLinks = useMemo(
    () =>
      [...links]
        .filter((l) => l.checkCount > 0)
        .sort((a, b) => b.checkCount - a.checkCount)
        .slice(0, 5),
    [links]
  );

  function handleUpdate(link: TrackedLink) {
    recheckLink(link.id);
  }

  function handleSave(id: string, input: { name: string; url: string }) {
    editLink(id, input);
    toast.success('Saved changes.');
  }

  function handleDelete(id: string) {
    const link = links.find((l) => l.id === id);
    deleteLink(id);
    toast.success(link ? `Stopped tracking "${link.name}".` : 'Removed.');
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_15%_0%,#FFF3F6_0%,#FFE4EC_45%,#FBD4E2_100%)] font-sans text-[#6B3B4A]">
      <DashboardHeader />

      <main className="mx-auto max-w-5xl px-8 pt-5 pb-24 sm:px-16">
        <section className="mb-12">
          <div className="mb-4.5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h2 className="font-heading text-[26px] font-semibold whitespace-nowrap text-[#2F8F5B] italic">In Stock</h2>
            <span className="text-[13px] text-[#9A5C6D]/70">go get it before it&apos;s gone</span>
          </div>
          {inStockLinks.length === 0 ? (
            <EmptySection border="rgba(47,143,91,0.25)">
              Nothing&apos;s in stock yet — sit tight, we&apos;re watching.
            </EmptySection>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {inStockLinks.map((link) => (
                <LinkCard
                  key={link.id}
                  link={link}
                  checking={checkingIds.has(link.id)}
                  onUpdate={() => handleUpdate(link)}
                  onEdit={() => setModal({ type: 'edit', link })}
                  onDelete={() => setModal({ type: 'delete', link })}
                />
              ))}
            </div>
          )}
        </section>

        <section className="mb-12">
          <div className="mb-4.5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h2 className="font-heading text-[26px] font-semibold whitespace-nowrap text-[#B0455F] italic">
              Waiting for Restock
            </h2>
            <span className="text-[13px] text-[#9A5C6D]/70">still out of stock</span>
          </div>
          {waitingLinks.length === 0 ? (
            <EmptySection border="rgba(176,69,95,0.25)">
              Nothing waiting right now — every link is either in stock or not tracked yet.
            </EmptySection>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {waitingLinks.map((link) => (
                <LinkCard
                  key={link.id}
                  link={link}
                  checking={checkingIds.has(link.id)}
                  onUpdate={() => handleUpdate(link)}
                  onEdit={() => setModal({ type: 'edit', link })}
                  onDelete={() => setModal({ type: 'delete', link })}
                />
              ))}
            </div>
          )}
        </section>

        <section className="mb-12">
          <div className="mb-4.5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h2 className="font-heading text-[26px] font-semibold whitespace-nowrap text-[#7A3E52] italic">Most Checked</h2>
            <span className="text-[13px] text-[#9A5C6D]/70">the ones you can&apos;t stop refreshing</span>
          </div>
          {mostCheckedLinks.length === 0 ? (
            <EmptySection border="rgba(176,69,95,0.25)">
              No history yet — links you check often will show up here.
            </EmptySection>
          ) : (
            <div className="flex flex-col gap-2.5">
              {mostCheckedLinks.map((link, i) => (
                <MostCheckedRow
                  key={link.id}
                  link={link}
                  rank={i + 1}
                  checking={checkingIds.has(link.id)}
                  onUpdate={() => handleUpdate(link)}
                  onEdit={() => setModal({ type: 'edit', link })}
                  onDelete={() => setModal({ type: 'delete', link })}
                />
              ))}
            </div>
          )}
        </section>

        {issueLinks.length > 0 && (
          <section>
            <div className="mb-4.5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h2 className="font-heading text-[26px] font-semibold whitespace-nowrap text-[#A15A2E] italic">Link Issues</h2>
              <span className="text-[13px] text-[#9A5C6D]/70">these need a look</span>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {issueLinks.map((link) => (
                <IssueCard
                  key={link.id}
                  link={link}
                  checking={checkingIds.has(link.id)}
                  onUpdate={() => handleUpdate(link)}
                  onEdit={() => setModal({ type: 'edit', link })}
                  onDelete={() => setModal({ type: 'delete', link })}
                />
              ))}
            </div>
          </section>
        )}
      </main>

      <EditLinkDialog
        link={modal?.type === 'edit' ? modal.link : null}
        open={modal?.type === 'edit'}
        onOpenChange={(open) => !open && setModal(null)}
        onSave={handleSave}
      />
      <DeleteLinkDialog
        link={modal?.type === 'delete' ? modal.link : null}
        open={modal?.type === 'delete'}
        onOpenChange={(open) => !open && setModal(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
