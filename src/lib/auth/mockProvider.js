const STORAGE_KEY = 'freeticket.mock.provider-listings.v1';

const DEMO_LISTINGS = [
  {
    id: 'provider-demo-1',
    eventTitle: 'Live in Kursaal Oostende',
    eventDate: '2026-08-22',
    eventTime: '20:00',
    venueName: 'Kursaal Oostende',
    category: 'music',
    distributionType: 'digital',
    status: 'active',
    tickets: [
      { id: 'd1', status: 'claimed', claim: null },
      { id: 'd2', status: 'available', claim: null },
      { id: 'd3', status: 'available', claim: null },
    ],
  },
  {
    id: 'provider-demo-2',
    eventTitle: 'KV Oostende Familietribune',
    eventDate: '2026-09-06',
    eventTime: '15:00',
    venueName: 'Diaz Arena',
    category: 'sport',
    distributionType: 'physical',
    status: 'active',
    tickets: [
      { id: 's1', status: 'claimed', claim: { voucher: { status: 'picked_up' } } },
      { id: 's2', status: 'claimed', claim: { voucher: { status: 'active' } } },
      { id: 's3', status: 'available', claim: null },
      { id: 's4', status: 'available', claim: null },
    ],
  },
];

export function readMockProviderListings() {
  if (typeof window === 'undefined') return [];
  try {
    const stored = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
    return Array.isArray(stored) ? stored : DEMO_LISTINGS;
  } catch {
    return DEMO_LISTINGS;
  }
}

export function addMockProviderListing(form) {
  const listings = readMockProviderListings();
  const listing = {
    ...form,
    id: `listing-${crypto.randomUUID()}`,
    status: 'active',
    tickets: Array.from({ length: Number(form.ticketCount) }, (_, index) => ({
      id: `ticket-${index}-${crypto.randomUUID()}`,
      status: 'available',
      claim: null,
    })),
  };
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify([listing, ...listings]));
  return listing;
}