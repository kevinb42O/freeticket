'use client';

import { useState } from 'react';
import { CheckCircle2, LockKeyhole, ShieldCheck } from 'lucide-react';

export default function ReportAbusePage() {
  const [form, setForm] = useState({ reason: '', details: '', ticketCode: '' });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    // Simulate API call for the pilot
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 1000);
  };

  if (submitted) {
    return (
      <div className="consumer-page report-page report-success-page">
        <div className="container report-success fade-in">
          <CheckCircle2 size={38} strokeWidth={1.5} />
          <span className="consumer-eyebrow">Melding ontvangen</span>
          <h1>Bedankt dat je het laat weten.</h1>
          <p>We bekijken je melding zorgvuldig en behandelen alle informatie vertrouwelijk.</p>
          <button type="button" onClick={() => setSubmitted(false)} className="consumer-button">
            Nieuwe melding maken
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="consumer-page report-page">
      <header className="consumer-page-header">
        <div className="container">
          <span className="consumer-eyebrow">Veilig melden</span>
          <div className="consumer-page-heading">
            <h1>Help FreeTicket eerlijk te houden.</h1>
            <p>Zie je doorverkoop, een nepaccount of ander misbruik? Geef het discreet aan ons door.</p>
          </div>
        </div>
      </header>

      <main className="container report-layout">
        <aside className="report-assurance">
          <ShieldCheck size={28} strokeWidth={1.5} />
          <h2>Wat gebeurt er met je melding?</h2>
          <p>We controleren de beschikbare informatie en nemen alleen actie wanneer daar voldoende aanleiding voor is.</p>
          <div><LockKeyhole size={17} /><span><strong>Vertrouwelijk behandeld</strong><small>Je gegevens worden nooit gedeeld met de gemelde partij.</small></span></div>
        </aside>

        <form className="report-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="report-reason" className="form-label">Reden van de melding <span className="required">*</span></label>
            <select 
              id="report-reason"
              className="form-select" 
              value={form.reason}
              onChange={e => setForm({...form, reason: e.target.value})}
              required
            >
              <option value="">Selecteer een reden...</option>
              <option value="resale">Tickets worden doorverkocht (zwartemarkt)</option>
              <option value="opportunism">Persoon heeft tickets niet nodig (opportunisme)</option>
              <option value="fake_account">Nepaccount of misbruik van telefoonnummers</option>
              <option value="other">Andere reden</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="report-ticket" className="form-label">Ticketcode of link <span className="form-optional">optioneel</span></label>
            <input 
              id="report-ticket"
              type="text" 
              className="form-input" 
              placeholder="bijv. FT-2026-00045"
              value={form.ticketCode}
              onChange={e => setForm({...form, ticketCode: e.target.value})}
            />
          </div>

          <div className="form-group">
            <label htmlFor="report-details" className="form-label">Wat heb je gezien? <span className="required">*</span></label>
            <textarea 
              id="report-details"
              className="form-textarea" 
              placeholder="Geef zoveel mogelijk informatie zodat we dit goed kunnen onderzoeken..."
              value={form.details}
              onChange={e => setForm({...form, details: e.target.value})}
              required
              rows={5}
            />
          </div>

          <button type="submit" className="consumer-button report-submit" disabled={submitting}>
            {submitting ? 'Bezig met verzenden...' : 'Melding versturen'}
          </button>
        </form>
      </main>
    </div>
  );
}
