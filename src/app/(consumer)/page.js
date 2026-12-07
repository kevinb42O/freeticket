import { getHomeCatalog } from '@/lib/eventCatalog';
import { getEventImage } from '@/lib/eventImages';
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

export default async function HomePage() {
  const { listings, categoryCounts, stats, providers } = await getHomeCatalog();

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
