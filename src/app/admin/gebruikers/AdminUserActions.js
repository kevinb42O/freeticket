'use client';

import { useRouter } from 'next/navigation';
import { AlertTriangle, Ban, LockKeyhole, Plus, RotateCcw } from 'lucide-react';

export default function AdminUserActions({ consumerId, currentStatus }) {
  const router = useRouter();

  const handleAction = async (action) => {
    const reason = prompt('Reden voor deze actie:');
    if (!reason) return;

    await fetch('/api/admin/actions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ targetConsumerId: consumerId, actionType: action, reason }),
    });
    router.refresh();
  };

  return (
    <div className="admin-row-actions">
      {currentStatus === 'active' && (
        <>
          <button title="Waarschuwing geven" onClick={() => handleAction('warning')}><AlertTriangle size={14} /></button>
          <button title="7 dagen schorsen" onClick={() => handleAction('suspend_7d')}><LockKeyhole size={14} /> 7d</button>
          <button className="danger" title="Gebruiker blokkeren" onClick={() => handleAction('ban')}><Ban size={14} /></button>
        </>
      )}
      {(currentStatus === 'suspended' || currentStatus === 'banned') && (
        <button title="Blokkering opheffen" onClick={() => handleAction('unban')}><RotateCcw size={14} /> Deblokkeer</button>
      )}
      <button title="Een extra ticketquotum geven" onClick={() => handleAction('quota_credit')}><Plus size={14} /> Quota</button>
    </div>
  );
}
