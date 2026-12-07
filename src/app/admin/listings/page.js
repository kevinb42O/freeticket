import prisma from '@/lib/db';
import { CATEGORIES } from '@/lib/utils';
import { Smartphone, Store } from 'lucide-react';

export default async function AdminListingsPage() {
  const listings = await prisma.listing.findMany({
    include: {
      provider: true,
      tickets: true,
    },
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="admin-page">
      <header className="admin-header"><div><span className="admin-eyebrow">Aanbod</span><h1>Listings</h1><p>Controleer evenementen, ticketvoorraad en publicatiestatus.</p></div></header>
      <section className="admin-section-heading admin-page-section"><div><span className="admin-eyebrow">Volledig overzicht</span><h2>{listings.length} listings</h2></div></section>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Evenement</th>
              <th>Provider</th>
              <th>Categorie</th>
              <th>Datum</th>
              <th>Tickets</th>
              <th>Distributie</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {listings.map(listing => {
              const cat = CATEGORIES[listing.category] || CATEGORIES.other;
              const avail = listing.tickets.filter(t => t.status === 'available').length;
              return (
                <tr key={listing.id}>
                  <td><strong>{listing.eventTitle}</strong></td>
                  <td>{listing.provider.businessName}</td>
                  <td><span className="admin-category">{cat.label}</span></td>
                  <td>{listing.eventDate}</td>
                  <td>{avail}/{listing.tickets.length}</td>
                  <td>
                    <span className="admin-type">{listing.distributionType === 'digital' ? <Smartphone size={14} /> : <Store size={14} />}{listing.distributionType === 'digital' ? 'Digitaal' : 'Ophalen'}</span>
                  </td>
                  <td>
                    <span className={`admin-status ${listing.status}`}>
                      {listing.status}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
