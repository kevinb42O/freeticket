'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, MapPin, Ticket } from 'lucide-react';
import { getEventImage } from '@/lib/eventImages';
import { CATEGORIES, formatDate, isDemoListing } from '@/lib/utils';

export default function EventCard({ listing, image }) {
  const category = CATEGORIES[listing.category] || CATEGORIES.other;
  const available = listing.tickets.length;

  return (
    <Link href={`/evenementen/${listing.id}`} className="event-card">
      <div className="event-card-image">
        <Image
          src={image?.src ?? getEventImage(listing)}
          alt={`Sfeerbeeld voor ${listing.eventTitle}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 400px"
          className="event-card-photo"
          style={{ objectPosition: image?.position }}
        />
        <div className="event-card-image-shade" />
        <div className="event-card-badges">
          <span className="event-photo-badge">{category.label}</span>
          <span className="event-photo-badge subtle">
            {isDemoListing(listing.id) ? 'Demo-evenement' : listing.distributionType === 'digital' ? 'Digitaal ticket' : 'Ophalen in de buurt'}
          </span>
        </div>
        <div className="event-card-availability">
          <span className="status-pulse-dot" aria-hidden="true" />
          <Ticket size={15} /> {available} beschikbaar
        </div>
      </div>
      <div className="event-card-body">
        <span className="event-card-date">
          {formatDate(listing.eventDate)} · {listing.eventTime}
        </span>
        <h2 className="event-card-title">{listing.eventTitle}</h2>
        <div className="event-card-location">
          <MapPin size={15} /> {listing.venueName}
        </div>
        <div className="event-card-footer">
          <span className="event-card-sponsor">
            <small>Aangeboden door</small>
            {listing.provider.businessName}
          </span>
          <span className="event-card-link">
            Bekijk event <ArrowUpRight size={16} />
          </span>
        </div>
      </div>
    </Link>
  );
}
