import Link from 'next/link';
import { budgetPlans, listings } from '@/data/seed';

export default function NewCampaignPage() {
  return (
    <div className="flex max-w-2xl flex-col gap-6">
      <div>
        <p className="text-(--brand-muted) text-sm">
          <Link className="no-underline" href="/">
            Campaigns
          </Link>
          <span> / New</span>
        </p>
        <h1 className="mt-2 font-semibold text-3xl tracking-tight">
          Create campaign
        </h1>
        <p className="mt-2 text-(--brand-muted) text-sm">
          Replace this placeholder with a create flow. A campaign is a listing,
          a date range, and a budget plan. Creating it should instantiate ads
          from the plan using{' '}
          <code className="rounded bg-white px-1 py-0.5 text-xs">
            allocateBudgets
          </code>
          .
        </p>
      </div>

      <div className="rounded-2xl border border-dashed border-(--line) bg-(--card) p-6 text-(--brand-muted) text-sm">
        <p className="font-medium text-(--foreground)">Available in seed data</p>
        <p className="mt-2">
          {listings.length} listings · {budgetPlans.length} budget plans (
          {budgetPlans.map((plan) => plan.name).join(', ')})
        </p>
      </div>
    </div>
  );
}
