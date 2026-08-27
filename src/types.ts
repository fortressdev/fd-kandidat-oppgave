export type Result<T> =
  | { ok: true; value: T }
  | { ok: false; error: string };

export type Office = {
  id: string;
  name: string;
  city: string;
};

export type Listing = {
  id: string;
  officeId: string;
  title: string;
  address: string;
  city: string;
  priceNok: number;
  bedrooms: number;
  imageUrl: string;
  url: string;
};

export type AdPlatform = 'meta' | 'google';
export type AdPlacement = 'feed' | 'stories' | 'search';

export type PlanSlot = {
  id: string;
  platform: AdPlatform;
  placement: AdPlacement;
  /** Fraction of the plan budget, 0–1. All slots on a plan must sum to 1. */
  budgetShare: number;
};

export type BudgetPlan = {
  id: string;
  name: string;
  totalBudgetNok: number;
  slots: PlanSlot[];
};

export type CampaignStatus =
  | 'draft'
  | 'ready'
  | 'active'
  | 'paused'
  | 'completed';

export type Ad = {
  id: string;
  campaignId: string;
  platform: AdPlatform;
  placement: AdPlacement;
  headline: string;
  body: string;
  budgetNok: number;
  imageUrl: string;
};

export type Campaign = {
  id: string;
  officeId: string;
  listingId: string;
  planId: string;
  name: string;
  destinationUrl: string;
  status: CampaignStatus;
  totalBudgetNok: number;
  startDate: string;
  endDate: string;
  ads: Ad[];
  createdAt: string;
};
