import prisma from '@/lib/db';
import { CheckCircle2 } from 'lucide-react';

export default async function AdminReportsPage() {
  const reports = await prisma.abuseReport.findMany({
    include: {
      reporter: true,
      reportedUser: true,
      listing: true,
    },
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="admin-page">
      <header className="admin-header"><div><span className="admin-eyebrow">Moderatie</span><h1>Meldingen</h1><p>Controleer signalen van mogelijk misbruik.</p></div></header>

      {reports.length === 0 ? (
        <div className="admin-empty">
          <CheckCircle2 size={30} />
          <h2>Geen openstaande meldingen</h2>
          <p className="empty-state-desc">Er zijn momenteel geen misbruikmeldingen om te behandelen.</p>
        </div>
      ) : (
        <div className="admin-table-wrap admin-page-section">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Datum</th>
                <th>Melder</th>
                <th>Gemeld Account</th>
                <th>Reden</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {reports.map(report => (
                <tr key={report.id}>
                  <td>
                    {new Date(report.createdAt).toLocaleString('nl-BE')}
                  </td>
                  <td>{report.reporter?.phoneNumber || '—'}</td>
                  <td>{report.reportedUser?.phoneNumber || '—'}</td>
                  <td className="admin-reason">{report.reason}</td>
                  <td>
                    <span className={`admin-status ${report.status}`}>
                      {report.status === 'pending' ? 'In behandeling' : report.status === 'actioned' ? 'Behandeld' : report.status === 'dismissed' ? 'Afgewezen' : report.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
