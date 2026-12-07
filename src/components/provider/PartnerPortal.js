'use client';

import Link from 'next/link';
import { Fragment, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { ArrowLeft, ArrowRight, BarChart3, CalendarDays, CheckCircle2, Clock3, PackageCheck, Plus, Search, Store, Ticket } from 'lucide-react';
import { useAuth } from '@/components/auth/AuthProvider';
import {
  confirmMockVoucher, inspectMockVoucher, listingStatus, listVouchers, readMockProviderListings,
  resetMockProviderListings, simulateMockReservation, subscribeToMockProviderListings,
  updateMockProviderListing, voucherStatus,
} from '@/lib/auth/mockProvider';
import { providerMetrics, ticketCounts } from '@/lib/auth/providerMetrics';
import styles from './PartnerPortal.module.css';

const BASE = '/provider';
const OFFER = BASE + '/mijn-listings';
const PICKUPS = BASE + '/afhalingen';
const ANALYTICS = BASE + '/analytics';
const NEW = BASE + '/nieuw-ticket';
const formatDay = new Intl.DateTimeFormat('nl-BE', { day: 'numeric', month: 'short', timeZone: 'Europe/Brussels' });
const formatDeadline = new Intl.DateTimeFormat('nl-BE', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Brussels' });
const statusLabels = { active: 'Actief', draft: 'Concept', expired: 'Afgelopen', cancelled: 'Geannuleerd' };
const emptySnapshot = () => null;
const offerHref = (id) => OFFER + '?aanbod=' + encodeURIComponent(id);

function formatEventDate(value) {
  return formatDay.format(new Date(value + 'T12:00:00Z'));
}

function Button({ href, secondary, children }) {
  return <Link href={href} className={secondary ? styles.secondary : styles.primary}>{children}</Link>;
}

function More({ href, children }) {
  return <Link className={styles.more} href={href}>{children} <ArrowRight size={15} aria-hidden="true" /></Link>;
}

function PageHeader({ title, description, children }) {
  return (
    <header className={styles.header}>
      <div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {children && <div className={styles.actions}>{children}</div>}
    </header>
  );
}

function PanelHeader({ title, description, children }) {
  return (
    <div className={styles.panelHeader}>
      <div><h2>{title}</h2>{description && <p>{description}</p>}</div>
      {children}
    </div>
  );
}

function Empty({ children }) {
  return <p className={styles.empty}>{children}</p>;
}

function Metrics({ items }) {
  return (
    <dl className={styles.metrics}>
      {items.map(({ label, value, note, href }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd className={styles.metricNumber}>{href ? <Link href={href} aria-label={`${value} ${label.toLowerCase()}`}>{value} <ArrowRight size={17} aria-hidden="true" /></Link> : value}</dd>
          <dd className={styles.metricNote}>{note}</dd>
        </div>
      ))}
    </dl>
  );
}

function ActivityChart({ groups, days, linked }) {
  const [active, setActive] = useState(null);
  const plotRef = useRef(null);
  const max = Math.max(4, Math.ceil(Math.max(...groups.flatMap(({ claims, pickups }) => [claims, pickups])) / 4) * 4);
  const ticks = Array.from({ length: 5 }, (_, index) => max - index * max / 4);
  const hasData = groups.some(({ claims, pickups }) => claims || pickups);
  const detail = groups.find(({ range }) => range === active?.range);
  const tooltipOpen = Boolean(hasData && detail);

  useEffect(() => {
    if (!tooltipOpen) return;
    function dismiss(event) {
      if (event.key === 'Escape') setActive(null);
    }
    window.addEventListener('keydown', dismiss);
    return () => window.removeEventListener('keydown', dismiss);
  }, [tooltipOpen]);

  function showAtGroup(event, range, toggle = false) {
    const plot = plotRef.current.getBoundingClientRect();
    const group = event.currentTarget.getBoundingClientRect();
    const x = group.left + group.width / 2 - plot.left;
    setActive((current) => toggle && current?.range === range && current.source === 'click'
      ? null
      : { range, x, y: 0, right: x > plot.width / 2, source: toggle ? 'click' : 'focus' });
  }

  function showAtPointer(event, range) {
    if (event.pointerType !== 'mouse') return;
    const plot = plotRef.current.getBoundingClientRect();
    const x = event.clientX - plot.left;
    setActive({ range, x, y: event.clientY - plot.top, right: x > plot.width / 2, source: 'hover' });
  }

  return (
    <section className={styles.panel}>
      <PanelHeader title="Ticketactiviteit" description={`Laatste ${days} dagen · ${days <= 7 ? 'per dag' : 'gegroepeerd per periode'}`}>
        {linked && <More href={ANALYTICS}>Bekijk analytics</More>}
      </PanelHeader>
      {hasData ? (
        <div className={styles.chart} role="group" aria-label="Ticketactiviteit per periode">
          <div className={styles.axis} aria-hidden="true">{ticks.map((tick) => <span key={tick}>{tick}</span>)}</div>
          <div className={styles.plot} ref={plotRef} onPointerLeave={() => {
            setActive((current) => current?.source === 'hover' ? null : current);
          }}>
            <div className={styles.gridlines} aria-hidden="true">{ticks.map((tick) => <span key={tick} />)}</div>
            {groups.map(({ label, range, claims, pickups }, index) => (
              <button
                type="button"
                className={styles.barGroup}
                key={range}
                aria-label={`${range}: ${claims} gereserveerd, ${pickups} opgehaald`}
                data-highlighted={detail?.range === range || undefined}
                onPointerEnter={(event) => showAtPointer(event, range)}
                onPointerMove={(event) => showAtPointer(event, range)}
                onFocus={(event) => showAtGroup(event, range)}
                onBlur={() => setActive((current) => current?.range === range ? null : current)}
                onClick={(event) => showAtGroup(event, range, true)}
              >
                <span className={styles.bars} aria-hidden="true">
                  <span style={{ height: `${claims / max * 100}%` }} />
                  <span style={{ height: `${pickups / max * 100}%` }} />
                </span>
                <span className={index % 2 ? styles.alternateTick : undefined} aria-hidden="true">{label}</span>
              </button>
            ))}
            {tooltipOpen && (
              <div
                className={styles.chartTooltip}
                aria-hidden="true"
                data-side={active.right ? 'left' : 'right'}
                style={{ '--tooltip-x': `${active.x}px`, '--tooltip-y': `${active.y}px` }}
              >
                <strong>{detail.range}</strong>
                <dl>
                  <div><dt>Gereserveerd</dt><dd>{detail.claims}</dd></div>
                  <div><dt>Opgehaald</dt><dd>{detail.pickups}</dd></div>
                </dl>
              </div>
            )}
          </div>
        </div>
      ) : <Empty>Er zijn geen reservaties of bevestigde afhalingen voor deze selectie.</Empty>}
      <div className={styles.legend}><span>Gereserveerd</span><span>Opgehaald</span></div>
    </section>
  );
}

function Status({ status }) {
  return <span className={styles.status} data-status={status}>{statusLabels[status] || status}</span>;
}

function OfferTable({ listings, now }) {
  if (!listings.length) return <Empty>Er is geen aanbod voor deze selectie.</Empty>;
  return (
    <div className={styles.tableWrap}>
      <table className={`${styles.table} ${styles.offerTable}`}>
        <thead><tr><th>Evenement</th><th>Status</th><th>Distributie</th><th>Gereserveerd</th><th>Beschikbaar</th><th>Opgehaald</th><th aria-label="Details" /></tr></thead>
        <tbody>
          {listings.map((listing) => {
            const { total, claimed, free, pickedUp } = ticketCounts(listing);
            return (
              <tr key={listing.id}>
                <th scope="row"><Link href={offerHref(listing.id)}>{listing.eventTitle}</Link><small>{formatEventDate(listing.eventDate)} · {listing.venueName}</small></th>
                <td><Status status={listingStatus(listing, now)} /></td>
                <td>{listing.distributionType === 'digital' ? 'Digitaal' : 'Afhalen'}</td>
                <td><div className={styles.progressCell}><span>{claimed} / {total}</span><progress aria-label={`Reservaties voor ${listing.eventTitle}`} value={claimed} max={total || 1} /></div></td>
                <td>{free}</td>
                <td>{listing.distributionType === 'physical' ? pickedUp : '—'}</td>
                <td><Link className={styles.iconLink} href={offerHref(listing.id)} aria-label={`Bekijk ${listing.eventTitle}`}><ArrowRight size={17} aria-hidden="true" /></Link></td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function Attention({ waiting, active, now }) {
  const soon = waiting.filter((voucher) => Date.parse(voucher.expiresAt) - now <= 8 * 3_600_000);
  const deadline = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Brussels' }).format(now + 7 * 86_400_000);
  const upcoming = active.find((listing) => listing.eventDate <= deadline && ticketCounts(listing).free > 0);
  return (
    <section className={styles.panel}>
      <PanelHeader title="Vraagt aandacht" />
      {soon.length > 0 && (
        <Link href={PICKUPS} className={styles.actionRow}>
          <span className={styles.warningIcon}><Clock3 size={18} aria-hidden="true" /></span>
          <span><strong>{soon.length === 1 ? '1 voucher verloopt binnenkort' : `${soon.length} vouchers verlopen binnenkort`}</strong><small>Binnen de volgende 8 uur</small></span><ArrowRight size={16} aria-hidden="true" />
        </Link>
      )}
      {waiting.length > 0 && (
        <Link href={PICKUPS} className={styles.actionRow}>
          <span className={styles.rowIcon}><Store size={18} aria-hidden="true" /></span>
          <span><strong>{waiting.length === 1 ? '1 openstaande afhaling' : `${waiting.length} openstaande afhalingen`}</strong><small>Controleer vouchers aan de toonbank</small></span><ArrowRight size={16} aria-hidden="true" />
        </Link>
      )}
      {upcoming && (
        <Link href={offerHref(upcoming.id)} className={styles.actionRow}>
          <span className={styles.rowIcon}><CalendarDays size={18} aria-hidden="true" /></span>
          <span><strong>{upcoming.eventTitle}</strong><small>{formatEventDate(upcoming.eventDate)} · {ticketCounts(upcoming).free} tickets vrij</small></span><ArrowRight size={16} aria-hidden="true" />
        </Link>
      )}
      {!waiting.length && !upcoming && <Empty>Er zijn momenteel geen dringende afhalingen of evenementen.</Empty>}
    </section>
  );
}

function Overview({ listings, name, now }) {
  const metrics = providerMetrics(listings, 30, now);
  const active = listings.filter((listing) => listingStatus(listing, now) === 'active').sort((a, b) => a.eventDate.localeCompare(b.eventDate));
  return (
    <>
      <PageHeader title="Partneroverzicht" description={`${name} · Bekijk wat er loopt en welke acties aandacht vragen.`}>
        <Button href={PICKUPS} secondary><PackageCheck size={18} aria-hidden="true" /> Afhaling bevestigen</Button>
        <Button href={NEW}><Plus size={18} aria-hidden="true" /> Tickets aanbieden</Button>
      </PageHeader>
      <Metrics items={[
        { label: 'Actief aanbod', value: active.length, note: 'Op dit moment', href: OFFER },
        { label: 'Gereserveerde tickets', value: metrics.claims, note: 'Laatste 30 dagen', href: ANALYTICS },
        { label: 'Bevestigde afhalingen', value: metrics.pickups, note: 'Laatste 30 dagen', href: ANALYTICS },
        { label: 'Openstaande afhalingen', value: metrics.waiting.length, note: 'Geldige vouchers', href: PICKUPS },
      ]} />
      <div className={styles.overviewGrid}>
        <ActivityChart groups={metrics.groups} days={30} linked />
        <Attention waiting={metrics.waiting} active={active} now={now} />
      </div>
      <section className={styles.panel}>
        <PanelHeader title="Komend aanbod"><More href={OFFER}>Al het aanbod</More></PanelHeader>
        <OfferTable listings={active.slice(0, 5)} now={now} />
      </section>
    </>
  );
}

function ListingDetails({ listing, now }) {
  const [message, setMessage] = useState(null);
  const status = listingStatus(listing, now);
  const { free, claimed, pickedUp } = ticketCounts(listing);
  const physical = listing.distributionType === 'physical';

  function run(action) {
    try {
      setMessage({ text: action() });
    } catch (error) {
      setMessage({ text: error.message, error: true });
    }
  }

  return (
    <>
      <Link href={OFFER} className={styles.back}><ArrowLeft size={16} aria-hidden="true" /> Terug naar aanbod</Link>
      <PageHeader title={listing.eventTitle} description={`${formatEventDate(listing.eventDate)} · ${listing.eventTime} · ${listing.venueName}`}>
        <Status status={status} />
      </PageHeader>
      <Metrics items={[
        { label: 'Beschikbaar', value: free, note: 'Tickets over' },
        { label: 'Gereserveerd', value: claimed, note: 'Tickets in dit aanbod' },
        { label: 'Opgehaald', value: physical ? pickedUp : '—', note: physical ? 'Bevestigde vouchers' : 'Digitaal aanbod' },
      ]} />
      <section className={styles.panel}>
        <PanelHeader title={physical ? 'Afhaalinstructies' : 'Digitaal ticket'} description={physical ? 'Pas aan wat je aan bezoekers meegeeft over de afhaling.' : 'Dit aanbod gebruikt digitale tickets.'} />
        {physical && (
          <form className={styles.editForm} onSubmit={(event) => {
            event.preventDefault();
            const fields = new FormData(event.currentTarget);
            run(() => {
              updateMockProviderListing(listing.id, Object.fromEntries(fields));
              return 'Afhaalinstructies opgeslagen.';
            });
          }}>
            <label>Afhaaladres<input name="pickupAddress" defaultValue={listing.pickupAddress} /></label>
            <label>Openingsuren<input name="pickupHours" defaultValue={listing.pickupHours} /></label>
            <label>Instructies<textarea name="pickupInstructions" defaultValue={listing.pickupInstructions} rows={3} /></label>
            <button type="submit" className={styles.primary}>Instructies opslaan</button>
          </form>
        )}
        {status === 'draft' && (
          <button type="button" className={styles.primary} onClick={() => run(() => {
            updateMockProviderListing(listing.id, { status: 'active' });
            return 'Het aanbod is gepubliceerd in deze demo.';
          })}>Concept publiceren</button>
        )}
        {message && <p className={styles.feedback} data-error={message.error || undefined} role={message.error ? 'alert' : 'status'}>{message.text}</p>}
      </section>
      {status === 'active' && (
        <section className={styles.panel}>
          <PanelHeader title="Test als bezoeker" description="Simuleer een reservatie om de voorraad en de analytics meteen te zien veranderen." />
          <ReservationDemo listing={listing} free={free} />
        </section>
      )}
    </>
  );
}

function ReservationDemo({ listing, free }) {
  const [result, setResult] = useState(null);
  return (
    <>
      <button type="button" className={styles.secondary} disabled={!free} onClick={() => {
        try {
          setResult({ code: simulateMockReservation(listing.id) });
        } catch (error) {
          setResult({ error: error.message });
        }
      }}><Ticket size={17} aria-hidden="true" /> Reservatie simuleren</button>
      {result && <p className={styles.feedback} data-error={Boolean(result.error)} role={result.error ? 'alert' : 'status'}>
        {result.error || (result.code ? <>Gereserveerd. <Link href={`${PICKUPS}?code=${encodeURIComponent(result.code)}`}>Controleer voucher {result.code}</Link></> : 'Het digitale demoticket is gereserveerd.')}
      </p>}
    </>
  );
}

function Listings({ listings, now, selectedId }) {
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const selected = listings.find((listing) => listing.id === selectedId);
  if (selected) return <ListingDetails key={selected.id} listing={selected} now={now} />;
  const matches = listings.filter((listing) => {
    return (filter === 'all' || listingStatus(listing, now) === filter) &&
      `${listing.eventTitle} ${listing.venueName}`.toLowerCase().includes(query.trim().toLowerCase());
  });
  return (
    <>
      <PageHeader title="Aanbod" description="Volg de voorraad en beheer de afhaalinstructies per evenement.">
        <Button href={NEW}><Plus size={18} aria-hidden="true" /> Tickets aanbieden</Button>
      </PageHeader>
      <section className={styles.panel}>
        {selectedId && <p className={styles.feedback} role="status">Dit aanbod is niet meer beschikbaar in deze demo.</p>}
        <PanelHeader title="Alle evenementen" />
        <div className={styles.filters}>
          <label>Zoeken<input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Evenement of locatie" /></label>
          <label>Status<select value={filter} onChange={(event) => setFilter(event.target.value)}>
            <option value="all">Alle statussen</option>
            {Object.entries(statusLabels).map(([status, label]) => <option value={status} key={status}>{label}</option>)}
          </select></label>
        </div>
        <OfferTable listings={matches} now={now} />
      </section>
    </>
  );
}

function Pickups({ listings, now, initialCode }) {
  const [code, setCode] = useState(initialCode || '');
  const [checked, setChecked] = useState(null);
  const [result, setResult] = useState(null);
  const [tab, setTab] = useState('active');
  const inputRef = useRef(null);
  const vouchers = listVouchers(listings);
  const waiting = vouchers.filter((voucher) => voucherStatus(voucher, now) === 'active')
    .sort((a, b) => Date.parse(a.expiresAt) - Date.parse(b.expiresAt));
  const history = vouchers.filter((voucher) => voucherStatus(voucher, now) !== 'active')
    .sort((a, b) => Date.parse(b.pickedUpAt || b.expiresAt) - Date.parse(a.pickedUpAt || a.expiresAt));

  function changeCode(value) {
    setCode(value);
    setChecked(null);
    setResult(null);
  }

  function submit(event) {
    event.preventDefault();
    try {
      if (checked) {
        const { listing } = confirmMockVoucher(checked.code);
        setResult({ text: `Afhaling bevestigd voor ${listing.eventTitle}.` });
        setChecked(null);
        setCode('');
        inputRef.current?.focus();
      } else {
        setChecked(inspectMockVoucher(code));
        setResult(null);
      }
    } catch (error) {
      setChecked(null);
      setResult({ text: error.message, error: true });
    }
  }

  return (
    <>
      <PageHeader title="Afhalingen" description="Controleer vouchercodes aan de toonbank en volg op wat nog opgehaald moet worden." />
      <section className={`${styles.panel} ${styles.pickupPanel}`}>
        <PanelHeader title="Voucher controleren" description="Vul de code op de voucher in en controleer de gegevens vóór je bevestigt." />
        <form className={styles.pickupForm} onSubmit={submit}>
          <div className={styles.codeControls}>
            <label>Vouchercode<input ref={inputRef} value={code} onChange={(event) => changeCode(event.target.value)} autoComplete="off" autoCapitalize="characters" spellCheck={false} required placeholder="Bijv. FT-DEMO-01" /></label>
            <button type="submit" className={styles.primary} disabled={!code.trim()}>
              {checked ? <PackageCheck size={18} aria-hidden="true" /> : <Search size={18} aria-hidden="true" />}
              {checked ? 'Afhaling bevestigen' : 'Controleer code'}
            </button>
          </div>
          {checked && <p className={styles.feedback} role="status"><CheckCircle2 size={18} aria-hidden="true" /> Geldige voucher voor <strong>{checked.listing.eventTitle}</strong> · tot {formatDeadline.format(new Date(checked.expiresAt))}</p>}
          {result && <p className={styles.feedback} data-error={result.error || undefined} role={result.error ? 'alert' : 'status'}>{result.text}</p>}
        </form>
        {waiting.length > 0 && <button type="button" className={styles.textButton} onClick={() => {
          changeCode(waiting[0].code);
          inputRef.current?.focus();
        }}>Vul een open democode in</button>}
      </section>
      <section className={styles.panel}>
        <PanelHeader title="Vouchers" />
        <div className={styles.segmented} aria-label="Voucherstatus">
          <button type="button" aria-pressed={tab === 'active'} onClick={() => setTab('active')}>Openstaand ({waiting.length})</button>
          <button type="button" aria-pressed={tab === 'history'} onClick={() => setTab('history')}>Historiek ({history.length})</button>
        </div>
        {(tab === 'active' ? waiting : history).length ? (
          <ul className={styles.voucherList}>
            {(tab === 'active' ? waiting : history).map((voucher) => {
              const pickedUp = voucher.status === 'picked_up';
              return (
                <li key={voucher.code}>
                  <span><strong>{voucher.listing.eventTitle}</strong><small>{voucher.code}</small></span>
                  <span>{tab === 'active' ? 'Tot' : pickedUp ? 'Opgehaald' : 'Verlopen'} {formatDeadline.format(new Date(voucher.pickedUpAt || voucher.expiresAt))}</span>
                  {tab === 'active' && <button type="button" className={styles.textButton} onClick={() => {
                    changeCode(voucher.code);
                    inputRef.current?.focus();
                  }}>Gebruik code</button>}
                </li>
              );
            })}
          </ul>
        ) : <Empty>{tab === 'active' ? 'Alle afhalingen zijn afgehandeld.' : 'Er zijn nog geen bevestigde of verlopen vouchers.'}</Empty>}
      </section>
    </>
  );
}

function Analytics({ listings, now }) {
  const [days, setDays] = useState(30);
  const [distribution, setDistribution] = useState('all');
  const [eventId, setEventId] = useState('all');
  const eligible = listings.filter((listing) =>
    listing.status !== 'draft' && (distribution === 'all' || listing.distributionType === distribution)
  );
  const selectedEvent = eligible.find((listing) => listing.id === eventId);
  const filtered = selectedEvent ? [selectedEvent] : eligible;
  const { groups, rows, claims, pickups, rate } = providerMetrics(filtered, days, now);
  const sorted = rows.sort((a, b) => b.claims - a.claims || a.listing.eventDate.localeCompare(b.listing.eventDate));

  return (
    <>
      <PageHeader title="Analytics" description="Volg reservaties en afhalingen per periode en per evenement." />
      <div className={styles.filters}>
        <label>Periode<select value={days} onChange={(event) => setDays(Number(event.target.value))}>
          <option value={7}>Laatste 7 dagen</option><option value={30}>Laatste 30 dagen</option><option value={90}>Laatste 90 dagen</option>
        </select></label>
        <label>Distributie<select value={distribution} onChange={(event) => {
          setDistribution(event.target.value);
          setEventId('all');
        }}><option value="all">Alle distributies</option><option value="physical">Afhalen</option><option value="digital">Digitaal</option></select></label>
        <label>Evenement<select value={selectedEvent?.id || 'all'} onChange={(event) => setEventId(event.target.value)}>
          <option value="all">Alle evenementen</option>
          {eligible.map((listing) => <option value={listing.id} key={listing.id}>{listing.eventTitle}</option>)}
        </select></label>
      </div>
      <Metrics items={[
        { label: 'Gereserveerde tickets', value: claims, note: 'Binnen de gekozen periode' },
        { label: 'Bevestigde afhalingen', value: pickups, note: 'Binnen de gekozen periode' },
        { label: 'Afhaalpercentage', value: rate === null ? '—' : `${rate}%`, note: 'Fysieke reservaties met gesloten afhaaltermijn' },
      ]} />
      <ActivityChart groups={groups} days={days} />
      <section className={styles.panel}>
        <PanelHeader title="Resultaten per evenement" description="Reservaties en afhalingen binnen de gekozen periode. Voorraad op dit moment." />
        {sorted.length ? (
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead><tr><th>Evenement</th><th>Gereserveerd</th><th>Opgehaald</th><th>Beschikbaar</th></tr></thead>
              <tbody>{sorted.map(({ listing, claims: eventClaims, pickups: eventPickups }) => (
                <tr key={listing.id}>
                  <th scope="row"><Link href={offerHref(listing.id)}>{listing.eventTitle}</Link><small>{formatEventDate(listing.eventDate)} · {listing.distributionType === 'digital' ? 'Digitaal' : 'Afhalen'}</small></th>
                  <td>{eventClaims}</td><td>{listing.distributionType === 'digital' ? '—' : eventPickups}</td><td>{ticketCounts(listing).free}</td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        ) : <Empty>Er is geen aanbod voor deze selectie.</Empty>}
      </section>
    </>
  );
}

function DemoFooter({ onReset }) {
  const [confirming, setConfirming] = useState(false);
  const [message, setMessage] = useState(null);
  return (
    <footer className={styles.footer}>
      <span>Demo-omgeving · wijzigingen worden lokaal in deze browser bewaard.</span>
      {confirming ? (
        <div className={styles.resetControls}>
          <span>Voorbeelddata terugzetten en wijzigingen wissen?</span>
          <button type="button" className={styles.textButton} onClick={() => {
            try {
              resetMockProviderListings();
              onReset();
              setMessage({ text: 'De voorbeelddata zijn teruggezet.' });
            } catch (error) {
              setMessage({ text: error.message, error: true });
            }
            setConfirming(false);
          }}>Ja, herstel</button>
          <button type="button" className={styles.textButton} onClick={() => setConfirming(false)}>Annuleren</button>
        </div>
      ) : <button type="button" className={styles.textButton} onClick={() => {
        setMessage(null);
        setConfirming(true);
      }}>Herstel demodata</button>}
      {message && <span role={message.error ? 'alert' : 'status'}>{message.text}</span>}
    </footer>
  );
}

export default function PartnerPortal({ view, selectedId, initialCode }) {
  const { session } = useAuth();
  const listings = useSyncExternalStore(subscribeToMockProviderListings, readMockProviderListings, emptySnapshot);
  const [now, setNow] = useState(() => Date.now());
  const [resetCount, setResetCount] = useState(0);
  useEffect(() => {
    const clock = window.setInterval(() => setNow(Date.now()), 15_000);
    const refresh = subscribeToMockProviderListings(() => setNow(Date.now()));
    return () => {
      window.clearInterval(clock);
      refresh();
    };
  }, []);
  const data = listings || [];
  const name = session?.user.providerProfile?.businessName || 'FreeTicket-partner';

  return (
    <div className={`portal-page ${styles.page}`}>
      <div className={styles.container}>
        <Fragment key={resetCount}>
          {view === 'overview' && <Overview listings={data} name={name} now={now} />}
          {view === 'listings' && <Listings listings={data} now={now} selectedId={selectedId} />}
          {view === 'pickups' && <Pickups key={initialCode} listings={data} now={now} initialCode={initialCode} />}
          {view === 'analytics' && <Analytics listings={data} now={now} />}
        </Fragment>
        <DemoFooter onReset={() => setResetCount((count) => count + 1)} />
      </div>
    </div>
  );
}
