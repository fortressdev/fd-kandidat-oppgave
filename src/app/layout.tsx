import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { AppShell } from '@/components/app-shell';
import './globals.css';
import { CampaignsProvider } from '@/context/campaigns-context';


export const metadata: Metadata = {
  title: 'Targeter — Campaign planner',
  description: 'Plan paid listing campaigns for real-estate offices.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CampaignsProvider>
          <AppShell>{children}</AppShell>
        </CampaignsProvider>
      </body>
    </html>
  );
}
