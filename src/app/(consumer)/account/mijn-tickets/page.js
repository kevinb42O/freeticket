'use client';

import { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, MapPin, Printer, ShieldCheck, Store, TicketCheck, X } from 'lucide-react';
import { formatDateLong } from '@/lib/utils';
import { useAuth } from '@/components/auth/AuthProvider';
import { readMockTickets } from '@/lib/auth/mockTickets';
import { getEventImage } from '@/lib/eventImages';

export default function MyTicketsPage() {
  const { session, status } = useAuth();
  const [selectedTicket, setSelectedTicket] = useState(null);
  const ticketDialog = useRef(null);

  useEffect(() => {
    const dialog = ticketDialog.current;
    if (selectedTicket && dialog && !dialog.open) dialog.showModal();
  }, [selectedTicket]);

  if (status === 'loading') {
    return (
      <div className="consumer-page wallet-state-page">
        <div className="wallet-state"><ShieldCheck size={28} /> Tickets laden…</div>
      </div>
    );
  }

  if (session?.activeRole !== 'consumer') {
    return (
      <div className="consumer-page wallet-state-page">
        <div className="consumer-empty-state wallet-login-state">
          <ShieldCheck size={32} strokeWidth={1.5} />
          <h2>Log eerst in</h2>
          <p className="empty-state-desc">
            Log in of maak een demoaccount aan om je tickets te bekijken.
          </p>
          <Link href="/inloggen?returnTo=%2Faccount%2Fmijn-tickets" className="consumer-button">Inloggen</Link>
        </div>
      </div>
    );
  }

  const claims = readMockTickets(session.user.id);

  return (
    <div className="consumer-page wallet-page">
      <div className="container wallet-page-inner">
      <div className="wallet-heading">
        <div><h1>Mijn tickets</h1><p>Je demotickets en afhaalvouchers worden in deze browser bewaard.</p></div>
      </div>

      {claims.length === 0 ? (
        <div className="consumer-empty-state">
          <TicketCheck size={32} strokeWidth={1.5} />
          <h2>Nog geen tickets</h2>
          <p className="empty-state-desc">
            Kies een evenement om je eerste demoticket te reserveren.
          </p>
          <Link href="/evenementen" className="consumer-button">Ontdek evenementen</Link>
        </div>
      ) : (
        <div className="ticket-wallet-grid">
          {claims.map((ticket) => (
            <article key={ticket.id} className="wallet-ticket-card">
              <button type="button" className="wallet-ticket-image" onClick={() => setSelectedTicket(ticket)} aria-label={`Open ticket voor ${ticket.eventTitle}`}>
                <Image src={getEventImage(ticket)} alt={`Sfeerbeeld van ${ticket.eventTitle}`} fill sizes="(max-width: 768px) 100vw, 420px" />
                <span className="wallet-ticket-status"><span /> Demoticket</span>
                <span className="wallet-ticket-type">{ticket.deliveryType === 'digital' ? 'Digitaal' : 'Ophalen'}</span>
              </button>
              <div className="wallet-ticket-body">
                <span className="wallet-ticket-date">{formatDateLong(ticket.eventDate)} · {ticket.eventTime}</span>
                <h2>{ticket.eventTitle}</h2>
                <div className="wallet-ticket-meta"><MapPin size={16} /><span>{ticket.venueName}<small>{ticket.venueAddress}</small></span></div>
                {ticket.deliveryType === 'physical' && (
                  <div className="wallet-pickup-preview"><Store size={16} /><span>Ophalen bij <strong>{ticket.sponsorName}</strong><small>{ticket.pickupAddress}</small></span></div>
                )}
                <div className="wallet-ticket-footer">
                  <span><small>{ticket.voucherCode ? 'Afhaalcode' : 'Ticketcode'}</small><strong>{ticket.voucherCode || ticket.ticketCode}</strong></span>
                  <button type="button" onClick={() => setSelectedTicket(ticket)}>{ticket.voucherCode ? 'Afhaaldetails' : 'Bekijk ticket'} <ArrowUpRight size={16} /></button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <dialog ref={ticketDialog} className="ticket-dialog" aria-label={selectedTicket ? `Ticket voor ${selectedTicket.eventTitle}` : 'Ticket'} onClose={() => setSelectedTicket(null)}>
        {selectedTicket && claims.some((ticket) => ticket.id === selectedTicket.id) && (
          <>
            <button type="button" className="ticket-dialog-close no-print" onClick={() => ticketDialog.current.close()} aria-label="Sluiten"><X size={20} /></button>
            <div className="print-ticket ticket-stub">
              <div className="ticket-stub-cutouts" aria-hidden="true">
                <span className="cutout cutout-left" />
                <span className="cutout cutout-right" />
              </div>
              <div className="ticket-foil-header" aria-hidden="true" />
              <div className="ticket-dialog-brand"><TicketCheck size={22} /><span>FreeTicket<small>Oostende</small></span><strong>{selectedTicket.deliveryType === 'digital' ? 'DEMOTICKET' : 'DEMOVOUCHER'}</strong></div>
              <div className="ticket-dialog-image"><Image src={getEventImage(selectedTicket)} alt="" fill sizes="620px" /></div>
              <div className="ticket-dialog-content">
                <span className="page-eyebrow">{formatDateLong(selectedTicket.eventDate)} · {selectedTicket.eventTime}</span>
                <h2>{selectedTicket.eventTitle}</h2>
                <div className="ticket-dialog-event-meta"><span><MapPin size={17} />{selectedTicket.venueName}<small>{selectedTicket.venueAddress}</small></span></div>

                <div className="ticket-code-zone">
                  <span><small>{selectedTicket.voucherCode ? 'Afhaalcode' : 'Ticketcode'}</small><strong>{selectedTicket.voucherCode || selectedTicket.ticketCode}</strong><em>Persoonlijk · niet overdraagbaar</em></span>
                </div>
                {selectedTicket.deliveryType === 'physical' ? (
                  <div className="pickup-detail-panel">
                    <div className="pickup-detail-heading"><Store size={21} /><span><small>Afhalen bij</small><strong>{selectedTicket.sponsorName}</strong></span></div>
                    <dl>
                      <div><dt>Adres</dt><dd>{selectedTicket.pickupAddress}</dd></div>
                      <div><dt>Openingsuren</dt><dd>{selectedTicket.pickupHours}</dd></div>
                      <div><dt>Afhalen vóór</dt><dd>{selectedTicket.pickupDeadline ? new Date(selectedTicket.pickupDeadline).toLocaleString('nl-BE', { dateStyle: 'long', timeStyle: 'short' }) : 'Binnen 24 uur'}</dd></div>
                    </dl>
                    <p>{selectedTicket.pickupInstructions}</p>
                  </div>
                ) : (
                  <p className="ticket-entry-note"><ShieldCheck size={17} /> Dit ticket is bedoeld voor de demonstratie.</p>
                )}

                <div className="ticket-sponsor-line">Mogelijk gemaakt door <strong>{selectedTicket.sponsorName}</strong></div>
              </div>
            </div>
            <div className="ticket-dialog-actions no-print">
              <button type="button" className="btn btn-secondary" onClick={() => ticketDialog.current.close()}>Sluiten</button>
              <button type="button" className="btn btn-primary" onClick={() => window.print()}><Printer size={17} /> {selectedTicket.deliveryType === 'digital' ? 'Print of bewaar als PDF' : 'Voucher afdrukken'}</button>
            </div>
          </>
        )}
      </dialog>

      </div>
    </div>
  );
}
