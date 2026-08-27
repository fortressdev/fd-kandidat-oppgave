import Link from 'next/link';
import { budgetPlans, listings, offices, seedCampaigns } from '@/data/seed';

export default function HomePage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-semibold text-3xl tracking-tight">Campaigns</h1>
          <p className="mt-2 max-w-xl text-(--brand-muted) text-sm">
            Build the office-scoped campaign list, stats, and create flow
            described in the README. Seed data is ready in{' '}
            <code className="rounded bg-white px-1 py-0.5 text-xs">
              src/data/seed.ts
            </code>
            .
          </p>
        </div>
        <Link
          className="inline-flex items-center justify-center rounded-full bg-(--brand) px-4 py-2 font-medium text-sm text-white no-underline"
          href="/campaigns/new"
        >
          New campaign
        </Link>
      </div>

      <section className="grid gap-4 sm:grid-cols-3">
        <Stat
          label="Offices in seed"
          value={String(offices.length)}
        />
        <Stat
          label="Listings in seed"
          value={String(listings.length)}
        />
        <Stat
          label="Budget plans"
          value={String(budgetPlans.length)}
        />
      </section>

      <section className="rounded-2xl border border-(--line) bg-(--card) p-6">
        <h2 className="font-medium text-sm uppercase tracking-wide text-(--brand-muted)">
          Seed campaigns ({seedCampaigns.length})
        </h2>
        <ul className="mt-4 divide-y divide-(--line)">
          {seedCampaigns.map((campaign) => (
            <li
              className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0"
              key={campaign.id}
            >
              <div>
                <p className="font-medium">{campaign.name}</p>
                <p className="text-(--brand-muted) text-sm">
                  {campaign.status} · {campaign.totalBudgetNok.toLocaleString('nb-NO')} kr
                </p>
              </div>
              <Link
                className="text-sm no-underline"
                href={`/campaigns/${campaign.id}`}
              >
                Open
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-(--brand-muted) text-sm">
          This list is static. Replace it with app state that can be created,
          updated, filtered, and persisted.
        </p>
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
