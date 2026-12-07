const STORAGE_KEY = 'freeticket.mock.provider-listings.v2';
const LEGACY_KEY = 'freeticket.mock.provider-listings.v1';
const CHANGE_EVENT = 'freeticket:provider-listings';
const DAY = 86_400_000;
const dateOnly = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Brussels' });
const EMPTY = [];
let lastRaw;
let snapshot;

function createDemoListings() {
  const now = Date.now();
  const iso = (days) => new Date(now + days * DAY).toISOString();
  const date = (days) => dateOnly.format(now + days * DAY);
  function event(id, title, venueName, days, distributionType, capacity, claimDays, pickups = [], options = {}) {
    return {
      id: `provider-demo-${id}`, eventTitle: title, venueName, eventDate: date(days), eventTime: '20:00',
      distributionType, status: 'active', createdAt: iso(-28), ...options,
      tickets: Array.from({ length: capacity }, (_, index) => {
        const claimed = index < claimDays.length;
        const code = id === 'kursaal' && index === 4 ? 'FT-DEMO-01' : `FT-${id.toUpperCase()}-${index + 1}`;
        const pickedUp = pickups.includes(index);
        return {
          id: `${id}-${index + 1}`,
          status: claimed ? 'claimed' : 'available',
          claim: claimed ? {
            claimedAt: iso(claimDays[index]),
            voucher: distributionType === 'physical' ? {
              code,
              expiresAt: iso(claimDays[index] + 1),
              pickedUpAt: pickedUp ? iso(claimDays[index] + 0.3) : null,
              status: pickedUp ? 'picked_up' : 'active',
            } : null,
          } : null,
        };
      }),
    };
  }
  return [
    event('kursaal', 'Avond in het Kursaal', 'Kursaal Oostende', 4, 'physical', 12, [-23, -12, -8, -4, -0.75, -0.2], [0, 1, 2, 3], {
      pickupAddress: 'Centrum Oostende', pickupHours: '10:00–18:00', pickupInstructions: 'Toon je vouchercode aan de toonbank.',
    }),
    event('film', 'Filmavond aan zee', 'De Grote Post', 8, 'digital', 10, [-20, -14, -10, -5, -2, -1, -0.5]),
    event('theater', 'Een avond improvisatie', 'De Grote Post', 13, 'physical', 8, [-1.4, -0.17], []),
    event('expo', 'Fotografie aan de kust', 'Mu.ZEE', -5, 'physical', 10, [-26, -21, -19, -15, -13, -9, -8, -6], [0, 1, 2, 4, 6, 7]),
    event('workshop', 'Keramiekatelier', 'Oostende', 21, 'digital', 6, [], [], { status: 'draft' }),
  ];
}

export function readMockProviderListings() {
  if (typeof window === 'undefined') return EMPTY;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (snapshot && raw === lastRaw) return snapshot;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      lastRaw = raw;
      snapshot = parsed;
      return snapshot;
    }
  } catch {
    if (snapshot) return snapshot;
  }
  let legacy = [];
  try {
    const stored = JSON.parse(window.localStorage.getItem(LEGACY_KEY));
    if (Array.isArray(stored)) legacy = stored.filter((listing) => !listing.id.startsWith('provider-demo-'));
  } catch {
    // The old demo data is optional.
  }
  snapshot = [...legacy, ...createDemoListings()];
  lastRaw = null;
  try {
    lastRaw = JSON.stringify(snapshot);
    window.localStorage.setItem(STORAGE_KEY, lastRaw);
  } catch {
    lastRaw = null;
  }
  return snapshot;
}

export function subscribeToMockProviderListings(onChange) {
  function onStorage(event) {
    if (event.key === STORAGE_KEY || event.key === null) onChange();
  }
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener('storage', onStorage);
  };
}

function saveListings(listings) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(listings));
  } catch {
    throw new Error('Bewaren lukt niet. Controleer of je browser lokale opslag toestaat.');
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function addMockProviderListing(form) {
  const listing = {
    ...form,
    id: `listing-${crypto.randomUUID()}`,
    createdAt: new Date().toISOString(),
    status: 'active',
    tickets: Array.from({ length: Number(form.ticketCount) }, () => ({
      id: `ticket-${crypto.randomUUID()}`,
      status: 'available',
      claim: null,
    })),
  };
  saveListings([listing, ...readMockProviderListings()]);
  return listing;
}

export function updateMockProviderListing(id, changes) {
  const listings = readMockProviderListings();
  if (!listings.some((listing) => listing.id === id)) throw new Error('Dit aanbod bestaat niet meer.');
  saveListings(listings.map((listing) => listing.id === id ? { ...listing, ...changes } : listing));
}

export function resetMockProviderListings() {
  saveListings(createDemoListings());
}

export function listingStatus(listing, now = Date.now()) {
  if (listing.status === 'active' && listing.eventDate < dateOnly.format(now)) return 'expired';
  return listing.status;
}

export function voucherStatus(voucher, now = Date.now()) {
  if (voucher.status === 'active' && Date.parse(voucher.expiresAt) <= now) return 'expired';
  return voucher.status;
}

export function listVouchers(listings) {
  return listings.flatMap((listing) => listing.tickets.flatMap(({ claim }) =>
    claim?.voucher?.code ? [{ ...claim.voucher, claimedAt: claim.claimedAt, listing }] : []
  ));
}

export function inspectMockVoucher(code, now = Date.now()) {
  const normalizedCode = code.trim().toUpperCase();
  const voucher = listVouchers(readMockProviderListings()).find((item) => item.code === normalizedCode);
  if (!voucher) throw new Error('Code niet gevonden. Controleer de vouchercode en probeer opnieuw.');
  const status = voucherStatus(voucher, now);
  if (status === 'picked_up') throw new Error('Deze afhaling is al bevestigd.');
  if (status === 'expired') throw new Error('De afhaaltermijn van deze voucher is verstreken.');
  return voucher;
}

export function confirmMockVoucher(code, now = Date.now()) {
  const voucher = inspectMockVoucher(code, now);
  const listings = readMockProviderListings();
  const pickedUpAt = new Date(now).toISOString();
  saveListings(listings.map((listing) => listing.id !== voucher.listing.id ? listing : {
    ...listing,
    tickets: listing.tickets.map((ticket) => ticket.claim?.voucher?.code !== voucher.code ? ticket : {
      ...ticket,
      claim: { ...ticket.claim, voucher: { ...ticket.claim.voucher, status: 'picked_up', pickedUpAt } },
    }),
  }));
  return voucher;
}

export function simulateMockReservation(id, now = Date.now()) {
  const listing = readMockProviderListings().find((item) => item.id === id);
  const ticket = listing?.tickets.find((item) => item.status === 'available');
  if (!listing || listingStatus(listing, now) !== 'active' || !ticket) {
    throw new Error('Dit aanbod heeft geen tickets meer beschikbaar voor een reservatie.');
  }
  const code = listing.distributionType === 'physical' ? `FT-${crypto.randomUUID().slice(0, 8).toUpperCase()}` : null;
  const claim = {
    claimedAt: new Date(now).toISOString(),
    voucher: code ? { code, status: 'active', expiresAt: new Date(now + DAY).toISOString() } : null,
  };
  updateMockProviderListing(id, {
    tickets: listing.tickets.map((item) => item.id === ticket.id ? { ...item, status: 'claimed', claim } : item),
  });
  return code;
}
