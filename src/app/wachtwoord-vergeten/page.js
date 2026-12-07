'use client';

import Link from 'next/link';
import { ArrowLeft, Mail, ShieldCheck, TicketCheck } from 'lucide-react';
import { useState } from 'react';

export default function PasswordRecoveryPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  return (
    <main className="auth-experience">
      <section className="auth-trust-panel">
        <Link href="/" className="auth-brand"><span className="auth-brand-mark"><TicketCheck size={24} /></span><span>FreeTicket</span></Link>
        <div className="auth-trust-copy"><span className="auth-eyebrow">Account herstellen</span><h1>Veilig terug naar jouw tickets.</h1><p>We helpen je opnieuw toegang te krijgen zonder je ticketgegevens of reserveringen te verliezen.</p></div>
        <div className="auth-trust-list"><div><ShieldCheck size={20} /><span><strong>Beveiligde herstelling</strong><small>De link is tijdelijk en persoonlijk.</small></span></div></div>
      </section>
      <section className="auth-form-panel">
        <div className="auth-form-wrap">
          <div className="auth-form-heading"><span className="auth-mobile-brand"><TicketCheck size={20} /> FreeTicket</span><h2>{sent ? 'Controleer je inbox' : 'Wachtwoord herstellen'}</h2><p>{sent ? `We stuurden een mock-herstellink naar ${email}.` : 'Vul het e-mailadres van je account in.'}</p></div>
          {sent ? (
            <div className="auth-recovery-success"><Mail size={28} /><p>Voor deze frontendmock is geen echte e-mail verstuurd. Je kunt veilig terug naar het inlogscherm.</p><Link className="auth-submit" href="/inloggen">Terug naar inloggen</Link></div>
          ) : (
            <form className="auth-form" onSubmit={(event) => { event.preventDefault(); if (/^\S+@\S+\.\S+$/.test(email)) setSent(true); }}>
              <label>E-mailadres<span className="auth-input-shell"><Mail size={18} /><input type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" required /></span></label>
              <button className="auth-submit" type="submit">Stuur herstellink</button>
            </form>
          )}
          <p className="auth-switch"><Link href="/inloggen"><ArrowLeft size={14} /> Terug naar inloggen</Link></p>
        </div>
      </section>
    </main>
  );
}