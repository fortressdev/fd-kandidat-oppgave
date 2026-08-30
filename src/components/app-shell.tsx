'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { useCampaigns } from '@/context/campaigns-context';
import { offices } from '@/data/seed';

export function AppShell({ children }: { children: ReactNode }) {
  const { currentOfficeId, setCurrentOfficeId } = useCampaigns();

  return (
    <div className="min-h-screen">
      <header className="border-b border-(--line) bg-(--card)/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4">
          <Link className="flex items-baseline gap-2 no-underline" href="/">
            <span className="font-semibold text-lg tracking-tight">Targeter</span>
            <span className="text-(--brand-muted) text-sm">Campaign planner</span>
          </Link>
          <select
            className="rounded-lg border border-(--line) bg-white px-3 py-2 text-sm"
            onChange={(event) => setCurrentOfficeId(event.target.value)}
            value={currentOfficeId}
          >
            {offices.map((office) => (
              <option key={office.id} value={office.id}>
                {office.name}
              </option>
            ))}
          </select>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-10">{children}</main>
    </div>
  );
}