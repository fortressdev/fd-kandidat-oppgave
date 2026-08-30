import type { Ad, Campaign, CampaignStatus, Result } from '@/types';

export type TransitionContext = {
  name: string;
  destinationUrl: string;
  startDate: string;
  endDate: string;
  totalBudgetNok: number;
  ads: Ad[];
};

export type TransitionDecision = {
  allowed: boolean;
  reason?: string;
};

const HTTP_URL = /^https?:\/\/.+/i;

export function isValidHttpUrl(value: string): boolean {
  return HTTP_URL.test(value.trim());
}

/**
 * A campaign can move from `draft` to `ready` only when it is complete:
 * - non-empty name
 * - destination URL is http(s)
 * - end date is strictly after start date
 * - at least one ad
 * - every ad has a non-empty headline and body
 * - ad budgets are non-negative integers that sum exactly to totalBudgetNok
 */
export function getReadyBlockers(campaign: TransitionContext): string[] {
  const blockers: string[] = [];

  if (campaign.name.trim() === '') {
    blockers.push('Navn mangler');
  }
  if (!isValidHttpUrl(campaign.destinationUrl)) {
    blockers.push('Ugyldig destinasjons-URL');
  }
  if (campaign.startDate >= campaign.endDate) {
    blockers.push('Startdato må være før sluttdato');
  }
  if (campaign.ads.length === 0) {
    blockers.push('Ingen annonser');
  }
  for (const ad of campaign.ads) {
    if (ad.headline.trim() === '') {
      blockers.push('Annonsens overskrift mangler');
    }
    if (ad.body.trim() === '') {
      blockers.push('Annonsens tekst mangler');
    }
  }

  const totalAdsBudget = campaign.ads.reduce((sum, ad) => sum + ad.budgetNok, 0);
  if (totalAdsBudget !== campaign.totalBudgetNok) {
    blockers.push('Annonsebudsjettene stemmer ikke med totalbudsjettet');
  }

  return blockers;
}

export function isCampaignReady(campaign: TransitionContext): boolean {
  return getReadyBlockers(campaign).length === 0;
}

/**
 * Allowed transitions:
 *
 *   draft  → ready      (only if `isCampaignReady`)
 *   ready  → active
 *   active → paused
 *   paused → active
 *   active → completed
 *   paused → completed
 *
 * `completed` is terminal. No skipping (draft → active is illegal).
 * No other backwards moves (ready → draft is illegal).
 *
 * If `to === 'ready'`, re-check completeness even when already ready
 * (so a later edit that breaks the campaign cannot stay "ready" via a no-op).
 */
export function canTransition(
  from: CampaignStatus,
  to: CampaignStatus,
  campaign: TransitionContext
): TransitionDecision {
  
    const isAllowedPair =
      (from === 'draft' && to === 'ready') ||
      (from === 'ready' && to === 'active') ||
      (from === 'active' && to === 'paused') ||
      (from === 'paused' && to === 'active') ||
      (from === 'active' && to === 'completed') ||
      (from === 'paused' && to === 'completed');
  
    if (!isAllowedPair) {
      return { allowed: false, reason: `Kan ikke gå fra ${from} til ${to}` };
    }
  
    if (to === 'ready') {
      const blockers = getReadyBlockers(campaign);
      if (blockers.length > 0) {
        return { allowed: false, reason: blockers.join(', ') };
      }
    }
  
    return { allowed: true };
  }



export function campaignToContext(
  campaign: Pick<
    Campaign,
    | 'name'
    | 'destinationUrl'
    | 'startDate'
    | 'endDate'
    | 'totalBudgetNok'
    | 'ads'
  >
): TransitionContext {
  return {
    name: campaign.name,
    destinationUrl: campaign.destinationUrl,
    startDate: campaign.startDate,
    endDate: campaign.endDate,
    totalBudgetNok: campaign.totalBudgetNok,
    ads: campaign.ads,
  };
}
