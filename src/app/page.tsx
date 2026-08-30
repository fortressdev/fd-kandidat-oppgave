'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { useCampaigns } from '@/context/campaigns-context';
import { listings } from '@/data/seed';
import type { CampaignStatus } from '@/types';

const STATUS_LABELS: Record<'all' | CampaignStatus, string> = {
  all: 'Alle',
  draft: 'Utkast',
  ready: 'Klar',
  active: 'Aktiv',
  paused: 'Pause',
  completed: 'Ferdig',
};

export default function HomePage() {
  const { campaigns, currentOfficeId } = useCampaigns();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | CampaignStatus>('all');

  const officeCampaigns = campaigns.filter((campaign) => campaign.officeId === currentOfficeId);

  const filtered = officeCampaigns.filter((campaign) => {
    const matchesSearch = campaign.name.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || campaign.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const activeCampaigns = officeCampaigns.filter((campaign) => campaign.status === 'active');
  const activeBudget = activeCampaigns.reduce((sum, campaign) => sum + campaign.totalBudgetNok, 0);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-semibold text-3xl tracking-tight">Campaigns</h1>
        </div>
        <Link
          className="inline-flex items-center justify-center rounded-full bg-(--brand) px-4 py-2 font-medium text-sm text-white no-underline"
          href="/campaigns/new"
        >
          New campaign
        </Link>
      </div>

      <section className="grid gap-4 sm:grid-cols-3">
        <Stat label="Totalt antall" value={String(officeCampaigns.length)} />
        <Stat label="Kjører nå" value={String(activeCampaigns.length)} />
        <Stat label="Budsjett (aktive)" value={`${activeBudget.toLocaleString('nb-NO')} kr`} />
      </section>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <input
          className="rounded-lg border border-(--line) px-3 py-2 text-sm"
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Søk etter kampanje..."
          value={search}
        />
        <div className="flex flex-wrap gap-2">
          {(Object.keys(STATUS_LABELS) as Array<'all' | CampaignStatus>).map((status) => (
            <button
              className="rounded-full border border-(--line) px-3 py-1 text-sm"
              key={status}
              onClick={() => setStatusFilter(status)}
              type="button"
            >
              {STATUS_LABELS[status]}
            </button>
          ))}
        </div>
      </div>

      <section className="rounded-2xl border border-(--line) bg-(--card) p-6">
        <h2 className="font-medium text-sm uppercase tracking-wide text-(--brand-muted)">
          Kampanjer ({filtered.length})
        </h2>
        <ul className="mt-4 divide-y divide-(--line)">
          {filtered.map((campaign) => {
            const listing = listings.find((item) => item.id === campaign.listingId);
            return (
              <li
                className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0"
                key={campaign.id}
              >
                <div className="flex items-center gap-3">
                  {listing && (
                    <Image
                      alt={listing.title}
                      className="h-12 w-12 shrink-0 rounded-lg object-cover"
                      height={48}
                      src={listing.imageUrl}
                      width={48}
                    />
                  )}
                  <div>
                    <p className="font-medium">{campaign.name}</p>
                    <p className="text-(--brand-muted) text-sm">
                      {campaign.status} · {campaign.totalBudgetNok.toLocaleString('nb-NO')} kr
                    </p>
                  </div>
                </div>
                <Link className="text-sm no-underline" href={`/campaigns/${campaign.id}`}>
                  Open
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-(--line) bg-(--card) p-5">
      <p className="text-(--brand-muted) text-sm">{label}</p>
      <p className="mt-2 font-semibold text-3xl">{value}</p>
    </div>
  );
}