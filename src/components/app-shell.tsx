import Link from 'next/link';
import type { ReactNode } from 'react';

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen">
      <header className="border-b border-(--line) bg-(--card)/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4">
          <Link className="flex items-baseline gap-2 no-underline" href="/">
            <span className="font-semibold text-lg tracking-tight">Targeter</span>
            <span className="text-(--brand-muted) text-sm">Campaign planner</span>
          </Link>
          <p className="text-(--brand-muted) text-sm">
            Starter shell — wire up office switching and navigation as you go.
          </p>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-10">{children}</main>
    </div>
  );
}
