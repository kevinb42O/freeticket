import Link from 'next/link';
import { SearchX } from 'lucide-react';
import prisma from '@/lib/db';
import { CATEGORIES, getOostendeDate } from '@/lib/utils';
import EventFilters from './EventFilters';
import EventCard from '@/components/EventCard';

export const metadata = {
  title: 'Evenementen — FreeTicket Oostende',
  description: 'Ontdek gratis evenementen in Oostende: sport, muziek, theater en kinderactiviteiten.',
};

export default async function EventsPage({ searchParams }) {
  const params = await searchParams;
  const category = typeof params?.cat === 'string' && Object.hasOwn(CATEGORIES, params.cat) ? params.cat : null;
  const today = getOostendeDate();

  const where = { status: 'active', eventDate: { gte: today } };
  if (category) {
    where.category = category;
  }

  const listings = await prisma.listing.findMany({
    where,
    include: {
      provider: true,
      tickets: { where: { status: 'available' } },
    },
    orderBy: { eventDate: 'asc' },
  });

  return (
    <div className="home-page events-page">
      <section className="container events-catalog">
        <header className="events-catalog-heading">
          <h1>Gratis naar evenementen in Oostende</h1>
          <p>Kies een evenement en reserveer je gratis ticket.</p>
        </header>
        <EventFilters activeCategory={category} />

        {listings.length === 0 ? (
          <div className="home-empty">
            <SearchX size={30} strokeWidth={1.5} />
            <h2>{category ? 'Geen evenementen in deze categorie' : 'Er staan nog geen evenementen gepland'}</h2>
            {category ? (
              <Link href="/evenementen" className="btn btn-primary">Toon alle evenementen</Link>
            ) : <p>Kijk binnenkort opnieuw voor nieuw aanbod.</p>}
          </div>
        ) : (
          <div className="events-grid home-events-grid">
            {listings.map((listing) => <EventCard key={listing.id} listing={listing} />)}
          </div>
        )}
      </section>
    </div>
  );
}
