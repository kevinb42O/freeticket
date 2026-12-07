import prisma from '@/lib/db';
import { getEventImage } from '@/lib/eventImages';
import { getOostendeDate } from '@/lib/utils';
import HomeHero from '@/components/HomeHero';
import {
  HomeDiscoverSection,
  GeometricDivider,
  HomeHowSection,
  HomePartnersSection,
} from '@/components/HomeSections';

export const metadata = {
  title: 'FreeTicket Oostende — Gratis naar events in Oostende',
  description: 'Gratis tickets voor evenementen, concerten en sportwedstrijden in Oostende. Mogelijk gemaakt door lokale ondernemers.',
};

export const dynamic = 'force-dynamic';

async function getHomeData() {
  const today = getOostendeDate();
  const listings = await prisma.listing.findMany({
    where: { status: 'active', eventDate: { gte: today } },
    include: {
      provider: true,
      tickets: { where: { status: 'available' } },
    },
    orderBy: { eventDate: 'asc' },
  });

  const categoryCounts = await prisma.listing.groupBy({
    by: ['category'],
    where: { status: 'active', eventDate: { gte: today } },
  });

  const providerCount = await prisma.provider.count({ where: { isVerified: true, isActive: true } });
  const totalTickets = listings.reduce((sum, listing) => sum + listing.tickets.length, 0);
  const totalClaimed = await prisma.claim.count();

  const providers = await prisma.provider.findMany({
    where: { isVerified: true, isActive: true },
    select: { businessName: true },
    take: 8,
  });

  return {
    listings,
    categoryCounts: Object.fromEntries(categoryCounts.map((c) => [c.category, c._count])),
    stats: { providerCount, totalTickets, totalClaimed },
    providers,
  };
}

export default async function HomePage() {
  const { listings, categoryCounts, stats, providers } = await getHomeData();

  return (
    <div className="home-page">
      <HomeHero
        stats={stats}
        listings={listings.map((listing) => ({
          id: listing.id,
          eventTitle: listing.eventTitle,
          eventDescription: listing.eventDescription,
          venueName: listing.venueName,
          category: listing.category,
          providerName: listing.provider.businessName,
          ticketCount: listing.tickets.length,
          formattedDate: new Intl.DateTimeFormat('nl-BE', { day: 'numeric', month: 'short' }).format(
            new Date(`${listing.eventDate}T12:00:00`)
          ),
          image: getEventImage(listing),
        }))}
      />

      <HomeDiscoverSection
        stats={stats}
        categoryCounts={categoryCounts}
        listings={listings}
      />

      <GeometricDivider />

      <HomeHowSection />

      <HomePartnersSection providers={providers} />
    </div>
  );
}
