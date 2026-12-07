'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CalendarDays,
  ChevronDown,
  CheckCircle2,
  Music2,
  Shapes,
  Sparkles,
  Ticket,
  Trophy,
  UsersRound,
} from 'lucide-react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { CATEGORIES } from '@/lib/utils';
import EventCard from '@/components/EventCard';
import CoralDivider from '@/components/CoralDivider';
import {
  MotionFadeIn,
  MotionStaggerContainer,
  MotionStaggerItem,
  luxurySpring,
} from '@/components/MotionWrapper';

const PARTNER_LOGOS = {
  'Frituur Chez Marcel': '/images/partners/frituur-chez-marcel.svg',
  'Bakkerij Peeters': '/images/partners/bakkerij-peeters.svg',
  'Apotheek Zonnebloem': '/images/partners/apotheek-zonnebloem.svg',
  'Slagerij Devos': '/images/partners/slagerij-devos.svg',
  "Boekhandel 't Schrijverke": '/images/partners/boekhandel-schrijverke.svg',
  'Café De Zeemeermin': '/images/partners/cafe-zeemeermin.svg',
};

const categoryIcons = {
  sport: Trophy,
  music: Music2,
  theater: Sparkles,
  kids: UsersRound,
  other: Shapes,
};

const EVENTS_PER_PAGE = 6;

const HOME_CARD_IMAGES = {
  'demo-programma-monoloog': {
    src: '/images/events/demo-programma-monoloog-home.webp',
    position: '50% 70%',
  },
};

function focusEventCard(item) {
  item?.querySelector('a')?.focus();
}

export function HomeDiscoverSection({ stats, categoryCounts, listings }) {
  const [visibleCount, setVisibleCount] = useState(EVENTS_PER_PAGE);
  const firstNewIndex = visibleCount > EVENTS_PER_PAGE ? visibleCount - EVENTS_PER_PAGE : -1;

  return (
    <section className="home-discover">
      <div className="container">
        <MotionFadeIn direction="up" distance={30} duration={0.7}>
          <div className="home-section-heading">
            <div>
              <span className="home-kicker">
                <i /> Nu beschikbaar in Oostende
              </span>
              <h2>Kies wat je niet wilt missen.</h2>
            </div>
            <div className="home-discover-summary">
              <span>
                <Ticket size={15} /> {stats.totalTickets} vrije plaatsen
              </span>
              <Link href="/evenementen" className="home-text-link home-text-link-dark">
                Alle evenementen <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </MotionFadeIn>

        <MotionStaggerContainer
          staggerChildren={0.08}
          className="home-categories"
          aria-label="Evenementcategorieën"
        >
          {Object.entries(CATEGORIES).map(([key, category]) => {
            const CategoryIcon = categoryIcons[key];
            const count = categoryCounts[key] || 0;
            return (
              <MotionStaggerItem key={key} direction="up" distance={20}>
                <motion.div
                  whileHover={{ y: -4, scale: 1.03, transition: luxurySpring }}
                  whileTap={{ scale: 0.96 }}
                >
                  <Link href={`/evenementen?cat=${key}`}>
                    <CategoryIcon size={19} />
                    <span>{category.label}</span>
                    {count > 0 && <small>{count}</small>}
                  </Link>
                </motion.div>
              </MotionStaggerItem>
            );
          })}
        </MotionStaggerContainer>

        {listings.length > 0 ? (
          <>
            <MotionStaggerContainer
              id="home-event-list"
              staggerChildren={0.12}
              className="events-grid home-events-grid"
            >
              {listings.slice(0, visibleCount).map((listing, index) => (
                <MotionStaggerItem
                  key={listing.id}
                  className="event-card-grid-item"
                  direction="up"
                  distance={30}
                  initial={index >= EVENTS_PER_PAGE ? false : undefined}
                  ref={index === firstNewIndex ? focusEventCard : undefined}
                >
                  <EventCard listing={listing} image={HOME_CARD_IMAGES[listing.id]} />
                </MotionStaggerItem>
              ))}
            </MotionStaggerContainer>

            {visibleCount < listings.length && (
              <div className="home-events-actions">
                <button
                  type="button"
                  className="btn btn-secondary home-events-more"
                  aria-controls="home-event-list"
                  onClick={() => setVisibleCount((count) => count + EVENTS_PER_PAGE)}
                >
                  Toon meer evenementen <ChevronDown size={17} aria-hidden="true" />
                </button>
              </div>
            )}
          </>
        ) : (
          <MotionFadeIn>
            <div className="home-empty">Nieuwe tickets komen eraan. Kijk binnenkort nog eens.</div>
          </MotionFadeIn>
        )}
      </div>
    </section>
  );
}

export function GeometricDivider() {
  return (
    <MotionFadeIn direction="none" duration={1}>
      <CoralDivider />
    </MotionFadeIn>
  );
}

export function HomeHowSection() {
  const steps = [
    {
      num: '01',
      title: 'Kies je event',
      desc: 'Bekijk het actuele aanbod en vind een moment dat bij je past.',
    },
    {
      num: '02',
      title: 'Bevestig discreet',
      desc: 'Maak gratis een account aan en bevestig je aanvraag.',
    },
    {
      num: '03',
      title: 'Beleef het',
      desc: 'Ontvang je ticket digitaal of haal het lokaal op. Klaar.',
    },
  ];

  return (
    <section className="home-how">
      <div className="container home-how-layout">
        <MotionFadeIn direction="left" distance={40} className="home-how-intro">
          <span className="home-kicker">
            <i /> Eenvoudig geregeld
          </span>
          <h2>Jouw plek. Zo geregeld.</h2>
          <p>
            100% gratis en zonder verborgen kosten. Kies eenvoudig je evenement, reserveer discreet en ontvang meteen je ticket.
          </p>
          <Link href="/hoe-werkt-het" className="home-text-link">
            Lees hoe we eerlijk verdelen <ArrowRight size={17} />
          </Link>
          <div className="home-how-note">
            <CalendarDays size={17} />
            <span>
              <strong>Elke week nieuw aanbod.</strong> Lokale organisatoren en handelaars delen plaatsen die anders leeg blijven.
            </span>
          </div>
        </MotionFadeIn>

        <MotionStaggerContainer
          staggerChildren={0.15}
          direction="right"
          className="home-steps"
          style={{ listStyle: 'none' }}
        >
          {steps.map((step) => (
            <MotionStaggerItem key={step.num} direction="right" distance={35}>
              <motion.li
                data-step={step.num}
                whileHover={{ x: 6, transition: luxurySpring }}
              >
                <span>{step.num}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
              </motion.li>
            </MotionStaggerItem>
          ))}
        </MotionStaggerContainer>
      </div>
    </section>
  );
}

export function HomePartnersSection({ providers }) {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 22,
    mass: 0.1,
  });

  // Vertical travel extended to 275px so the card glides further down while staying above the section line
  const yCardBlob = useTransform(smoothProgress, [0.1, 0.75], [-10, 275]);

  const filteredProviders = providers.filter(
    (provider) => !provider.businessName?.toLocaleLowerCase('nl-BE').includes('schrijverke')
  );

  const pillars = [
    {
      num: '01',
      title: 'Discreet & Waardig',
      desc: 'Geen publieke afprijzingen of stigma. Tickets gaan rechtstreeks naar bewoners uit Oostende.',
    },
    {
      num: '02',
      title: 'Nul administratie',
      desc: 'Geen kassa-integraties of ticketverkoop. U meldt uw plaatsen, wij verzorgen de verdeling.',
    },
    {
      num: '03',
      title: 'Echte stadsimpact',
      desc: 'Oostendenaars waarderen handelaars en organisatoren die bijdragen aan een bruisende stad.',
    },
  ];

  return (
    <section ref={sectionRef} className="home-partners">
      <div className="container home-partners-inner">
        <MotionFadeIn direction="left" distance={35} className="home-partner-copy">
          <span className="home-kicker">
            <i /> Samen met Oostendse handelaars
          </span>
          <h2>Stoelen vul je niet met korting, maar met mensen.</h2>
          <p>
            Elk optreden, elke wedstrijd en elke voorstelling verdient een volle zaal. Als partner in Oostende maak je ongebruikte plaatsen discreet beschikbaar voor lokale inwoners.
          </p>

          <div className="home-partner-editorial-pillars">
            {pillars.map((pillar) => (
              <div key={pillar.num} className="home-partner-pillar-item">
                <span className="pillar-num">{pillar.num}</span>
                <div className="pillar-content">
                  <strong>{pillar.title}</strong>
                  <p>{pillar.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </MotionFadeIn>

        <MotionFadeIn direction="right" distance={35} delay={0.15} className="home-partner-abstract-container">
          <motion.div
            className="home-partner-cta-abstract"
            style={{ y: yCardBlob }}
            whileHover={{ scale: 1.02, transition: luxurySpring }}
            animate={{
              borderRadius: [
                '60% 40% 64% 36% / 44% 56% 44% 56%',
                '48% 52% 68% 32% / 54% 46% 54% 46%',
                '66% 34% 52% 48% / 42% 58% 42% 58%',
                '60% 40% 64% 36% / 44% 56% 44% 56%',
              ],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <motion.div
              className="home-partner-organic-bg"
              animate={{
                scale: [1, 1.25, 1],
                opacity: [0.35, 0.75, 0.35],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />

            <div className="home-partner-abstract-content">
              <h3>Maak van een lege stoel een onvergetelijk moment.</h3>

              <div className="home-partner-abstract-actions">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} transition={luxurySpring}>
                  <Link href="/provider/registreren" className="home-button home-button-organic">
                    Partner worden <ArrowRight size={18} />
                  </Link>
                </motion.div>
                <Link href="/hoe-werkt-het" className="home-text-link home-text-link-organic">
                  Hoe partners bijdragen <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </motion.div>
        </MotionFadeIn>

        <MotionFadeIn direction="up" distance={30} delay={0.25} className="home-partner-names">
          <div className="home-partner-names-header">
            <span>Aangesloten organisatoren & handelaars</span>
            <small><CheckCircle2 size={14} /> Geverifieerde partners in Oostende</small>
          </div>

          <MotionStaggerContainer staggerChildren={0.08} className="home-partner-logos-grid">
            {filteredProviders.map((provider) => (
              <MotionStaggerItem key={provider.businessName}>
                <motion.div
                  className="home-partner-logo-card"
                  whileHover={{ scale: 1.05, y: -4, transition: luxurySpring }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={PARTNER_LOGOS[provider.businessName] || '/images/partners/lokale-partner.svg'}
                    alt={`Logo van ${provider.businessName}`}
                    width={320}
                    height={90}
                  />
                  <span className="home-partner-card-name">{provider.businessName}</span>
                </motion.div>
              </MotionStaggerItem>
            ))}
          </MotionStaggerContainer>
        </MotionFadeIn>
      </div>
    </section>
  );
}
