import { cache } from 'react';
import demoEvents from '../../prisma/demo-events';
import demoProviders from '../../prisma/demo-providers';
import prisma from '@/lib/db';
import { getOostendeDate } from '@/lib/utils';

const demoMode = process.env.FREETICKET_DEMO === '1';

const demoPartners = new Map(demoProviders.map(({ businessName, address, city, postalCode, businessHours }) => [
  businessName,
  { businessName, address, city, postalCode, businessHours },
]));
const demoPartnerNames = demoProviders.slice(0, 8).map(({ businessName }) => ({ businessName }));

const demoListings = demoEvents.map(({ partner, places, ...event }) => {
  const provider = demoPartners.get(partner);
  const pickup = event.distributionType === 'physical'
    ? {
        pickupAddress: `${provider.address}, ${provider.postalCode} ${provider.city}`,
        pickupHours: provider.businessHours,
        pickupInstructions: 'Toon je afhaalcode aan de toonbank.',
      }
    : {};

  return {
    ...event,
    ...pickup,
    status: 'active',
    provider,
    tickets: Array.from({ length: places }, () => ({ status: 'available' })),
  };
}).sort((first, second) => first.eventDate.localeCompare(second.eventDate));

export async function getUpcomingListings(category) {
  const today = getOostendeDate();

  if (demoMode) {
    return demoListings.filter((listing) =>
      listing.eventDate >= today && (!category || listing.category === category)
    );
  }

  return prisma.listing.findMany({
    where: { status: 'active', eventDate: { gte: today }, category },
    include: {
      provider: true,
      tickets: { where: { status: 'available' } },
    },
    orderBy: { eventDate: 'asc' },
  });
}

export const getEventListing = cache(async (id) => {
  if (demoMode) return demoListings.find((listing) => listing.id === id);

  return prisma.listing.findUnique({
    where: { id },
    include: { provider: true, tickets: true },
  });
});

export async function getHomeCatalog() {
  const where = { isVerified: true, isActive: true };
  const [listings, providerCount, totalClaimed, providers] = await Promise.all([
    getUpcomingListings(),
    demoMode ? demoPartners.size : prisma.provider.count({ where }),
    demoMode ? 0 : prisma.claim.count(),
    demoMode ? demoPartnerNames : prisma.provider.findMany({
      where,
      select: { businessName: true },
      take: 8,
    }),
  ]);
  const categoryCounts = new Map();
  let totalTickets = 0;
  for (const listing of listings) {
    categoryCounts.set(listing.category, (categoryCounts.get(listing.category) ?? 0) + 1);
    totalTickets += listing.tickets.length;
  }

  return {
    listings,
    categoryCounts: Object.fromEntries(categoryCounts),
    stats: { providerCount, totalTickets, totalClaimed },
    providers,
  };
}
