import prisma from '@/lib/db';
import Link from 'next/link';
import { AlertTriangle, Building2, CheckCircle2, ClipboardList, Settings, Smartphone, Store, TicketCheck, UsersRound } from 'lucide-react';

export default async function AdminDashboard() {
  const [
    providerCount,
    consumerCount,
    listingCount,
    activeListings,
    ticketCount,
    availableTickets,
    claimCount,
    voucherPickups,
    pendingReports,
  ] = await Promise.all([
    prisma.provider.count({ where: { isActive: true } }),
    prisma.consumer.count(),
    prisma.listing.count(),
    prisma.listing.count({ where: { status: 'active' } }),
    prisma.ticket.count(),
    prisma.ticket.count({ where: { status: 'available' } }),
    prisma.claim.count(),
    prisma.voucher.count({ where: { status: 'picked_up' } }),
    prisma.abuseReport.count({ where: { status: 'pending' } }),
  ]);

  // Recent claims
  const recentClaims = await prisma.claim.findMany({
    include: {
      consumer: true,
      ticket: { include: { listing: true } },
    },
    orderBy: { claimedAt: 'desc' },
    take: 10,
  });

  return (
    <div className="admin-page">
      <header className="admin-header"><div><span className="admin-eyebrow">Platformbeheer</span><h1>Dashboard</h1><p>Actuele gezondheid en activiteit van FreeTicket Oostende.</p></div></header>

      <div className="admin-metrics">
        <div><Building2 size={18} /><span><strong>{providerCount}</strong><small>Partners</small></span></div>
        <div><UsersRound size={18} /><span><strong>{consumerCount}</strong><small>Gebruikers</small></span></div>
        <div><ClipboardList size={18} /><span><strong>{activeListings}/{listingCount}</strong><small>Actieve listings</small></span></div>
        <div><TicketCheck size={18} /><span><strong>{availableTickets}/{ticketCount}</strong><small>Beschikbare tickets</small></span></div>
        <div><CheckCircle2 size={18} /><span><strong>{claimCount}</strong><small>Claims</small></span></div>
        <div><Store size={18} /><span><strong>{voucherPickups}</strong><small>Afhalingen</small></span></div>
        <div className={pendingReports > 0 ? 'attention' : ''}><AlertTriangle size={18} /><span><strong>{pendingReports}</strong><small>Open meldingen</small></span></div>
      </div>

      <nav className="admin-actions" aria-label="Snelle beheeracties">
        <Link href="/admin/gebruikers"><UsersRound size={16} /> Gebruikers</Link>
        <Link href="/admin/listings"><ClipboardList size={16} /> Listings</Link>
        <Link href="/admin/meldingen"><AlertTriangle size={16} />
          Meldingen {pendingReports > 0 && `(${pendingReports})`}
        </Link>
        <Link href="/admin/configuratie"><Settings size={16} /> Configuratie</Link>
      </nav>

      <section className="admin-section-heading"><div><span className="admin-eyebrow">Activiteit</span><h2>Recente claims</h2></div></section>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Consument</th>
              <th>Evenement</th>
              <th>Type</th>
              <th>Status</th>
              <th>Datum</th>
            </tr>
          </thead>
          <tbody>
            {recentClaims.length === 0 ? (
              <tr><td colSpan={5} className="admin-table-empty">Geen claims gevonden</td></tr>
            ) : (
              recentClaims.map(claim => (
                <tr key={claim.id}>
                  <td>{claim.consumer?.phoneNumber || 'Onbekend'}</td>
                  <td><strong>{claim.ticket?.listing?.eventTitle || '—'}</strong></td>
                  <td>
                    <span className="admin-type">{claim.deliveryType === 'digital' ? <Smartphone size={14} /> : <Store size={14} />}{claim.deliveryType === 'digital' ? 'Digitaal' : 'Ophalen'}</span>
                  </td>
                  <td>
                    <span className={`admin-status ${claim.status}`}>
                      {claim.status}
                    </span>
                  </td>
                  <td>
                    {new Date(claim.claimedAt).toLocaleString('nl-BE')}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
