import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import CoralDivider from '@/components/CoralDivider';
import EditorialHero from '@/components/EditorialHero';
import styles from './page.module.css';

export const metadata = {
  title: 'Hoe werkt het? — FreeTicket Oostende',
  description: 'Ontdek hoe FreeTicket Oostende werkt. In drie eenvoudige stappen naar gratis evenementen.',
};

const steps = [
  {
    title: 'Kies een evenement',
    description: 'Bekijk het actuele aanbod en open het evenement dat bij je past.',
  },
  {
    title: 'Bevestig je aanvraag',
    description: 'Maak een account aan en bevestig dat je het ticket zelf zult gebruiken.',
  },
  {
    title: 'Ontvang je ticket',
    description: 'Vind het digitaal in je account of haal het op bij de lokale partner.',
  },
];

const rules = [
  'Maximaal twee tickets per persoon per maand',
  'Eenmalige verificatie via je telefoonnummer',
  'Geen betaling of verborgen kosten',
  'Tickets zijn persoonlijk en niet overdraagbaar',
];

export default function HowItWorksPage() {
  return (
    <div className="how-page">
      <EditorialHero
        image="/images/event-crowd-hero.jpg"
        title={<>Kiezen. Aanvragen. <em>Erbij zijn.</em></>}
        actionLabel="Kies een evenement"
      >
        Geen betaling. Geen wedstrijd. Geen ingewikkelde bewijsstukken. Wel een persoonlijk ticket en iets om naar uit te kijken.
      </EditorialHero>

      <CoralDivider />

      <section className={styles.process} aria-labelledby="how-process-title">
        <div className={'container ' + styles.sectionGrid}>
          <div className={styles.processIntro}>
            <h2 id="how-process-title">Eenvoudig voor jou. Eerlijk voor iedereen.</h2>
            <p>Lokale ondernemers stellen beschikbare tickets open. FreeTicket zorgt dat ze veilig en zorgvuldig verdeeld worden.</p>
          </div>
          <ol className={styles.steps} role="list">
            {steps.map(({ title, description }, index) => (
              <li key={title}>
                <span aria-hidden="true">0{index + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <div className={styles.paper}>
        <section className={'container ' + styles.sectionGrid + ' ' + styles.trust} aria-labelledby="how-trust-title">
          <h2 id="how-trust-title">Duidelijke afspraken.</h2>
          <ul className={styles.rules} role="list">
            {rules.map((rule) => (
              <li key={rule}><Check size={18} aria-hidden="true" /> {rule}</li>
            ))}
          </ul>
        </section>

        <section className={'container ' + styles.cta}>
          <div className={styles.ctaInner}>
            <h2>Bekijk wat er binnenkort te beleven valt.</h2>
            <Link href="/evenementen" className="btn btn-primary">
              Bekijk evenementen <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
