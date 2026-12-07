'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { BarChart3, Plus, Smartphone, Store, TicketCheck } from 'lucide-react';
import { useAuth } from '@/components/auth/AuthProvider';
import { readMockProviderListings } from '@/lib/auth/mockProvider';

export default function ProviderDashboard() {
  const { session } = useAuth();
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [providerName, setProviderName] = useState('');

  useEffect(() => {
    const loadTimer = window.setTimeout(() => {
      setProviderName(session?.user.providerProfile?.businessName || 'Partner');
      setListings(readMockProviderListings());
      setLoading(false);
    }, 300);
    return () => window.clearTimeout(loadTimer);
  }, [session]);

  const activeListings = listings.filter(l => l.status === 'active').length;
  const totalClaimed = listings.reduce((sum, l) => 
    sum + l.tickets.filter(t => t.status === 'claimed' || t.status === 'used').length, 0
  );
  const footTraffic = listings.reduce((sum, l) => 
    sum + l.tickets.filter(t => t.claim?.voucher?.status === 'picked_up').length, 0
  );

  if (loading) {
    return <div className="portal-page portal-loading"><BarChart3 size={26} /> Dashboard laden...</div>;
  }

  return (
    <div className="portal-page provider-dashboard-page">
      <div className="portal-container">
      <header className="portal-header">
        <div>
          <span className="portal-eyebrow">Partneroverzicht</span>
          <h1>Goedemiddag, {providerName}</h1>
          <p>Volg uw aanbod en de tickets die al een bestemming kregen.</p>
        </div>
        <Link href="/provider/nieuw-ticket" className="portal-button">
          <Plus size={17} /> Tickets aanbieden
        </Link>
      </header>

      <div className="portal-stats">
        <div><BarChart3 size={19} /><span><strong>{activeListings}</strong><small>Actieve listings</small></span></div>
        <div><TicketCheck size={19} /><span><strong>{totalClaimed}</strong><small>Tickets geclaimd</small></span></div>
        <div><Store size={19} /><span><strong>{footTraffic}</strong><small>Afhalingen in uw zaak</small></span></div>
      </div>

      <section className="portal-section-heading"><div><span className="portal-eyebrow">Recent</span><h2>Uw listings</h2></div><Link href="/provider/mijn-listings">Alles bekijken</Link></section>
      {listings.length === 0 ? (
        <div className="portal-empty">
          <BarChart3 size={28} />
          <h3>Nog geen listings</h3>
          <p className="empty-state-desc">Maak uw eerste listing aan om tickets beschikbaar te stellen.</p>
          <Link href="/provider/nieuw-ticket" className="portal-button"><Plus size={17} /> Tickets aanbieden</Link>
        </div>
      ) : (
        <div className="portal-table-wrap">
          <table className="portal-table">
            <thead>
              <tr>
                <th>Evenement</th>
                <th>Datum</th>
                <th>Tickets</th>
                <th>Distributie</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {listings.map((listing) => {
                const claimed = listing.tickets.filter(t => t.status !== 'available').length;
                const total = listing.tickets.length;
                const statusMap = {
                  active: { label: 'Actief', className: 'active' },
                  expired: { label: 'Verlopen', className: 'expired' },
                  cancelled: { label: 'Geannuleerd', className: 'cancelled' },
                };
                const st = statusMap[listing.status] || { label: listing.status, className: 'cancelled' };

                return (
                  <tr key={listing.id}>
                    <td><strong>{listing.eventTitle}</strong></td>
                    <td>{listing.eventDate}</td>
                    <td>{claimed}/{total}</td>
                    <td>
                      <span className="portal-delivery">
                        {listing.distributionType === 'digital' ? <Smartphone size={14} /> : <Store size={14} />} {listing.distributionType === 'digital' ? 'Digitaal' : 'Ophalen'}
                      </span>
                    </td>
                    <td>
                      <span className={`portal-status ${st.className}`}>{st.label}</span>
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
