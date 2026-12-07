'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import {
  ArrowRight,
  Building2,
  Check,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
  TicketCheck,
} from 'lucide-react';
import { useAuth } from './AuthProvider';
import BrandLogo from '@/components/BrandLogo';

function safeReturnTo(value, role) {
  if (value?.startsWith('/') && !value.startsWith('//')) return value;
  return role === 'provider' ? '/provider/dashboard' : '/evenementen';
}

export default function AuthScreen({ mode, role, returnTo }) {
  const router = useRouter();
  const { signIn, signUp, signInWithGoogle } = useAuth();
  const isRegister = mode === 'register';
  const isProvider = role === 'provider';
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState('');
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: isProvider ? 'partner@freeticket.be' : 'demo@freeticket.be',
    password: isRegister ? '' : 'freeticket',
    businessName: '',
    businessNumber: '',
    terms: false,
  });

  const updateField = (field, value) => setForm((current) => ({ ...current, [field]: value }));
  const destination = safeReturnTo(returnTo, role);

  const finish = () => router.push(destination);

  const handleGoogle = async () => {
    setError('');
    setLoading('google');
    await new Promise((resolve) => setTimeout(resolve, 650));
    signInWithGoogle({ role });
    finish();
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      setError('Vul een geldig e-mailadres in.');
      return;
    }
    if (isRegister && (!form.firstName.trim() || !form.lastName.trim())) {
      setError('Vul je voornaam en achternaam in.');
      return;
    }
    if (isRegister && isProvider && (!form.businessName.trim() || !form.businessNumber.trim())) {
      setError('Vul de naam en het ondernemingsnummer van je zaak in.');
      return;
    }
    if (form.password.length < 8) {
      setError('Gebruik minstens 8 tekens voor je wachtwoord.');
      return;
    }
    if (isRegister && !form.terms) {
      setError('Ga akkoord met de voorwaarden om verder te gaan.');
      return;
    }

    setLoading('email');
    await new Promise((resolve) => setTimeout(resolve, 650));
    try {
      if (isRegister) {
        signUp({
          email: form.email,
          firstName: form.firstName,
          lastName: form.lastName,
          role,
          providerProfile: isProvider ? {
            businessName: form.businessName,
            businessNumber: form.businessNumber,
            status: 'pending',
          } : undefined,
        });
      } else {
        signIn({ email: form.email, role });
      }
      finish();
    } catch (authError) {
      setError(authError.message);
      setLoading('');
    }
  };

  const loginHref = isProvider ? '/provider' : '/inloggen';
  const registerHref = isProvider ? '/provider/registreren' : '/registreren';
  const alternateHref = `${isRegister ? loginHref : registerHref}${returnTo ? `?returnTo=${encodeURIComponent(returnTo)}` : ''}`;

  return (
    <main className="auth-experience">
      <section className="auth-trust-panel">
        <Link href="/" className="auth-brand">
          <BrandLogo onLight />
        </Link>
        <div className="auth-trust-copy">
          <span className="auth-eyebrow">{isProvider ? 'Partnerportaal' : 'Veilig toegang tot jouw tickets'}</span>
          <h1>{isProvider ? 'Tickets delen begint met vertrouwen.' : 'Jouw volgende belevenis ligt klaar.'}</h1>
          <p>
            {isProvider
              ? 'Beheer tickets en bereik mensen in Oostende vanuit één overzichtelijke, beveiligde omgeving.'
              : 'Claim gratis tickets van lokale partners en bewaar alles overzichtelijk in één persoonlijk account.'}
          </p>
        </div>
        <div className="auth-trust-list">
          <div><ShieldCheck size={20} /><span><strong>Privacy voorop</strong><small>Je gegevens worden nooit verkocht.</small></span></div>
          <div><LockKeyhole size={20} /><span><strong>Betrouwbare toegang</strong><small>Persoonlijke accounts en gecontroleerde partners.</small></span></div>
          <div>{isProvider ? <Building2 size={20} /> : <TicketCheck size={20} />}<span><strong>{isProvider ? 'Lokale impact' : 'Altijd bij de hand'}</strong><small>{isProvider ? 'Maak lege plaatsen waardevol.' : 'Tickets en vouchers in één overzicht.'}</small></span></div>
        </div>
        <p className="auth-trust-footer">Een initiatief voor Oostende, gedragen door lokale ondernemers.</p>
      </section>

      <section className="auth-form-panel">
        <div className="auth-form-wrap">
          <div className="auth-form-heading">
            <span className="auth-mobile-brand"><BrandLogo onLight /></span>
            <h2>{isRegister ? (isProvider ? 'Word FreeTicket-partner' : 'Maak je account aan') : (isProvider ? 'Welkom terug, partner' : 'Welkom terug')}</h2>
            <p>{isRegister ? 'Klaar in minder dan twee minuten.' : 'Log in om veilig verder te gaan.'}</p>
          </div>

          <button type="button" className="auth-google-button" onClick={handleGoogle} disabled={Boolean(loading)}>
            <span className="auth-google-mark" aria-hidden="true">G</span>
            {loading === 'google' ? 'Veilig verbinden...' : 'Doorgaan met Google'}
          </button>

          <div className="auth-divider"><span>of met e-mail</span></div>

          <form onSubmit={handleSubmit} className="auth-form" noValidate>
            {isRegister && (
              <div className="auth-name-grid">
                <label>Voornaam<input className="auth-input" value={form.firstName} onChange={(event) => updateField('firstName', event.target.value)} autoComplete="given-name" required /></label>
                <label>Achternaam<input className="auth-input" value={form.lastName} onChange={(event) => updateField('lastName', event.target.value)} autoComplete="family-name" required /></label>
              </div>
            )}
            {isRegister && isProvider && (
              <div className="auth-name-grid">
                <label>Naam onderneming<input className="auth-input" value={form.businessName} onChange={(event) => updateField('businessName', event.target.value)} placeholder="Uw zaak" required /></label>
                <label>Ondernemingsnummer<input className="auth-input" value={form.businessNumber} onChange={(event) => updateField('businessNumber', event.target.value)} placeholder="BE 0123.456.789" required /></label>
              </div>
            )}
            <label>E-mailadres
              <span className="auth-input-shell"><Mail size={18} /><input type="email" value={form.email} onChange={(event) => updateField('email', event.target.value)} autoComplete="email" required /></span>
            </label>
            <label>Wachtwoord
              <span className="auth-input-shell"><LockKeyhole size={18} /><input type={showPassword ? 'text' : 'password'} value={form.password} onChange={(event) => updateField('password', event.target.value)} autoComplete={isRegister ? 'new-password' : 'current-password'} required /><button type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? 'Verberg wachtwoord' : 'Toon wachtwoord'}>{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button></span>
            </label>

            {!isRegister && <Link href="/wachtwoord-vergeten" className="auth-forgot">Wachtwoord vergeten?</Link>}
            {isRegister && (
              <label className="auth-checkbox"><input type="checkbox" checked={form.terms} onChange={(event) => updateField('terms', event.target.checked)} /><span><Check size={14} /></span><small>Ik ga akkoord met de <Link href="/faq">voorwaarden</Link> en het privacybeleid.</small></label>
            )}
            {error && <div className="auth-error" role="alert">{error}</div>}
            <button className="auth-submit" type="submit" disabled={Boolean(loading)}>
              {loading === 'email' ? 'Even geduld...' : (isRegister ? 'Account aanmaken' : 'Veilig inloggen')} <ArrowRight size={18} />
            </button>
          </form>

          <p className="auth-switch">{isRegister ? 'Heb je al een account?' : 'Nog geen account?'} <Link href={alternateHref}>{isRegister ? 'Log in' : 'Registreer gratis'}</Link></p>
          {!isRegister && <p className="auth-demo-note">Demo: de voorbeeldgegevens staan al ingevuld. Elk wachtwoord van minstens 8 tekens werkt.</p>}
        </div>
      </section>
    </main>
  );
}
