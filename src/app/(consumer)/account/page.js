'use client';

import Link from 'next/link';
import { CalendarDays, ChevronRight, LogOut, Mail, ShieldCheck, TicketCheck, UserRound } from 'lucide-react';
import { useAuth } from '@/components/auth/AuthProvider';
import { readMockTickets } from '@/lib/auth/mockTickets';

export default function AccountPage() {
  const { session, status, signOut } = useAuth();

  if (status === 'loading') return <div className="consumer-page route-loading"><ShieldCheck size={26} /> Account veilig laden...</div>;
  if (session?.activeRole !== 'consumer') {
    return <div className="consumer-page account-page container"><div className="empty-state"><UserRound size={38} /><h1>Log in bij je account</h1><p className="empty-state-desc">Bekijk je gegevens en beheer al je tickets vanuit één veilige omgeving.</p><div className="account-empty-actions"><Link className="btn btn-primary" href="/inloggen?returnTo=%2Faccount">Inloggen</Link><Link className="btn btn-secondary" href="/registreren?returnTo=%2Faccount">Account maken</Link></div></div></div>;
  }

  const user = session.user;
  const tickets = readMockTickets(user.id);

  return (
    <main className="consumer-page account-page container">
      <div className="account-header">
        <div><span className="page-eyebrow">Persoonlijke omgeving</span><h1>Welkom, {user.firstName}</h1><p>Beheer je profiel en tickets vanuit één beveiligd overzicht.</p></div>
        <button type="button" className="btn btn-secondary" onClick={signOut}><LogOut size={17} /> Uitloggen</button>
      </div>

      <div className="account-layout">
        <section className="account-profile-panel">
          <div className="account-avatar">{user.firstName?.[0]}{user.lastName?.[0]}</div>
          <div><h2>{user.firstName} {user.lastName}</h2><p><Mail size={15} /> {user.email}</p><span><ShieldCheck size={15} /> E-mailadres geverifieerd</span></div>
        </section>

        <section className="account-ticket-summary">
          <div className="account-summary-heading"><span><TicketCheck size={21} /> Mijn tickets</span><strong>{tickets.length}</strong></div>
          <p>Je actieve tickets, printbare toegangsbewijzen en afhaalvouchers.</p>
          <Link href="/account/mijn-tickets">Open mijn ticketwallet <ChevronRight size={17} /></Link>
        </section>

        <nav className="account-quick-links" aria-label="Accountacties">
          <Link href="/account/mijn-tickets"><TicketCheck size={20} /><span><strong>Tickets en vouchers</strong><small>Open, print of bekijk afhaalinformatie</small></span><ChevronRight size={18} /></Link>
          <Link href="/evenementen"><CalendarDays size={20} /><span><strong>Nieuwe evenementen ontdekken</strong><small>Vind je volgende gratis belevenis</small></span><ChevronRight size={18} /></Link>
        </nav>
      </div>
    </main>
  );
}
