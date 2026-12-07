'use client';

import Link from 'next/link';
import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { MotionFadeIn, MotionStaggerContainer, MotionStaggerItem, luxurySpring } from './MotionWrapper';
import BrandLogo from './BrandLogo';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <MotionFadeIn direction="up" distance={20} viewportMargin="100px 0px 0px 0px" className="footer-main">
          <div className="footer-brand">
            <motion.div whileHover={{ scale: 1.03 }} transition={luxurySpring} style={{ display: 'inline-block' }}>
              <Link href="/" className="footer-logo">
                <BrandLogo />
              </Link>
            </motion.div>
            <p>Gratis plaatsen. Echte momenten. Voor en door Oostende.</p>
            <div className="footer-contact">
              <span><MapPin size={15} /> Oostende, West-Vlaanderen</span>
              <a href="mailto:info@freeticket.be"><Mail size={15} /> info@freeticket.be</a>
            </div>
          </div>

          <MotionStaggerContainer staggerChildren={0.08} viewportMargin="100px 0px 0px 0px" className="footer-nav" aria-label="Footer navigatie">
            <MotionStaggerItem>
              <div>
                <h2>Ontdek</h2>
                <Link href="/evenementen">Evenementen <ArrowUpRight size={14} /></Link>
                <Link href="/hoe-werkt-het">Hoe het werkt</Link>
                <Link href="/over-ons">Over FreeTicket</Link>
              </div>
            </MotionStaggerItem>
            <MotionStaggerItem>
              <div>
                <h2>Hulp & Info</h2>
                <Link href="/faq">Veelgestelde vragen</Link>
                <Link href="/meld-misbruik">Meld misbruik</Link>
                <Link href="/inloggen">Inloggen</Link>
              </div>
            </MotionStaggerItem>
            <MotionStaggerItem>
              <div>
                <h2>Juridisch & Privacy</h2>
                <Link href="/privacy">Privacy & Cookies</Link>
                <Link href="/voorwaarden">Algemene Voorwaarden</Link>
                <Link href="/provider">Voor ondernemers <ArrowUpRight size={14} /></Link>
              </div>
            </MotionStaggerItem>
          </MotionStaggerContainer>
        </MotionFadeIn>

        <div className="footer-bottom">
          <p>© 2026 FreeTicket Oostende. Een solidariteitsinitiatief zonder kosten of verplichtingen.</p>
          <div className="footer-legal-links">
            <Link href="/privacy">Privacy Policy & Cookies</Link>
            <span>•</span>
            <Link href="/voorwaarden">Algemene Voorwaarden</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
