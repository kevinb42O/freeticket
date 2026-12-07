'use client';

import { useState, useEffect } from 'react';
import { CheckCircle2, ClipboardList, Smartphone, Store } from 'lucide-react';
import { readMockProviderListings } from '@/lib/auth/mockProvider';

export default function ProviderListingsPage() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [confirmCode, setConfirmCode] = useState('');
  const [confirmResult, setConfirmResult] = useState(null);

  useEffect(() => {
    const loadTimer = window.setTimeout(() => {
      setListings(readMockProviderListings());
      setLoading(false);
    }, 300);
    return () => window.clearTimeout(loadTimer);
  }, []);

  const handleConfirmPickup = async () => {
    if (!confirmCode.trim()) return;
    await new Promise((resolve) => setTimeout(resolve, 500));
    setConfirmResult({ success: true, eventTitle: 'KV Oostende Familietribune', ticketCode: confirmCode.trim().toUpperCase() });
    setConfirmCode('');
  };

  if (loading) {
    return <div className="portal-page portal-loading"><ClipboardList size={26} /> Listings laden...</div>;
  }

  return (
    <div className="portal-page provider-listings-page">
      <div className="portal-container">
      <header className="portal-header"><div><span className="portal-eyebrow">Ticketbeheer</span><h1>Mijn listings</h1><p>Beheer uw aanbod en bevestig afhalingen in de zaak.</p></div></header>

      <section className="voucher-confirm-panel">
        <div><Store size={21} /><span><h2>Voucherafhaling bevestigen</h2><p>
          Wanneer een klant een voucher toont, voer de code hier in om de ophaling te bevestigen.
        </p></span></div>
        <div className="voucher-confirm-controls">
          <input
            className="portal-code-input"
            aria-label="Vouchercode"
            placeholder="bijv. FT-V-8X3K9"
            value={confirmCode}
            onChange={e => setConfirmCode(e.target.value)}
          />
          <button type="button" className="portal-button" onClick={handleConfirmPickup}>
            Bevestigen
          </button>
        </div>
        {confirmResult && (
          <div className="voucher-confirm-result">
            {confirmResult.success ? (
              <span>
                <CheckCircle2 size={16} /> Ophaling bevestigd voor &ldquo;{confirmResult.eventTitle}&rdquo; — ticket {confirmResult.ticketCode}
              </span>
            ) : (
              <span>{confirmResult.error}</span>
            )}
          </div>
        )}
      </section>

      <section className="portal-section-heading"><div><span className="portal-eyebrow">Overzicht</span><h2>Alle listings</h2></div></section>
      {listings.length === 0 ? (
        <div className="portal-empty">
          <ClipboardList size={28} />
          <h3>Nog geen listings</h3>
        </div>
      ) : (
        <div className="portal-table-wrap">
          <table className="portal-table">
            <thead>
              <tr>
                <th>Evenement</th>
                <th>Datum</th>
                <th>Beschikbaar</th>
                <th>Geclaimd</th>
                <th>Distributie</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {listings.map(listing => {
                const avail = listing.tickets.filter(t => t.status === 'available').length;
                const claimed = listing.tickets.filter(t => t.status !== 'available').length;
                return (
                  <tr key={listing.id}>
                    <td><strong>{listing.eventTitle}</strong></td>
                    <td>{listing.eventDate}</td>
                    <td>{avail}</td>
                    <td>{claimed}</td>
                    <td>
                      <span className="portal-delivery">{listing.distributionType === 'digital' ? <Smartphone size={14} /> : <Store size={14} />}{listing.distributionType === 'digital' ? 'Digitaal' : 'Ophalen'}</span>
                    </td>
                    <td>
                      <span className={`portal-status ${listing.status === 'active' ? 'active' : listing.status === 'expired' ? 'expired' : 'cancelled'}`}>
                        {listing.status === 'active' ? 'Actief' : listing.status === 'expired' ? 'Verlopen' : listing.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
      </div>
    </div>
  );
}
