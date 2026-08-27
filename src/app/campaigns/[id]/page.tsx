import Link from 'next/link';
import { notFound } from 'next/navigation';
import { seedCampaigns } from '@/data/seed';

type CampaignPageProps = {
  params: Promise<{ id: string }>;
};

export default async function CampaignPage({ params }: CampaignPageProps) {
  const { id } = await params;
  const campaign = seedCampaigns.find((item) => item.id === id);

  if (!campaign) {
    notFound();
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
        <h1 className="mt-2 font-semibold text-3xl tracking-tight">
          {campaign.name}
        </h1>
        <p className="mt-2 text-(--brand-muted) text-sm">
          Status: {campaign.status}. Build the workspace (overview, ads, budget)
          and status transitions using{' '}
          <code className="rounded bg-white px-1 py-0.5 text-xs">
            canTransition
          </code>
          . This page currently reads static seed data only.
        </p>
      </div>

      <ul className="grid gap-3">
        {campaign.ads.map((ad) => (
          <li
            className="rounded-2xl border border-(--line) bg-(--card) p-5"
            key={ad.id}
          >
            <p className="font-medium">
              {ad.platform} · {ad.placement}
            </p>
            <p className="mt-1 text-sm">{ad.headline || 'Missing headline'}</p>
            <p className="mt-1 text-(--brand-muted) text-sm">
              {ad.budgetNok.toLocaleString('nb-NO')} kr
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
