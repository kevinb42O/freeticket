import { listVouchers, voucherStatus } from './mockProvider';

const DAY = 86_400_000;
const dateLabel = new Intl.DateTimeFormat('nl-BE', { day: 'numeric', month: 'short', timeZone: 'Europe/Brussels' });
const localDay = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Brussels' });

export function ticketCounts(listing) {
  return {
    total: listing.tickets.length,
    free: listing.tickets.filter((ticket) => ticket.status === 'available').length,
    claimed: listing.tickets.filter((ticket) => ticket.status === 'claimed' || ticket.status === 'used').length,
    pickedUp: listing.tickets.filter((ticket) => ticket.claim?.voucher?.status === 'picked_up').length,
  };
}

export function providerMetrics(listings, days, now) {
  const today = Date.parse(localDay.format(now));
  const start = today - (days - 1) * DAY;
  const step = days <= 7 ? 1 : Math.ceil(days / 8);
  const groups = Array.from({ length: Math.ceil(days / step) }, (_, index) => {
    const from = start + index * step * DAY;
    const end = Math.min(from + (step - 1) * DAY, today);
    return {
      label: dateLabel.format(from),
      range: from === end ? dateLabel.format(from) : `${dateLabel.format(from)} – ${dateLabel.format(end)}`,
      claims: 0,
      pickups: 0,
    };
  });
  function bucket(value) {
    if (!value || Date.parse(value) > now) return undefined;
    const day = Date.parse(localDay.format(new Date(value)));
    return groups[Math.floor((day - start) / (DAY * step))];
  }
  const rows = listings.map((listing) => {
    let claims = 0;
    let pickups = 0;
    for (const ticket of listing.tickets) {
      const claimGroup = bucket(ticket.claim?.claimedAt);
      if (claimGroup) {
        claims++;
        claimGroup.claims++;
      }
      const pickupGroup = bucket(ticket.claim?.voucher?.pickedUpAt);
      if (pickupGroup) {
        pickups++;
        pickupGroup.pickups++;
      }
    }
    return { listing, claims, pickups };
  });
  const vouchers = listVouchers(listings);
  const closed = vouchers.filter((voucher) => bucket(voucher.claimedAt) && Date.parse(voucher.expiresAt) <= now);
  return {
    rows, groups,
    claims: rows.reduce((total, row) => total + row.claims, 0),
    pickups: rows.reduce((total, row) => total + row.pickups, 0),
    rate: closed.length ? Math.round(100 * closed.filter((voucher) => voucher.status === 'picked_up').length / closed.length) : null,
    waiting: vouchers.filter((voucher) => voucherStatus(voucher, now) === 'active'),
  };
}
