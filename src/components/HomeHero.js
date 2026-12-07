'use client';

import { useDeferredValue, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowRight, CalendarDays, MapPin, Music2, Search, Sparkles, Ticket, Trophy, UsersRound } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion, useScroll, useTransform, useSpring } from 'framer-motion';
import { isDemoListing } from '@/lib/utils';

const CATEGORY_LABELS = {
  sport: 'Sport',
  music: 'Muziek',
  theater: 'Theater',
  kids: 'Gezin',
  other: 'Andere',
};

const CATEGORY_SUGGESTIONS = {
  sport: 'voetbal',
  music: 'concert',
  theater: 'theater',
  kids: 'iets voor de kids',
  other: 'Kursaal',
};

const QUICK_FILTERS = [
  { id: 'theater', label: 'Theater', icon: Sparkles },
  { id: 'music', label: 'Muziek', icon: Music2 },
  { id: 'sport', label: 'Sport', icon: Trophy },
  { id: 'kids', label: 'Gezin', icon: UsersRound },
];

const smoothEase = [0.22, 1, 0.36, 1];
const luxuryEase = [0.16, 1, 0.3, 1];

export default function HomeHero({ listings = [], stats = { totalTickets: 0 } }) {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const [activeScene, setActiveScene] = useState(0);
  const isReducedMotion = useReducedMotion();
  
  const heroRef = useRef(null);
  const searchRef = useRef(null);
  const deferredQuery = useDeferredValue(query.trim().toLocaleLowerCase('nl-BE'));

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.1,
  });

  const yParallax = useTransform(smoothProgress, [0, 1], ['0%', '20%']);
  const scaleParallax = useTransform(smoothProgress, [0, 1], [1, 1.07]);
  const opacityParallax = useTransform(smoothProgress, [0, 0.85], [1, 0.35]);

  const yOrb1 = useTransform(smoothProgress, [0, 1], [0, 140]);
  const yOrb2 = useTransform(smoothProgress, [0, 1], [0, -100]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setFocused(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const heroScenes = listings.reduce((scenes, listing) => {
    if (scenes.some((scene) => scene.category === listing.category)) return scenes;
    return [...scenes, listing];
  }, []).slice(0, 5);

  if (!heroScenes.length) {
    heroScenes.push({
      id: 'community',
      category: 'other',
      eventTitle: 'Samen uit in Oostende',
      image: '/images/event-crowd-hero.jpg',
    });
  }
  const sceneCount = heroScenes.length;

  useEffect(() => {
    if (sceneCount < 2 || isReducedMotion) return undefined;
    const timer = setInterval(() => setActiveScene((index) => (index + 1) % sceneCount), 7000);
    return () => clearInterval(timer);
  }, [sceneCount, isReducedMotion]);

  const safeActiveScene = activeScene % sceneCount;

  const results = deferredQuery
    ? listings.filter((listing) => [
        listing.eventTitle,
        listing.venueName,
        listing.providerName,
        CATEGORY_LABELS[listing.category],
      ].some((value) => value?.toLocaleLowerCase('nl-BE').includes(deferredQuery))).slice(0, 4)
    : listings.slice(0, 3);
  const panelOpen = focused || query.length > 0;

  const featuredListing = listings.find((listing) => listing.ticketCount > 0);

  return (
    <section ref={heroRef} className="home-hero">
      <div className="home-hero-media" aria-hidden="true">
        <motion.div
          className="home-hero-parallax-track"
          style={
            isReducedMotion
              ? undefined
              : {
                  y: yParallax,
                  scale: scaleParallax,
                  opacity: opacityParallax,
                }
          }
        >
          {heroScenes.map((scene, index) => {
            const isActive = index === safeActiveScene;
            return (
              <motion.div
                className={`home-hero-scene ${isActive ? 'is-active' : ''}`}
                key={scene.id}
                initial={{
                  opacity: index === 0 ? 1 : 0,
                  scale: index === 0 ? 1.02 : 1.12,
                  filter: index === 0 ? 'blur(0px)' : 'blur(10px)',
                }}
                animate={{
                  opacity: isActive ? 1 : 0,
                  scale: isActive ? 1.02 : 1.14,
                  filter: isActive ? 'blur(0px)' : 'blur(8px)',
                }}
                transition={{
                  duration: 1.6,
                  ease: luxuryEase,
                }}
              >
                <Image
                  src={scene.image}
                  alt=""
                  fill
                  loading="eager"
                  priority={index === 0}
                  sizes="(max-width: 640px) 100vw, 67vw"
                  className="home-hero-image"
                />
              </motion.div>
            );
          })}
        </motion.div>
        <div className="home-hero-overlay" />
      </div>
      <div className="home-hero-grain" aria-hidden="true" />
      
      <div className="hero-ambient-mesh" aria-hidden="true">
        <motion.div
          className="mesh-orb mesh-orb-1"
          style={{ y: isReducedMotion ? 0 : yOrb1 }}
          animate={{
            x: [-6, 6, -6],
            scale: [1, 1.06, 1],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="mesh-orb mesh-orb-2"
          style={{ y: isReducedMotion ? 0 : yOrb2 }}
          animate={{
            x: [8, -8, 8],
            scale: [1.05, 1, 1.05],
          }}
          transition={{
            duration: 11,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      <div className="container home-hero-inner">

        <div className="home-hero-content-grid">
          <div className="home-hero-copy">
            <h1>
              <span className="home-hero-line is-kicker">
                <motion.span
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.25, ease: smoothEase }}
                >
                  Beleef het beste
                </motion.span>
              </span>
              <span className="home-hero-line">
                <motion.span
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.38, ease: smoothEase }}
                >
                  van Oostende,
                </motion.span>
              </span>
              <span className="home-hero-line">
                <motion.span
                  initial={{ opacity: 0, y: 32 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.5, ease: smoothEase }}
                >
                  helemaal <em>gratis.</em>
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.62, ease: smoothEase }}
            >
              Ontdek tickets voor sport, muziek en cultuur, geschonken door Oostendse handelaars.
            </motion.p>

            <Link href="/evenementen" className="btn btn-primary home-browse-link">
              Bekijk gratis tickets <ArrowRight size={17} />
            </Link>

            <motion.div
              ref={searchRef}
              className={`home-event-search ${panelOpen ? 'is-open' : ''}`}
              initial={{ opacity: 0, y: 25, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.75, ease: smoothEase }}
            >
              <form
                className="home-event-search-bar"
                role="search"
                onSubmit={(event) => {
                  event.preventDefault();
                  if (results[0]) window.location.assign(`/evenementen/${results[0].id}`);
                }}
              >
                <Search size={20} strokeWidth={1.8} />
                <div className="home-event-search-field">
                  <input
                    id="home-event-search"
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    onFocus={() => setFocused(true)}
                    aria-label="Zoek tussen evenementen"
                    autoComplete="off"
                  />
                  {!query && (
                    <span className="home-event-search-ghost" aria-hidden="true">
                      Zoek op{' '}
                      <AnimatePresence mode="wait">
                        <motion.em
                          key={safeActiveScene}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.3, ease: smoothEase }}
                        >
                          “{CATEGORY_SUGGESTIONS[heroScenes[safeActiveScene]?.category] || 'evenementen'}”
                        </motion.em>
                      </AnimatePresence>
                    </span>
                  )}
                </div>
                <motion.button
                  type="submit"
                  aria-label="Open het eerste zoekresultaat"
                  disabled={!results.length}
                  whileHover={results.length ? { scale: 1.08, rotate: -6 } : undefined}
                  whileTap={results.length ? { scale: 0.92 } : undefined}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                >
                  <ArrowRight size={20} />
                </motion.button>
              </form>

              {/* Quick Filters Chips */}
              <div className="home-hero-chips" role="group" aria-label="Snelfilters">
                {QUICK_FILTERS.map((filter) => {
                  const isActive = query.toLowerCase() === filter.label.toLowerCase();
                  const FilterIcon = filter.icon;
                  return (
                    <motion.button
                      key={filter.id}
                      type="button"
                      aria-pressed={isActive}
                      className={`home-chip-btn ${isActive ? 'is-active' : ''}`}
                      onClick={() => {
                        if (isActive) {
                          setQuery('');
                        } else {
                          setQuery(filter.label);
                          setFocused(true);
                        }
                      }}
                      whileHover={{ scale: 1.04, y: -1 }}
                      whileTap={{ scale: 0.96 }}
                    >
                      <FilterIcon size={15} aria-hidden="true" /> {filter.label}
                    </motion.button>
                  );
                })}
              </div>

              <AnimatePresence>
                {panelOpen && (
                  <motion.div
                    className="home-event-results"
                    initial={{ opacity: 0, y: -8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.98 }}
                    transition={{ duration: 0.22, ease: smoothEase }}
                  >
                    <div className="home-event-results-heading">
                      <span>{deferredQuery ? `${results.length} gevonden` : 'Binnenkort in Oostende'}</span>
                      <Link href="/evenementen">Alles bekijken <ArrowRight size={14} /></Link>
                    </div>
                    {results.length ? (
                      results.map((listing, idx) => (
                        <motion.div
                          key={listing.id}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.2, delay: idx * 0.04, ease: smoothEase }}
                        >
                          <Link href={`/evenementen/${listing.id}`} className="home-event-result">
                            <span className="home-event-result-image">
                              <Image src={listing.image} alt="" fill sizes="88px" />
                            </span>
                            <span className="home-event-result-copy">
                              <small>{CATEGORY_LABELS[listing.category]}</small>
                              <strong>{listing.eventTitle}</strong>
                              <span>
                                <span><CalendarDays size={13} aria-hidden="true" /> {listing.formattedDate}</span>
                                <span><MapPin size={13} aria-hidden="true" /> {listing.venueName}</span>
                              </span>
                            </span>
                            <span className="home-event-result-tickets"><Ticket size={14} /> {listing.ticketCount}</span>
                            <span className="home-event-result-arrow">
                              <ArrowRight size={16} />
                            </span>
                          </Link>
                        </motion.div>
                      ))
                    ) : (
                      <div className="home-event-no-results">
                        <strong>Niets gevonden voor “{query}”</strong>
                        <span>Probeer bijvoorbeeld muziek, sport, theater of een locatie.</span>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

          {featuredListing && <motion.div
            className="home-hero-preview-col"
            initial={{ opacity: 0, x: 30 }}
            animate={{
              opacity: 1,
              x: 0,
              y: isReducedMotion ? 0 : [-5, 5, -5],
            }}
            transition={{
              opacity: { duration: 0.8, delay: 0.5, ease: smoothEase },
              x: { duration: 0.8, delay: 0.5, ease: smoothEase },
              y: { duration: 6, repeat: Infinity, ease: 'easeInOut' }
            }}
          >
            <div className="home-hero-preview-card full-bg-card">
              <Image
                src={featuredListing.image}
                alt={featuredListing.eventTitle}
                fill
                loading="eager"
                sizes="380px"
                className="preview-card-bg-img"
              />
              <div className="preview-card-overlay" />

              <div className="preview-card-inner">
                <div className="preview-card-header">
                  <span className="preview-badge">
                    <span className="pulse-dot" />
                    <span>{isDemoListing(featuredListing.id) ? 'Demo-evenement' : 'Uitgelicht'}</span>
                  </span>
                  <span className="preview-ticket-count">
                    <Ticket size={12} />
                    <span>{featuredListing.ticketCount} vrij</span>
                  </span>
                </div>

                <div className="preview-card-content">
                  <div className="preview-tags-row">
                    <span className="preview-category-tag">
                      <Sparkles size={11} /> {CATEGORY_LABELS[featuredListing.category] || 'Andere'}
                    </span>
                    <span className="preview-date-tag">
                      <CalendarDays size={11} /> {featuredListing.formattedDate}
                    </span>
                  </div>

                  <h3 className="preview-title">{featuredListing.eventTitle}</h3>
                  
                  <p className="preview-venue">
                    <MapPin size={13} /> {featuredListing.venueName} • Oostende
                  </p>

                  {featuredListing.eventDescription && <p className="preview-description">{featuredListing.eventDescription}</p>}

                  {featuredListing.providerName && (
                    <div className="preview-sponsor-meta">
                      <span>Geschonken door <strong>{featuredListing.providerName}</strong></span>
                    </div>
                  )}

                  <Link
                    href={`/evenementen/${featuredListing.id}`}
                    className="preview-claim-btn"
                  >
                    <span>Bekijk evenement</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>}
        </div>

        <motion.div
          className="home-hero-footerline"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9, ease: smoothEase }}
        >
          <motion.span whileHover={{ y: 2 }} transition={{ duration: 0.2 }}>
            <Link href="/hoe-werkt-het">Hoe werkt FreeTicket? <ArrowDown size={15} /></Link>
          </motion.span>
          <span className="home-hero-ticket-count">{stats.totalTickets} vrije plaatsen bij komende evenementen</span>
        </motion.div>
      </div>
    </section>
  );
}
