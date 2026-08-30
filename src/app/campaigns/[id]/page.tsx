'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useCampaigns } from '@/context/campaigns-context';
import { canTransition, campaignToContext } from '@/lib/status';
import type { CampaignStatus } from '@/types';

const ALL_STATUSES: CampaignStatus[] = ['draft', 'ready', 'active', 'paused', 'completed'];

export default function CampaignPage() {
  const params = useParams<{ id: string }>();
  const { campaigns, updateCampaign } = useCampaigns();
  const campaign = campaigns.find((item) => item.id === params.id);

  if (!campaign) {
    return (
      <div>
        <p className="text-sm">
          Campaign not found.{' '}
          <Link className="no-underline" href="/">
            Back to campaigns
          </Link>
        </p>
      </div>
    );
  }

  const isEditable = campaign.status === 'draft' || campaign.status === 'ready';
  const totalAdsBudget = campaign.ads.reduce((sum, ad) => sum + ad.budgetNok, 0);

  function handleAdChange(adId: string, field: 'headline' | 'body', value: string) {
    if (!campaign) return;
    const updatedAds = campaign.ads.map((ad) =>
      ad.id === adId ? { ...ad, [field]: value } : ad
    );
    updateCampaign(campaign.id, { ads: updatedAds });
  }

  function handleStatusChange(targetStatus: CampaignStatus) {
    if (!campaign) return;
    updateCampaign(campaign.id, { status: targetStatus });
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="text-(--brand-muted) text-sm">
          <Link className="no-underline" href="/">
            Campaigns
          </Link>
          <span> / {campaign.name}</span>
        </p>
        <h1 className="mt-2 font-semibold text-3xl tracking-tight">{campaign.name}</h1>
        <p className="mt-2 text-(--brand-muted) text-sm">
          Status: {campaign.status} · {campaign.startDate} → {campaign.endDate} ·{' '}
          {campaign.totalBudgetNok.toLocaleString('nb-NO')} kr
        </p>
      </div>

      <section className="rounded-2xl border border-(--line) bg-(--card) p-6">
        <h2 className="font-medium text-sm uppercase tracking-wide text-(--brand-muted)">
          Status
        </h2>
        <div className="mt-3 flex flex-wrap gap-3">
          {ALL_STATUSES.filter((status) => status !== campaign.status).map((targetStatus) => {
            const decision = canTransition(
              campaign.status,
              targetStatus,
              campaignToContext(campaign)
            );
            return (
              <div className="flex flex-col gap-1" key={targetStatus}>
                <button
                  className="rounded-full border border-(--line) px-3 py-1 text-sm disabled:cursor-not-allowed disabled:opacity-40"
                  disabled={!decision.allowed}
                  onClick={() => handleStatusChange(targetStatus)}
                  type="button"
                >
                  {targetStatus}
                </button>
                {!decision.allowed && (
                  <p className="max-w-40 text-red-600 text-xs">{decision.reason}</p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <section className="rounded-2xl border border-(--line) bg-(--card) p-6">
        <h2 className="font-medium text-sm uppercase tracking-wide text-(--brand-muted)">
          Budsjett
        </h2>
        <p className="mt-2 text-sm">
          {totalAdsBudget.toLocaleString('nb-NO')} kr fordelt av{' '}
          {campaign.totalBudgetNok.toLocaleString('nb-NO')} kr totalt
        </p>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="font-medium text-sm uppercase tracking-wide text-(--brand-muted)">
          Annonser
        </h2>
        {campaign.ads.map((ad) => (
          <div
            className="flex gap-4 rounded-2xl border border-(--line) bg-(--card) p-5"
            key={ad.id}
          >
            <Image
              alt={ad.headline || 'Annonsebilde'}
              className="h-24 w-24 shrink-0 rounded-xl object-cover"
              height={96}
              src={ad.imageUrl}
              width={96}
            />
            <div className="flex-1">
              <p className="font-medium text-sm">
                {ad.platform} · {ad.placement} · {ad.budgetNok.toLocaleString('nb-NO')} kr
              </p>
              {isEditable ? (
                <div className="mt-3 flex flex-col gap-2">
                  <input
                    className="rounded-lg border border-(--line) px-3 py-2 text-sm"
                    onChange={(event) => handleAdChange(ad.id, 'headline', event.target.value)}
                    placeholder="Overskrift"
                    value={ad.headline}
                  />
                  <textarea
                    className="rounded-lg border border-(--line) px-3 py-2 text-sm"
                    onChange={(event) => handleAdChange(ad.id, 'body', event.target.value)}
                    placeholder="Annonsetekst"
                    value={ad.body}
                  />
                </div>
              ) : (
                <div className="mt-2">
                  <p className="text-sm">{ad.headline || 'Mangler overskrift'}</p>
                  <p className="text-(--brand-muted) text-sm">{ad.body || 'Mangler tekst'}</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}