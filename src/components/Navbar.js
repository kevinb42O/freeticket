'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect, useRef } from 'react';
import { LogIn, LogOut, Menu, TicketCheck, UserPlus, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/components/auth/AuthProvider';
import { luxurySpring, smoothEase } from '@/components/MotionWrapper';
import BrandLogo from '@/components/BrandLogo';

export default function Navbar() {
  const pathname = usePathname();
  const { session, signOut } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuToggle = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isProvider = pathname?.startsWith('/provider');
  const isAdmin = pathname?.startsWith('/admin');
  const isProviderAuth = pathname === '/provider' || pathname === '/provider/registreren';
  const isProviderUser = session?.activeRole === 'provider';
  const isConsumer = session?.activeRole === 'consumer';

  function signOutFromMobileMenu() {
    signOut();
    setMobileOpen(false);
    menuToggle.current?.focus();
  }

  if (isProviderAuth) return null;

  return (
    <nav
      className={`navbar ${mobileOpen ? 'mobile-open' : ''} ${scrolled ? 'is-scrolled' : ''}`}
      aria-label="Hoofdnavigatie"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && mobileOpen) {
          setMobileOpen(false);
          menuToggle.current?.focus();
        }
      }}
    >
      <div className="navbar-inner">
        <motion.div
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          transition={luxurySpring}
        >
          <Link href="/" className="navbar-logo" onClick={() => setMobileOpen(false)}>
            <BrandLogo loading="eager" />
          </Link>
        </motion.div>

        <ul className="navbar-links">
          {!isProvider && !isAdmin && (
            <>
              <li><Link href="/evenementen" className={pathname === '/evenementen' ? 'active' : ''}>Evenementen</Link></li>
              <li><Link href="/hoe-werkt-het" className={pathname === '/hoe-werkt-het' ? 'active' : ''}>Hoe werkt het?</Link></li>
              <li><Link href="/over-ons" className={pathname === '/over-ons' ? 'active' : ''}>Over Ons</Link></li>
              <li><Link href="/faq" className={pathname === '/faq' ? 'active' : ''}>FAQ</Link></li>
            </>
          )}
          {isProvider && (
            <>
              {[
                ['/provider/dashboard', 'Overzicht'],
                ['/provider/mijn-listings', 'Aanbod'],
                ['/provider/afhalingen', 'Afhalingen'],
                ['/provider/analytics', 'Analytics'],
              ].map(([href, label]) => (
                <li key={href}><Link href={href} className={pathname === href ? 'active' : ''} aria-current={pathname === href ? 'page' : undefined}>{label}</Link></li>
              ))}
            </>
          )}
          {isAdmin && (
            <>
              <li><Link href="/admin" className={pathname === '/admin' ? 'active' : ''}>Dashboard</Link></li>
              <li><Link href="/admin/gebruikers" className={pathname === '/admin/gebruikers' ? 'active' : ''}>Gebruikers</Link></li>
              <li><Link href="/admin/listings" className={pathname === '/admin/listings' ? 'active' : ''}>Listings</Link></li>
              <li><Link href="/admin/meldingen" className={pathname === '/admin/meldingen' ? 'active' : ''}>Meldingen</Link></li>
              <li><Link href="/admin/configuratie" className={pathname === '/admin/configuratie' ? 'active' : ''}>Configuratie</Link></li>
            </>
          )}
        </ul>

        <div className="navbar-actions">
          {!isProvider && !isAdmin && (isConsumer ? (
            <>
              <button type="button" className="btn btn-quiet btn-sm navbar-signout" onClick={signOut}><LogOut size={16} /> Uitloggen</button>
              <Link href="/account/mijn-tickets" className="btn btn-primary btn-sm"><TicketCheck size={16} /> Mijn tickets</Link>
            </>
          ) : (
            <>
              <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.96 }}>
                <Link href="/inloggen" className="btn btn-quiet btn-sm"><LogIn size={16} /> Inloggen</Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} transition={luxurySpring}>
                <Link href="/registreren" className="btn btn-primary btn-sm"><UserPlus size={16} /> Account maken</Link>
              </motion.div>
              <Link href="/provider/registreren" className="navbar-partner-link">Voor partners</Link>
            </>
          ))}
          {isProvider && (
            <>
              {isProviderUser && <span className="navbar-user"><span>{session.user.providerProfile?.businessName?.[0] || 'P'}</span>{session.user.providerProfile?.businessName || session.user.firstName}</span>}
              {isProviderUser && <button type="button" className="btn btn-quiet btn-sm navbar-signout" onClick={signOut}><LogOut size={16} /> Uitloggen</button>}
              <Link href="/" className="btn btn-secondary btn-sm">Naar website</Link>
            </>
          )}
          {isAdmin && (
            <Link href="/" className="btn btn-secondary btn-sm">Terug naar Site</Link>
          )}
        </div>

        <motion.button
          ref={menuToggle}
          className="navbar-mobile-toggle"
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label={mobileOpen ? 'Menu sluiten' : 'Menu openen'}
          aria-expanded={mobileOpen}
          aria-controls={mobileOpen ? 'mobile-navigation' : undefined}
          whileTap={{ scale: 0.9 }}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={21} />}
        </motion.button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            className="navbar-mobile-menu"
            initial={{ opacity: 0, y: -15, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -15, scale: 0.98 }}
            transition={{ duration: 0.25, ease: smoothEase }}
          >
            {isProvider ? (
              <>
                <div className="navbar-mobile-routes">
                  <Link href="/" onClick={() => setMobileOpen(false)}>Home</Link>
                  <Link href="/provider/dashboard" onClick={() => setMobileOpen(false)}>Overzicht</Link>
                  <Link href="/provider/mijn-listings" onClick={() => setMobileOpen(false)}>Aanbod</Link>
                  <Link href="/provider/afhalingen" onClick={() => setMobileOpen(false)}>Afhalingen</Link>
                  <Link href="/provider/analytics" onClick={() => setMobileOpen(false)}>Analytics</Link>
                  <Link href="/provider/nieuw-ticket" onClick={() => setMobileOpen(false)}>Tickets aanbieden</Link>
                </div>
                <div className="navbar-mobile-actions">
                  {isProviderUser && <button type="button" className="navbar-mobile-signout" onClick={signOutFromMobileMenu}><LogOut size={17} /> Uitloggen</button>}
                </div>
              </>
            ) : isAdmin ? (
              <>
                <div className="navbar-mobile-routes">
                  <Link href="/" onClick={() => setMobileOpen(false)}>Home</Link>
                  <Link href="/admin" onClick={() => setMobileOpen(false)}>Dashboard</Link>
                  <Link href="/admin/gebruikers" onClick={() => setMobileOpen(false)}>Gebruikers</Link>
                  <Link href="/admin/listings" onClick={() => setMobileOpen(false)}>Listings</Link>
                  <Link href="/admin/meldingen" onClick={() => setMobileOpen(false)}>Meldingen</Link>
                  <Link href="/admin/configuratie" onClick={() => setMobileOpen(false)}>Configuratie</Link>
                </div>
              </>
            ) : (
              <>
                <div className="navbar-mobile-routes">
                  <Link href="/" onClick={() => setMobileOpen(false)}>Home</Link>
                  <Link href="/evenementen" onClick={() => setMobileOpen(false)}>Evenementen</Link>
                  <Link href="/hoe-werkt-het" onClick={() => setMobileOpen(false)}>Hoe werkt het?</Link>
                  <Link href="/over-ons" onClick={() => setMobileOpen(false)}>Over ons</Link>
                  <Link href="/faq" onClick={() => setMobileOpen(false)}>FAQ</Link>
                  <Link href="/provider/registreren" onClick={() => setMobileOpen(false)}>Voor partners</Link>
                </div>
                <div className="navbar-mobile-actions">
                  {isConsumer ? (
                    <>
                      <Link href="/account/mijn-tickets" onClick={() => setMobileOpen(false)}>Mijn tickets</Link>
                      <button type="button" className="navbar-mobile-signout" onClick={signOutFromMobileMenu}><LogOut size={17} /> Uitloggen</button>
                    </>
                  ) : (
                    <>
                      <Link href="/inloggen" onClick={() => setMobileOpen(false)}>Inloggen</Link>
                      <Link href="/registreren" onClick={() => setMobileOpen(false)}>Account maken</Link>
                    </>
                  )}
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
