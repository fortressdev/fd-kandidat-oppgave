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
  void campaign;
  return ['Not implemented'];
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
  void from;
  void to;
  void campaign;
  return { allowed: false, reason: 'Not implemented' };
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
