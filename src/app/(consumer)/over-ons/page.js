import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import CoralDivider from '@/components/CoralDivider';
import EditorialHero from '@/components/EditorialHero';
import styles from './page.module.css';

export const metadata = {
  title: 'Over Ons — FreeTicket Oostende',
  description: 'Lees meer over de missie en visie van FreeTicket Oostende, een solidariteitsplatform dat kansen creëert via ongebruikte tickets.',
};

const principles = [
  {
    title: 'Toegang met waardigheid',
    description: 'Geen publieke selectie of ingewikkelde bewijsvoering. Een persoonlijke verklaring en duidelijke limieten houden het systeem toegankelijk én zorgvuldig.',
  },
  {
    title: 'Eerlijk verdeeld',
    description: 'Een maandlimiet voorkomt dat enkele gebruikers het aanbod domineren en geeft meer Oostendenaars de kans om deel te nemen.',
  },
  {
    title: 'Lokaal verankerd',
    description: 'Partners krijgen zichtbaarheid voor hun bijdrage en kunnen bezoekers persoonlijk verwelkomen wanneer tickets in de zaak worden opgehaald.',
  },
];

export default function AboutPage() {
  return (
    <div className={`about-page ${styles.page}`}>
      <EditorialHero
        image="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1800&q=90"
        title={<>Een vrije stoel kan een hele avond <em>veranderen.</em></>}
        actionLabel="Bekijk wat er vrij is"
      >
        Wij brengen geschonken tickets en Oostendenaars samen. Discreet, eerlijk en geworteld in de stad.
      </EditorialHero>

      <CoralDivider />

      <section className={styles.mission} aria-labelledby="about-mission-title">
        <div className={`container ${styles.sectionGrid}`}>
          <h2 id="about-mission-title">Waarom FreeTicket bestaat.</h2>
          <div className={styles.missionCopy}>
            <p>In Oostende blijven plaatsen voor sport, muziek en cultuur onbenut, terwijl een avond uit voor veel inwoners niet vanzelfsprekend is.</p>
            <p>Wij maken die beschikbare tickets eenvoudig toegankelijk. Lokale ondernemers schenken wat anders verloren gaat; FreeTicket verzorgt een persoonlijke en eerlijke verdeling.</p>
          </div>
        </div>
      </section>

      <div className={styles.paper}>
        <section className={`container ${styles.sectionGrid} ${styles.principles}`} aria-labelledby="about-principles-title">
          <h2 id="about-principles-title">Waar we voor staan.</h2>
          <ul className={styles.values} role="list">
            {principles.map(({ title, description }) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="container" aria-labelledby="about-cta-title">
          <div className={styles.cta}>
            <h2 id="about-cta-title">Samen maken we plaats.</h2>
            <div className={styles.actions}>
              <Link href="/evenementen" className="btn btn-primary">
                Bekijk evenementen <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link href="/provider/registreren" className={styles.partnerLink}>
                Partner worden <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
