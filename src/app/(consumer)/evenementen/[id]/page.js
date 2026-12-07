import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { CalendarDays, Clock3, MapPin, ShieldCheck, Store, TicketCheck } from 'lucide-react';
import prisma from '@/lib/db';
import { CATEGORIES, formatDateLong, getOostendeDate, isDemoListing } from '@/lib/utils';
import { getEventImage } from '@/lib/eventImages';
import ClaimButton from './ClaimButton';

export async function generateMetadata({ params }) {
  const { id } = await params;
  const listing = await prisma.listing.findUnique({ where: { id } });
  if (!listing) return { title: 'Niet gevonden — FreeTicket' };
  return {
    title: `${listing.eventTitle} — FreeTicket Oostende`,
    description: `Claim gratis tickets voor ${listing.eventTitle} bij ${listing.venueName} in Oostende.`,
  };
}

export default async function EventDetailPage({ params }) {
  const { id } = await params;
  const listing = await prisma.listing.findUnique({
    where: { id },
    include: {
      provider: true,
      tickets: true,
    },
  });

  if (!listing || listing.status === 'cancelled') {
    notFound();
  }

  const cat = CATEGORIES[listing.category] || CATEGORIES.other;
  const eventHasPassed = listing.eventDate < getOostendeDate();
  const totalTickets = listing.tickets.length;
  const availableTickets = listing.tickets.filter(t => t.status === 'available').length;
  const availablePercentage = totalTickets > 0 ? (availableTickets / totalTickets) * 100 : 0;

  const claimListing = {
    id: listing.id,
    eventTitle: listing.eventTitle,
    eventDate: listing.eventDate,
    eventTime: listing.eventTime,
    venueName: listing.venueName,
    venueAddress: listing.venueAddress,
    category: listing.category,
    distributionType: listing.distributionType,
    sponsorName: listing.provider.businessName,
    pickupAddress: listing.pickupAddress,
    pickupHours: listing.pickupHours,
    pickupInstructions: listing.pickupInstructions,
  };

  return (
    <div className="consumer-page event-detail-page">
      <div className="container">
      <div className="breadcrumb">
        <Link href="/evenementen">Evenementen</Link>
        <span className="breadcrumb-separator">›</span>
        <Link href={`/evenementen?cat=${listing.category}`}>{cat.label}</Link>
        <span className="breadcrumb-separator">›</span>
        <span className="breadcrumb-current">{listing.eventTitle}</span>
      </div>

        <div className="event-detail-hero">
          <Image
            src={getEventImage(listing)}
            alt={`Sfeerbeeld voor ${listing.eventTitle}`}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 55vw"
            className="event-detail-photo"
          />
          <div className="event-detail-photo-shade" />
          <div className="event-detail-photo-caption"><MapPin size={15} /> {listing.venueName} · Oostende</div>
        </div>

        <div className="event-detail-layout">
          <article className="event-detail-content">
            <div className="event-detail-badges">
              <span>{cat.label}</span>
              <span>{listing.distributionType === 'digital' ? 'Digitaal ticket' : 'Fysiek ophalen'}</span>
              {isDemoListing(listing.id) && <span>Demo-evenement</span>}
            </div>
            <h1>{listing.eventTitle}</h1>
            <p className="event-detail-lead">{listing.eventDescription || `Beleef ${listing.eventTitle} in ${listing.venueName}.`}</p>

            <div className="event-facts-grid">
              <div><CalendarDays size={20} /><span><small>Datum</small><strong>{formatDateLong(listing.eventDate)}</strong></span></div>
              <div><Clock3 size={20} /><span><small>Aanvang</small><strong>{listing.eventTime} uur</strong></span></div>
              <div className="wide"><MapPin size={20} /><span><small>Locatie</small><strong>{listing.venueName}</strong><em>{listing.venueAddress}</em></span></div>
            </div>

            <section className="event-practical-section">
              <span className="page-eyebrow">Praktische informatie</span>
              <h2>Zo ontvang je jouw ticket</h2>
              {listing.distributionType === 'physical' ? (
                <div className="event-delivery-panel">
                  <Store size={22} />
                  <div><strong>Ophalen bij {listing.provider.businessName}</strong><p>{listing.pickupAddress}</p><p>{listing.pickupHours}</p>{listing.pickupInstructions && <small>{listing.pickupInstructions}</small>}</div>
                </div>
              ) : (
                <div className="event-delivery-panel digital">
                  <TicketCheck size={22} />
                  <div><strong>Direct in Mijn tickets</strong><p>Na je bevestiging staat het demoticket klaar in deze browser.</p><small>Open het op je smartphone of druk het af als PDF.</small></div>
                </div>
              )}
              <div className="event-trust-note"><ShieldCheck size={18} /><p><strong>Persoonlijk en veilig</strong><span>Je ticketcode is uniek en wordt nooit publiek gedeeld.</span></p></div>
            </section>
          </article>

          <aside className="event-booking-card">
            <div className="event-booking-heading"><span>Jouw gratis ticket</span><strong>€ 0</strong></div>
            <div className="event-booking-facts">
              <div><CalendarDays size={17} /><span>{formatDateLong(listing.eventDate)}</span></div>
              <div><Clock3 size={17} /><span>{listing.eventTime} uur</span></div>
              <div><MapPin size={17} /><span>{listing.venueName}</span></div>
            </div>
            <div className="availability-bar">
            <div className="availability-text">
                <span className={availableTickets > 0 ? 'available' : 'unavailable'}>
                {availableTickets > 0
                  ? `${availableTickets} van ${totalTickets} tickets beschikbaar`
                  : 'Alle tickets zijn geclaimd'
                }
              </span>
            </div>
            <div className="availability-track">
              <div className="availability-fill" style={{ width: `${availablePercentage}%` }} />
            </div>
          </div>
          {availableTickets > 0 && listing.status === 'active' && !eventHasPassed ? (
              <ClaimButton listing={claimListing} />
          ) : (
            <button className="btn btn-primary btn-lg event-booking-disabled" disabled>
              {eventHasPassed || listing.status === 'expired' ? 'Evenement verlopen' : 'Geen tickets beschikbaar'}
            </button>
          )}
            <p className="event-booking-reassurance"><ShieldCheck size={15} /> Je reserveert een demoticket zonder betaling.</p>
            <div className="event-sponsor"><small>Mogelijk gemaakt door</small><strong>{listing.provider.businessName}</strong><span>{listing.provider.address}, {listing.provider.city}</span></div>
          </aside>
        </div>
      </div>
      <div className="event-detail-bottom-space" />
    </div>
  );
}
