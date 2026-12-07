import prisma from '@/lib/db';
import { Check, X } from 'lucide-react';
import AdminUserActions from './AdminUserActions';

export default async function AdminUsersPage() {
  const consumers = await prisma.consumer.findMany({
    include: {
      claims: {
        include: {
          ticket: { include: { listing: true } },
          voucher: true,
        },
      },
    },
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="admin-page">
      <header className="admin-header"><div><span className="admin-eyebrow">Accounts</span><h1>Gebruikers</h1><p>Verificatie, claimactiviteit en accountstatus.</p></div></header>
      <section className="admin-section-heading admin-page-section"><div><span className="admin-eyebrow">Alle accounts</span><h2>{consumers.length} gebruikers</h2></div></section>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Telefoon</th>
              <th>Naam</th>
              <th>Geverifieerd</th>
              <th>Claims</th>
              <th>Status</th>
              <th>Acties</th>
            </tr>
          </thead>
          <tbody>
            {consumers.map(c => (
              <tr key={c.id}>
                <td className="admin-mono">{c.phoneNumber}</td>
                <td>{c.displayName || '—'}</td>
                <td><span className={`admin-verification ${c.phoneVerified ? 'verified' : ''}`}>{c.phoneVerified ? <Check size={13} /> : <X size={13} />}{c.phoneVerified ? 'Ja' : 'Nee'}</span></td>
                <td>{c.claims.length}</td>
                <td>
                  <span className={`admin-status ${c.status}`}>
                    {c.status === 'active' ? 'Actief' : c.status === 'banned' ? 'Geblokkeerd' : 'Geschorst'}
                  </span>
                </td>
                <td>
                  <AdminUserActions consumerId={c.id} currentStatus={c.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
