'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useCampaigns } from '@/context/campaigns-context';
import { budgetPlans, listings } from '@/data/seed';
import { allocateBudgets } from '@/lib/budget';
import { isValidHttpUrl } from '@/lib/status';
import type { Ad, Campaign } from '@/types';

export default function NewCampaignPage() {
  const router = useRouter();
  const { addCampaign, currentOfficeId } = useCampaigns();

  const officeListings = listings.filter((listing) => listing.officeId === currentOfficeId);

  const [listingId, setListingId] = useState('');
  const [planId, setPlanId] = useState('');
  const [name, setName] = useState('');
  const [destinationUrl, setDestinationUrl] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [error, setError] = useState('');

  const selectedListing = officeListings.find((item) => item.id === listingId);

  function handleListingChange(id: string) {
    setListingId(id);
    const listing = officeListings.find((item) => item.id === id);
    if (listing) {
      setName(listing.title);
      setDestinationUrl(listing.url);
    }
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError('');

    const listing = officeListings.find((item) => item.id === listingId);
    const plan = budgetPlans.find((item) => item.id === planId);

    if (!listing || !plan || !startDate || !endDate) {
      setError('Fyll ut bolig, budsjettplan og datoer.');
      return;
    }

    if (startDate >= endDate) {
      setError('Startdato må være før sluttdato.');
      return;
    }
    
    if (!isValidHttpUrl(destinationUrl)) {
      setError('Ugyldig destinasjons-URL.');
      return;
    }

    const allocation = allocateBudgets(
      plan.totalBudgetNok,
      plan.slots.map((slot) => ({ id: slot.id, share: slot.budgetShare }))
    );

    if (!allocation.ok) {
      setError(allocation.error);
      return;
    }

    const campaignId = crypto.randomUUID();

    const ads: Ad[] = plan.slots.map((slot) => {
      const amount = allocation.value.find((item) => item.id === slot.id);
      return {
        id: crypto.randomUUID(),
        campaignId,
        platform: slot.platform,
        placement: slot.placement,
        headline: listing.title,
        body: '',
        budgetNok: amount ? amount.amountNok : 0,
        imageUrl: listing.imageUrl,
      };
    });

    const campaign: Campaign = {
      id: campaignId,
      officeId: currentOfficeId,
      listingId: listing.id,
      planId: plan.id,
      name,
      destinationUrl,
      status: 'draft',
      totalBudgetNok: plan.totalBudgetNok,
      startDate,
      endDate,
      ads,
      createdAt: new Date().toISOString(),
    };

    addCampaign(campaign);
    router.push(`/campaigns/${campaign.id}`);
  }

  return (
    <div className="flex max-w-2xl flex-col gap-6">
      <div>
        <p className="text-(--brand-muted) text-sm">
          <Link className="no-underline" href="/">
            Campaigns
          </Link>
          <span> / New</span>
        </p>
        <h1 className="mt-2 font-semibold text-3xl tracking-tight">Create campaign</h1>
      </div>

      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <label className="flex flex-col gap-1 text-sm">
          Bolig
          <select
            className="rounded-lg border border-(--line) px-3 py-2"
            onChange={(event) => handleListingChange(event.target.value)}
            required
            value={listingId}
          >
            <option value="">Velg bolig...</option>
            {officeListings.map((listing) => (
              <option key={listing.id} value={listing.id}>
                {listing.title}
              </option>
            ))}
          </select>
        </label>

        {selectedListing && (
          <Image
            alt={selectedListing.title}
            className="rounded-xl object-cover"
            height={180}
            src={selectedListing.imageUrl}
            width={400}
          />
        )}

        <label className="flex flex-col gap-1 text-sm">
          Navn på kampanje
          <input
            className="rounded-lg border border-(--line) px-3 py-2"
            onChange={(event) => setName(event.target.value)}
            required
            value={name}
          />
        </label>

        <label className="flex flex-col gap-1 text-sm">
          Destinasjons-URL
          <input
            className="rounded-lg border border-(--line) px-3 py-2"
            onChange={(event) => setDestinationUrl(event.target.value)}
            required
            value={destinationUrl}
          />
        </label>

        <label className="flex flex-col gap-1 text-sm">
          Budsjettplan
          <select
            className="rounded-lg border border-(--line) px-3 py-2"
            onChange={(event) => setPlanId(event.target.value)}
            required
            value={planId}
          >
            <option value="">Velg plan...</option>
            {budgetPlans.map((plan) => (
              <option key={plan.id} value={plan.id}>
                {plan.name} ({plan.totalBudgetNok.toLocaleString('nb-NO')} kr)
              </option>
            ))}
          </select>
        </label>

        <div className="flex gap-4">
          <label className="flex flex-1 flex-col gap-1 text-sm">
            Startdato
            <input
              className="rounded-lg border border-(--line) px-3 py-2"
              onChange={(event) => setStartDate(event.target.value)}
              required
              type="date"
              value={startDate}
            />
          </label>
          <label className="flex flex-1 flex-col gap-1 text-sm">
            Sluttdato
            <input
              className="rounded-lg border border-(--line) px-3 py-2"
              onChange={(event) => setEndDate(event.target.value)}
              required
              type="date"
              value={endDate}
            />
          </label>
        </div>

        {error && <p className="text-red-600 text-sm">{error}</p>}

        <button
          className="rounded-full bg-(--brand) px-4 py-2 font-medium text-sm text-white"
          type="submit"
        >
          Opprett kampanje
        </button>
      </form>
    </div>
  );
}