import { describe, expect, it } from 'vitest';
import {
  canTransition,
  getReadyBlockers,
  isCampaignReady,
  type TransitionContext,
} from '@/lib/status';
import type { Ad } from '@/types';

const completeAd = (overrides: Partial<Ad> = {}): Ad => ({
  id: 'ad-1',
  campaignId: 'c-1',
  platform: 'meta',
  placement: 'feed',
  headline: 'Lys leilighet på Frogner',
  body: 'Velkommen til visning.',
  budgetNok: 5_000,
  imageUrl: 'https://example.com/photo.jpg',
  ...overrides,
});

const completeCampaign = (
  overrides: Partial<TransitionContext> = {}
): TransitionContext => ({
  name: 'Frogner visningsuke',
  destinationUrl: 'https://example.com/listings/frogner-12',
  startDate: '2026-09-01',
  endDate: '2026-09-21',
  totalBudgetNok: 5_000,
  ads: [completeAd()],
  ...overrides,
});

describe('isCampaignReady', () => {
  it('accepts a complete campaign', () => {
    expect(isCampaignReady(completeCampaign())).toBe(true);
    expect(getReadyBlockers(completeCampaign())).toEqual([]);
  });

  it('requires name, url, dates, ads, copy, and exact budget', () => {
    expect(getReadyBlockers(completeCampaign({ name: '  ' })).length).toBeGreaterThan(
      0
    );
    expect(
      getReadyBlockers(completeCampaign({ destinationUrl: 'ftp://files.local' }))
        .length
    ).toBeGreaterThan(0);
    expect(
      getReadyBlockers(
        completeCampaign({ startDate: '2026-09-21', endDate: '2026-09-21' })
      ).length
    ).toBeGreaterThan(0);
    expect(getReadyBlockers(completeCampaign({ ads: [] })).length).toBeGreaterThan(0);
    expect(
      getReadyBlockers(
        completeCampaign({ ads: [completeAd({ headline: '' })] })
      ).length
    ).toBeGreaterThan(0);
    expect(
      getReadyBlockers(
        completeCampaign({
          ads: [completeAd({ budgetNok: 4_000 })],
        })
      ).length
    ).toBeGreaterThan(0);
  });
});

describe('canTransition', () => {
  const ready = completeCampaign();

  it('allows the documented happy path', () => {
    expect(canTransition('draft', 'ready', ready).allowed).toBe(true);
    expect(canTransition('ready', 'active', ready).allowed).toBe(true);
    expect(canTransition('active', 'paused', ready).allowed).toBe(true);
    expect(canTransition('paused', 'active', ready).allowed).toBe(true);
    expect(canTransition('active', 'completed', ready).allowed).toBe(true);
    expect(canTransition('paused', 'completed', ready).allowed).toBe(true);
  });

  it('blocks illegal jumps and terminal completed', () => {
    expect(canTransition('draft', 'active', ready).allowed).toBe(false);
    expect(canTransition('ready', 'draft', ready).allowed).toBe(false);
    expect(canTransition('completed', 'active', ready).allowed).toBe(false);
    expect(canTransition('completed', 'completed', ready).allowed).toBe(false);
  });

  it('blocks draft → ready when the campaign is incomplete', () => {
    const incomplete = completeCampaign({ ads: [completeAd({ body: '' })] });
    const decision = canTransition('draft', 'ready', incomplete);
    expect(decision.allowed).toBe(false);
    expect(decision.reason).toBeTruthy();
  });
});
