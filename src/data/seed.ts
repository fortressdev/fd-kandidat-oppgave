import type { BudgetPlan, Campaign, Listing, Office } from '@/types';

export const offices: Office[] = [
  { id: 'office-oslo', name: 'Havn Megling Oslo', city: 'Oslo' },
  { id: 'office-bergen', name: 'Havn Megling Bergen', city: 'Bergen' },
];

export const listings: Listing[] = [
  {
    id: 'listing-frogner',
    officeId: 'office-oslo',
    title: 'Lys hjørneleilighet på Frogner',
    address: 'Gyldenløves gate 12',
    city: 'Oslo',
    priceNok: 8_950_000,
    bedrooms: 3,
    imageUrl:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    url: 'https://example.com/listings/frogner-12',
  },
  {
    id: 'listing-grunerlokka',
    officeId: 'office-oslo',
    title: 'Loft med takterrasse på Grünerløkka',
    address: 'Thorvald Meyers gate 48',
    city: 'Oslo',
    priceNok: 6_450_000,
    bedrooms: 2,
    imageUrl:
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80',
    url: 'https://example.com/listings/grunerlokka-48',
  },
  {
    id: 'listing-majorstuen',
    officeId: 'office-oslo',
    title: 'Klassisk bygård ved Majorstuen',
    address: 'Valkyriegata 9',
    city: 'Oslo',
    priceNok: 7_200_000,
    bedrooms: 3,
    imageUrl:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    url: 'https://example.com/listings/majorstuen-9',
  },
  {
    id: 'listing-paradis',
    officeId: 'office-bergen',
    title: 'Enebolig med sjøutsikt i Paradis',
    address: 'Paradisveien 22',
    city: 'Bergen',
    priceNok: 11_500_000,
    bedrooms: 5,
    imageUrl:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
    url: 'https://example.com/listings/paradis-22',
  },
  {
    id: 'listing-sandviken',
    officeId: 'office-bergen',
    title: 'Sjøbodloft i Sandviken',
    address: 'Sjøgaten 15',
    city: 'Bergen',
    priceNok: 4_890_000,
    bedrooms: 2,
    imageUrl:
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    url: 'https://example.com/listings/sandviken-15',
  },
  {
    id: 'listing-fana',
    officeId: 'office-bergen',
    title: 'Familiebolig nær skog og skole i Fana',
    address: 'Fanaveien 104',
    city: 'Bergen',
    priceNok: 6_750_000,
    bedrooms: 4,
    imageUrl:
      'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&w=1200&q=80',
    url: 'https://example.com/listings/fana-104',
  },
];

export const budgetPlans: BudgetPlan[] = [
  {
    id: 'plan-small',
    name: 'Synlighet',
    totalBudgetNok: 5_000,
    slots: [
      { id: 'small-meta-feed', platform: 'meta', placement: 'feed', budgetShare: 0.7 },
      {
        id: 'small-meta-stories',
        platform: 'meta',
        placement: 'stories',
        budgetShare: 0.3,
      },
    ],
  },
  {
    id: 'plan-medium',
    name: 'Bred dekning',
    totalBudgetNok: 15_000,
    slots: [
      { id: 'medium-meta-feed', platform: 'meta', placement: 'feed', budgetShare: 0.4 },
      {
        id: 'medium-meta-stories',
        platform: 'meta',
        placement: 'stories',
        budgetShare: 0.2,
      },
      { id: 'medium-google-search', platform: 'google', placement: 'search', budgetShare: 0.4 },
    ],
  },
  {
    id: 'plan-large',
    name: 'Full kampanje',
    totalBudgetNok: 30_000,
    slots: [
      { id: 'large-meta-feed', platform: 'meta', placement: 'feed', budgetShare: 0.35 },
      {
        id: 'large-meta-stories',
        platform: 'meta',
        placement: 'stories',
        budgetShare: 0.15,
      },
      { id: 'large-google-search', platform: 'google', placement: 'search', budgetShare: 0.5 },
    ],
  },
];

/**
 * Example campaigns so the list is not empty on first load.
 * Treat these as seed data — copy them into app state rather than mutating this array.
 */
export const seedCampaigns: Campaign[] = [
  {
    id: 'campaign-frogner-draft',
    officeId: 'office-oslo',
    listingId: 'listing-frogner',
    planId: 'plan-medium',
    name: 'Frogner — visningsuke',
    destinationUrl: 'https://example.com/listings/frogner-12',
    status: 'draft',
    totalBudgetNok: 15_000,
    startDate: '2026-09-01',
    endDate: '2026-09-21',
    createdAt: '2026-08-20T09:00:00.000Z',
    ads: [
      {
        id: 'ad-frogner-feed',
        campaignId: 'campaign-frogner-draft',
        platform: 'meta',
        placement: 'feed',
        headline: 'Lys hjørneleilighet på Frogner',
        body: '',
        budgetNok: 6_000,
        imageUrl: listings[0].imageUrl,
      },
      {
        id: 'ad-frogner-stories',
        campaignId: 'campaign-frogner-draft',
        platform: 'meta',
        placement: 'stories',
        headline: 'Ny visning denne uken',
        body: 'Tre soverom, balkong og kveldssol. Velkommen til visning.',
        budgetNok: 3_000,
        imageUrl: listings[0].imageUrl,
      },
      {
        id: 'ad-frogner-search',
        campaignId: 'campaign-frogner-draft',
        platform: 'google',
        placement: 'search',
        headline: 'Leilighet Frogner — 8.95 mill',
        body: 'Klassisk bygård. Se bilder og planløsning.',
        budgetNok: 6_000,
        imageUrl: listings[0].imageUrl,
      },
    ],
  },
  {
    id: 'campaign-paradis-active',
    officeId: 'office-bergen',
    listingId: 'listing-paradis',
    planId: 'plan-large',
    name: 'Paradis — høstsalg',
    destinationUrl: 'https://example.com/listings/paradis-22',
    status: 'active',
    totalBudgetNok: 30_000,
    startDate: '2026-08-10',
    endDate: '2026-09-10',
    createdAt: '2026-08-08T11:30:00.000Z',
    ads: [
      {
        id: 'ad-paradis-feed',
        campaignId: 'campaign-paradis-active',
        platform: 'meta',
        placement: 'feed',
        headline: 'Enebolig med sjøutsikt i Paradis',
        body: 'Fem soverom, hage og kort vei til sjøen.',
        budgetNok: 10_500,
        imageUrl: listings[3].imageUrl,
      },
      {
        id: 'ad-paradis-stories',
        campaignId: 'campaign-paradis-active',
        platform: 'meta',
        placement: 'stories',
        headline: 'Åpen visning søndag',
        body: 'Kom og se eiendommen i naturlig lys.',
        budgetNok: 4_500,
        imageUrl: listings[3].imageUrl,
      },
      {
        id: 'ad-paradis-search',
        campaignId: 'campaign-paradis-active',
        platform: 'google',
        placement: 'search',
        headline: 'Enebolig Paradis Bergen',
        body: 'Sjøutsikt, 5 soverom. Se prospekt.',
        budgetNok: 15_000,
        imageUrl: listings[3].imageUrl,
      },
    ],
  },
  {
    id: 'campaign-sandviken-paused',
    officeId: 'office-bergen',
    listingId: 'listing-sandviken',
    planId: 'plan-small',
    name: 'Sandviken — sjøbodloft',
    destinationUrl: 'https://example.com/listings/sandviken-15',
    status: 'paused',
    totalBudgetNok: 5_000,
    startDate: '2026-08-01',
    endDate: '2026-08-31',
    createdAt: '2026-07-28T08:15:00.000Z',
    ads: [
      {
        id: 'ad-sandviken-feed',
        campaignId: 'campaign-sandviken-paused',
        platform: 'meta',
        placement: 'feed',
        headline: 'Sjøbodloft i Sandviken',
        body: 'To soverom og brygge rett utenfor døren.',
        budgetNok: 3_500,
        imageUrl: listings[4].imageUrl,
      },
      {
        id: 'ad-sandviken-stories',
        campaignId: 'campaign-sandviken-paused',
        platform: 'meta',
        placement: 'stories',
        headline: 'Unik sjøbod i Bergen',
        body: 'Begrenset visning — ta kontakt for time.',
        budgetNok: 1_500,
        imageUrl: listings[4].imageUrl,
      },
    ],
  },
];
