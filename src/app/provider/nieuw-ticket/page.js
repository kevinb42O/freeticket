'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Check, CheckCircle2, ImagePlus, Info, Smartphone, Store, Trash2, UploadCloud } from 'lucide-react';
import { CATEGORIES, getOostendeDate } from '@/lib/utils';
import { useAuth } from '@/components/auth/AuthProvider';
import { addMockProviderListing } from '@/lib/auth/mockProvider';

const STEPS = [
  { label: 'Event Details', key: 'details' },
  { label: 'Tickets', key: 'tickets' },
  { label: 'Distributie', key: 'distribution' },
  { label: 'Review', key: 'review' },
];

export default function NewListingWizard() {
  const router = useRouter();
  const { session } = useAuth();
  const [currentStep, setCurrentStep] = useState(0);
  const [published, setPublished] = useState(null);
  const [publishError, setPublishError] = useState('');

  const [form, setForm] = useState({
    eventTitle: '',
    eventDescription: '',
    venueName: '',
    venueAddress: '',
    category: 'sport',
    eventDate: '',
    eventTime: '',
    imageUrl: '',
    ticketCount: 2,
    distributionType: 'digital',
    pickupAddress: '',
    pickupHours: '',
    pickupInstructions: '',
  });

  const updateForm = (key, value) => setForm(prev => ({ ...prev, [key]: value }));

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      alert('Selecteer een geldig afbeeldingsbestand (JPG, PNG, WebP).');
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      updateForm('imageUrl', event.target.result);
    };
    reader.readAsDataURL(file);
  };

  const canProceed = () => {
    switch (currentStep) {
      case 0: return form.eventTitle.trim() && form.venueName.trim() && form.category && form.eventDate >= getOostendeDate() && form.eventTime;
      case 1: return form.ticketCount >= 1 && form.ticketCount <= 20;
      case 2: return form.distributionType;
      default: return true;
    }
  };

  const handleSubmit = () => {
    setPublishError('');
    try {
      setPublished(addMockProviderListing(form));
    } catch (error) {
      setPublishError(error.message);
    }
  };

  if (published) {
    return (
      <div className="portal-page listing-success-page">
        <div className="portal-success fade-in">
          <CheckCircle2 size={38} strokeWidth={1.5} />
          <span className="portal-eyebrow">Publicatie geslaagd</span>
          <h2 className="success-title">Tickets gepubliceerd!</h2>
          <p className="success-desc">
            Uw {form.ticketCount} tickets voor &ldquo;{form.eventTitle}&rdquo; staan nu klaar in uw demo-aanbod.
          </p>
          <div className="portal-success-actions">
            <button onClick={() => router.push(`/provider/mijn-listings?aanbod=${encodeURIComponent(published.id)}`)} className="btn btn-secondary">
              Bekijk aanbod
            </button>
            <button onClick={() => { setPublished(null); setCurrentStep(0); setForm({
              eventTitle: '', eventDescription: '', venueName: '', venueAddress: '', imageUrl: '',
              category: 'sport', eventDate: '', eventTime: '', ticketCount: 2,
              distributionType: 'digital', pickupAddress: '', pickupHours: '', pickupInstructions: '',
            }); }} className="btn btn-primary">
              Meer tickets aanbieden
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="portal-page new-listing-page">
      <div className="portal-container wizard-container">
      <header className="portal-header"><div><h1>Tickets aanbieden</h1><p>Stel beschikbare plaatsen in vier stappen open voor Oostende.</p></div></header>

      {/* Wizard Progress */}
      <div className="wizard-progress">
        {STEPS.map((step, i) => (
          <div key={step.key} className="wizard-sequence">
            <div className="wizard-step-indicator">
              <div className={`wizard-step-dot ${i === currentStep ? 'active' : i < currentStep ? 'done' : ''}`}>
                {i < currentStep ? '✓' : i + 1}
              </div>
              <span className={`wizard-step-label ${i === currentStep ? 'active' : ''}`}>
                {step.label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={`wizard-connector ${i < currentStep ? 'active' : ''}`} />
            )}
          </div>
        ))}
      </div>

      {/* Wizard Body */}
      <div className="wizard-body fade-in">
        {/* Step 1: Event Details */}
        {currentStep === 0 && (
          <>
            <h3 className="wizard-step-title">Evenementdetails</h3>
            <div className="form-group">
              <label className="form-label">Evenement Titel <span className="required">*</span></label>
              <input className="form-input" placeholder='bijv. "KV Oostende vs Club Brugge"' value={form.eventTitle} onChange={e => updateForm('eventTitle', e.target.value)} />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Categorie <span className="required">*</span></label>
                <select className="form-select" value={form.category} onChange={e => updateForm('category', e.target.value)}>
                  {Object.entries(CATEGORIES).map(([key, cat]) => (
                    <option key={key} value={key}>{cat.label}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Locatie / Venue <span className="required">*</span></label>
                <input className="form-input" placeholder='bijv. "Diaz Arena"' value={form.venueName} onChange={e => updateForm('venueName', e.target.value)} />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Adres Venue</label>
              <input className="form-input" placeholder='bijv. "Schierveldestraat 26, 8400 Oostende"' value={form.venueAddress} onChange={e => updateForm('venueAddress', e.target.value)} />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Datum <span className="required">*</span></label>
                <input type="date" className="form-input" aria-label="Datum evenement" min={getOostendeDate()} value={form.eventDate} onChange={e => updateForm('eventDate', e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">Starttijd <span className="required">*</span></label>
                <input type="time" className="form-input" aria-label="Starttijd evenement" value={form.eventTime} onChange={e => updateForm('eventTime', e.target.value)} />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Beschrijving</label>
              <textarea className="form-textarea" placeholder="Korte beschrijving van het evenement..." value={form.eventDescription} onChange={e => updateForm('eventDescription', e.target.value)} maxLength={500} />
              <p className="form-hint">{form.eventDescription.length}/500 tekens</p>
            </div>
            <div className="form-group">
              <label className="form-label">Afbeelding / Sfeerbeeld</label>
              {form.imageUrl ? (
                <div className="image-upload-preview">
                  <div className="preview-image-wrap">
                    <Image src={form.imageUrl} alt="Sfeerbeeld preview" fill sizes="320px" unoptimized />
                  </div>
                  <div className="preview-image-actions">
                    <span className="preview-success-badge"><Check size={14} /> Afbeelding gekozen</span>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => updateForm('imageUrl', '')}
                    >
                      <Trash2 size={15} /> Verwijderen
                    </button>
                  </div>
                </div>
              ) : (
                <label className="image-upload-box">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="image-upload-input"
                  />
                  <UploadCloud size={30} className="upload-icon" />
                  <span className="upload-title">Klik of sleep een afbeelding om te uploaden</span>
                  <span className="upload-hint">Upload uw eigen foto (PNG, JPG, WebP)</span>
                </label>
              )}
            </div>
          </>
        )}

        {/* Step 2: Tickets */}
        {currentStep === 1 && (
          <>
            <h3 className="wizard-step-title">Tickets</h3>
            <div className="form-group">
              <label className="form-label">Aantal Tickets <span className="required">*</span></label>
              <div className="ticket-count-control">
                <button
                  className="btn btn-secondary btn-icon"
                  aria-label="Eén ticket minder"
                  onClick={() => updateForm('ticketCount', Math.max(1, form.ticketCount - 1))}
                  disabled={form.ticketCount <= 1}
                >−</button>
                <span>
                  {form.ticketCount}
                </span>
                <button
                  className="btn btn-secondary btn-icon"
                  aria-label="Eén ticket meer"
                  onClick={() => updateForm('ticketCount', Math.min(20, form.ticketCount + 1))}
                  disabled={form.ticketCount >= 20}
                >+</button>
              </div>
              <p className="form-hint">Maximaal 20 tickets per listing</p>
            </div>
            <div className="wizard-info-note">
              <Info size={18} /><p>
                In de volledige versie kunt u hier PDF- of afbeeldingsbestanden uploaden voor elk ticket. 
                Voor de pilot worden tickets automatisch gegenereerd met unieke codes.
              </p>
            </div>
          </>
        )}

        {/* Step 3: Distribution Choice */}
        {currentStep === 2 && (
          <>
            <h3 className="wizard-step-title">Hoe wilt u de tickets verdelen?</h3>
            <div className="distribution-choice">
              <button
                type="button"
                className={`distribution-option ${form.distributionType === 'digital' ? 'selected' : ''}`}
                aria-pressed={form.distributionType === 'digital'}
                onClick={() => updateForm('distributionType', 'digital')}
              >
                <span className="distribution-option-icon"><Smartphone size={24} aria-hidden="true" /></span>
                <span className="distribution-option-title">Digitaal ticket</span>
                <span className="distribution-option-desc">De bezoeker ontvangt het ticket digitaal.</span>
              </button>
              <button
                type="button"
                className={`distribution-option ${form.distributionType === 'physical' ? 'selected' : ''}`}
                aria-pressed={form.distributionType === 'physical'}
                onClick={() => updateForm('distributionType', 'physical')}
              >
                <span className="distribution-option-icon"><Store size={24} aria-hidden="true" /></span>
                <span className="distribution-option-title">Fysiek ophalen</span>
                <span className="distribution-option-desc">De bezoeker haalt het ticket binnen 24 uur op in uw zaak.</span>
              </button>
            </div>

            {form.distributionType === 'physical' && (
              <div className="fade-in pickup-fields">
                <div className="form-group">
                  <label className="form-label">Ophaaladres</label>
                  <input className="form-input" placeholder="Uw zaakadres" value={form.pickupAddress} onChange={e => updateForm('pickupAddress', e.target.value)} />
                </div>
                <div className="form-group">
                  <label className="form-label">Openingsuren voor afhaling</label>
                  <input className="form-input" placeholder='bijv. "Ma-Vr: 9:00-17:00, Za: 9:00-13:00"' value={form.pickupHours} onChange={e => updateForm('pickupHours', e.target.value)} />
                </div>
                <div className="form-group">
                  <label className="form-label">Speciale instructies</label>
                  <input className="form-input" placeholder='bijv. "Vraag naar Jan aan de toonbank"' value={form.pickupInstructions} onChange={e => updateForm('pickupInstructions', e.target.value)} />
                </div>
              </div>
            )}
          </>
        )}

        {/* Step 4: Review */}
        {currentStep === 3 && (
          <>
            <h3 className="wizard-step-title">Controleren en publiceren</h3>
            <div className="listing-review">
              <div>
                <span className="listing-review-label">Evenement:</span>
                <strong>{form.eventTitle}</strong>
              </div>
              <div>
                <span className="listing-review-label">Categorie:</span>
                <span>{CATEGORIES[form.category]?.label}</span>
              </div>
              <div>
                <span className="listing-review-label">Datum/Tijd:</span>
                <span>{form.eventDate} — {form.eventTime}</span>
              </div>
              <div>
                <span className="listing-review-label">Locatie:</span>
                <span>{form.venueName}</span>
              </div>
              <div>
                <span className="listing-review-label">Tickets:</span>
                <span>{form.ticketCount} stuks</span>
              </div>
              <div>
                <span className="listing-review-label">Distributie:</span>
                <span className="listing-review-delivery">
                  {form.distributionType === 'digital' ? <Smartphone size={14} /> : <Store size={14} />} {form.distributionType === 'digital' ? 'Digitaal' : 'Fysiek ophalen'}
                </span>
              </div>
              {form.distributionType === 'physical' && form.pickupAddress && (
                <div>
                  <span className="listing-review-label">Ophaaladres:</span>
                  <span>{form.pickupAddress}</span>
                </div>
              )}
            </div>

            {/* Preview Community Ticket */}
            <div className="listing-preview">
              <div className="listing-preview-label">
                Ticketpreview
              </div>
              {form.imageUrl && (
                <div className="listing-preview-media">
                  <Image src={form.imageUrl} alt="" fill sizes="400px" style={{ objectFit: 'cover', borderRadius: '6px' }} unoptimized />
                </div>
              )}
              <div className="listing-preview-title">{form.eventTitle}</div>
              <div className="listing-preview-meta">{form.eventDate} — {form.eventTime} · {form.venueName}</div>
              <div className="listing-preview-sponsor">
                Mogelijk gemaakt door <strong>{session?.user.providerProfile?.businessName || 'Uw Zaak'}</strong>
              </div>
            </div>
          </>
        )}

        {/* Navigation Buttons */}
        {publishError && <p className="auth-error" role="alert">{publishError}</p>}
        <div className="wizard-actions">
          <button
            className="btn btn-secondary"
            onClick={() => setCurrentStep(prev => Math.max(0, prev - 1))}
            disabled={currentStep === 0}
          >
            ← Vorige
          </button>
          {currentStep < STEPS.length - 1 ? (
            <button
              className="btn btn-primary"
              onClick={() => setCurrentStep(prev => prev + 1)}
              disabled={!canProceed()}
            >
              Volgende Stap →
            </button>
          ) : (
            <button
              className="btn btn-success btn-lg"
              onClick={handleSubmit}
            >
              Tickets publiceren
            </button>
          )}
        </div>
      </div>

      </div>
    </div>
  );
}
