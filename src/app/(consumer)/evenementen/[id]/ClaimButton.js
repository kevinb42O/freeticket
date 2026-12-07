'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { CheckCircle2, X } from 'lucide-react';
import { useAuth } from '@/components/auth/AuthProvider';
import { addMockTicket, readMockTickets } from '@/lib/auth/mockTickets';
import { DEFAULT_EEDVERKLARING, formatDateLong } from '@/lib/utils';

export default function ClaimButton({ listing }) {
  const router = useRouter();
  const { session, status } = useAuth();
  const consumerId = session?.activeRole === 'consumer' ? session.user.id : null;
  const dialogRef = useRef(null);
  const successRef = useRef(null);
  const [typedText, setTypedText] = useState('');
  const [result, setResult] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const hasReservation = readMockTickets(consumerId).some((ticket) => ticket.listingId === listing.id);
  const isExactMatch = typedText.trim() === DEFAULT_EEDVERKLARING;

  useEffect(() => {
    if (!consumerId) return;
    const url = new URL(window.location.href);
    if (url.searchParams.get('intent') !== 'claim') return;

    url.searchParams.delete('intent');
    window.history.replaceState(null, '', url);
    if (!hasReservation && !dialogRef.current.open) dialogRef.current.showModal();
  }, [consumerId, hasReservation]);

  useEffect(() => {
    if (result) successRef.current?.focus();
  }, [result]);

  function startClaim() {
    if (consumerId) {
      dialogRef.current.showModal();
    } else {
      const returnTo = `/evenementen/${listing.id}?intent=claim`;
      router.push(`/inloggen?returnTo=${encodeURIComponent(returnTo)}`);
    }
  }

  async function submitClaim(event) {
    event.preventDefault();
    if (!consumerId || !isExactMatch || saving) return;
    setSaving(true);
    setError('');

    try {
      const id = crypto.randomUUID();
      const physical = listing.distributionType === 'physical';
      const code = id.slice(0, 8).toUpperCase();
      const reservation = await addMockTicket(consumerId, {
        ...listing,
        id: `ticket-${id}`,
        listingId: listing.id,
        deliveryType: listing.distributionType,
        ticketCode: `FT-DEMO-${code}`,
        voucherCode: physical ? `FT-AF-${code}` : null,
        pickupDeadline: physical ? new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString() : null,
        status: 'active',
        claimedAt: new Date().toISOString(),
        eedverklaringText: DEFAULT_EEDVERKLARING,
      });
      setResult(reservation);
    } catch {
      setError('Je ticket kon niet worden bewaard. Controleer of je browser opslag toestaat en probeer opnieuw.');
    } finally {
      setSaving(false);
    }
  }

  function resetForm() {
    setTypedText('');
    setResult(null);
    setError('');
  }

  return (
    <>
      {hasReservation ? (
        <Link className="btn btn-primary btn-lg claim-trigger" href="/account/mijn-tickets">Bekijk je ticket</Link>
      ) : (
        <button type="button" className="btn btn-primary btn-lg claim-trigger" onClick={startClaim} disabled={status === 'loading'}>
          Reserveer gratis ticket
        </button>
      )}

      <dialog
        ref={dialogRef}
        className="claim-modal"
        aria-labelledby="claim-dialog-title"
        onClose={resetForm}
        onCancel={(event) => { if (saving) event.preventDefault(); }}
      >
        <button type="button" className="claim-close" onClick={() => dialogRef.current.close()} disabled={saving} aria-label="Sluiten">
          <X size={20} aria-hidden="true" />
        </button>

        {result ? (
          <div className="success-state">
            <CheckCircle2 size={32} className="claim-success-icon" aria-hidden="true" />
            <h2 id="claim-dialog-title" ref={successRef} tabIndex={-1} className="claim-step-title">Je demoticket is gereserveerd</h2>
            <p className="success-desc">Je vindt je ticket terug onder Mijn tickets.</p>
            <div className="community-ticket claim-result-ticket">
              <div className="community-ticket-event">{result.eventTitle}</div>
              <p>{formatDateLong(result.eventDate)} · {result.eventTime}</p>
              <p>{result.venueName}</p>
              {result.voucherCode && <p>Afhalen bij {result.sponsorName}</p>}
              <strong className="community-ticket-code">{result.voucherCode || result.ticketCode}</strong>
            </div>
            <Link href="/account/mijn-tickets" className="btn btn-primary claim-confirm-button">Naar Mijn tickets</Link>
          </div>
        ) : (
          <form onSubmit={submitClaim}>
            <h2 id="claim-dialog-title" className="claim-step-title">Solidariteitsverklaring</h2>
            <p className="claim-step-intro">FreeTicket is er voor wie anders moeilijk naar een evenement kan. Neem de verklaring over om je demoticket te reserveren.</p>
            <blockquote className="eedverklaring-statement">{DEFAULT_EEDVERKLARING}</blockquote>
            <div className="form-group">
              <label className="form-label" htmlFor="claim-statement">Neem de verklaring hierboven over</label>
              <textarea
                id="claim-statement"
                className="eedverklaring-input"
                value={typedText}
                onChange={(event) => setTypedText(event.target.value)}
                rows={3}
                required
              />
            </div>
            {error && <p className="claim-error" role="alert">{error}</p>}
            <button type="submit" className="btn btn-primary claim-confirm-button" disabled={!isExactMatch || saving}>
              {saving ? 'Ticket reserveren…' : 'Bevestig reservering'}
            </button>
          </form>
        )}
      </dialog>
    </>
  );
}
