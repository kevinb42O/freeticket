'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle2 } from 'lucide-react';

export default function ConfigForm({ initialConfig }) {
  const router = useRouter();
  const [form, setForm] = useState({
    quota_limit: initialConfig.quota_limit || '2',
    quota_period: initialConfig.quota_period || 'monthly',
    pilot_mode: initialConfig.pilot_mode || 'true',
  });
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSuccess(false);
    
    try {
      const res = await fetch('/api/admin/config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setSuccess(true);
        router.refresh();
      }
    } catch (err) {
      console.error(err);
      alert('Fout bij opslaan van configuratie.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="admin-config-form">
      <form onSubmit={handleSubmit}>
        <h2>Quota-instellingen</h2>
        
        <div className="form-group">
          <label className="form-label">Tickets per periode (Quota Limit)</label>
          <input 
            type="number" 
            className="form-input" 
            value={form.quota_limit} 
            onChange={e => setForm(f => ({ ...f, quota_limit: e.target.value }))}
            min="1" max="10"
          />
          <p className="form-hint">Het maximaal aantal tickets dat een gebruiker kan claimen.</p>
        </div>

        <div className="form-group">
          <label className="form-label">Quota Periode</label>
          <select 
            className="form-select" 
            value={form.quota_period}
            onChange={e => setForm(f => ({ ...f, quota_period: e.target.value }))}
          >
            <option value="monthly">Maandelijks</option>
            <option value="quarterly">Per Kwartaal</option>
          </select>
          <p className="form-hint">Hoe vaak het quota wordt gereset.</p>
        </div>

        <h2>Systeeminstellingen</h2>

        <div className="admin-checkbox-row">
          <input 
            type="checkbox" 
            id="pilot_mode"
            checked={form.pilot_mode === 'true'}
            onChange={e => setForm(f => ({ ...f, pilot_mode: e.target.checked ? 'true' : 'false' }))}
          />
          <label htmlFor="pilot_mode" className="form-label">
            Pilot Modus Actief (Bypass SMS / E-mail)
          </label>
        </div>

        <div className="admin-config-actions">
          <button type="submit" className="portal-button" disabled={saving}>
            {saving ? 'Opslaan...' : 'Wijzigingen Opslaan'}
          </button>
          {success && <span><CheckCircle2 size={16} /> Succesvol opgeslagen</span>}
        </div>
      </form>
    </div>
  );
}
