import FaqClient from '@/components/FaqClient';

export const metadata = {
  title: 'Veelgestelde vragen — FreeTicket Oostende',
  description: 'Antwoorden op vragen over gratis tickets reserveren, afhalen en aanbieden via FreeTicket Oostende.',
};

const topics = [
  {
    id: 'tickets',
    title: 'Tickets en afhalen',
    questions: [
      {
        id: 'gratis',
        question: 'Zijn de tickets gratis?',
        answer: 'Ja. Je betaalt niets om een ticket te reserveren. Oostendse handelaars en organisatoren stellen de plaatsen ter beschikking.',
        link: { label: 'Bekijk de evenementen', href: '/evenementen' },
        keywords: 'prijs kosten betalen abonnement',
      },
      {
        id: 'reserveren',
        question: 'Hoe reserveer ik een ticket?',
        answer: 'Open een evenement en kies ‘Reserveer gratis ticket’. Log in en neem de solidariteitsverklaring over. Na je bevestiging vind je het ticket onder Mijn tickets.',
        keywords: 'aanvragen claimen aanmelden account',
      },
      {
        id: 'mijn-tickets',
        question: 'Waar vind ik mijn ticket of afhaalvoucher?',
        answer: 'Open Mijn tickets met hetzelfde account en in dezelfde browser waarin je reserveerde. Bij een afhaalvoucher zie je ook de afhaalcode, het adres, de openingsuren en de uiterste afhaaltijd.',
        link: { label: 'Ga naar Mijn tickets', href: '/account/mijn-tickets' },
        keywords: 'e-ticket digitaal ophalen afhalen fysiek',
      },
      {
        id: 'annuleren',
        question: 'Wat als ik toch niet kan gaan?',
        answer: 'Volgens de gebruiksvoorwaarden annuleer je zo snel mogelijk via je account, zodat de plaats vrijkomt. In deze demo kun je de reservering uitproberen. Voor vragen over annuleren kun je ons mailen.',
        link: { label: 'Mail FreeTicket', href: 'mailto:info@freeticket.be' },
        keywords: 'annuleren afzeggen annulatie verhinderd ziek',
      },
    ],
  },
  {
    id: 'afspraken',
    title: 'Afspraken',
    questions: [
      {
        id: 'verklaring',
        question: 'Waarom moet ik een solidariteitsverklaring invullen?',
        answer: 'FreeTicket is bedoeld voor mensen voor wie een evenement financieel moeilijk bereikbaar is. Met de verklaring bevestig je dat je het ticket nodig hebt en zelf gebruikt.',
        keywords: 'eedverklaring eerlijk vertrouwen solidariteit voorwaarden',
      },
      {
        id: 'limiet',
        question: 'Hoeveel tickets mag ik aanvragen?',
        answer: 'Volgens de gebruiksvoorwaarden kun je maximaal twee tickets per kalendermaand aanvragen. Je kunt in de demo reserveren zonder controle van die maandlimiet.',
        link: { label: 'Lees de gebruiksvoorwaarden', href: '/voorwaarden' },
        keywords: 'quotum quota aantal limiet maximum',
      },
      {
        id: 'doorgeven',
        question: 'Mag ik mijn ticket doorgeven of verkopen?',
        answer: 'Tickets en vouchers zijn persoonlijk. Doorverkopen, ruilen of doorgeven is volgens de gebruiksvoorwaarden verboden.',
        link: { label: 'Lees de gebruiksvoorwaarden', href: '/voorwaarden' },
        keywords: 'misbruik overdraagbaar regels blokkering',
      },
      {
        id: 'misbruik',
        question: 'Hoe meld ik misbruik?',
        answer: 'Mail ons als je bijvoorbeeld doorverkoop vermoedt. Vermeld om welk evenement het gaat en beschrijf kort wat er is gebeurd. In de demo kun je ook het meldformulier bekijken.',
        link: { label: 'Bekijk het meldformulier', href: '/meld-misbruik' },
        keywords: 'klacht fraude probleem contact',
      },
    ],
  },
  {
    id: 'partners',
    title: 'Voor partners',
    questions: [
      {
        id: 'partner-worden',
        question: 'Hoe bied ik als handelaar of organisator tickets aan?',
        answer: 'Via de partneromgeving kun je uitproberen hoe je een evenement toevoegt, hoeveel tickets je aanbiedt en of bezoekers die digitaal ontvangen of bij je komen afhalen.',
        link: { label: 'Open de partnerregistratie', href: '/provider/registreren' },
        keywords: 'ondernemer zaak vereniging aanmelden dashboard',
      },
      {
        id: 'partner-kosten',
        question: 'Kost deelname als partner geld?',
        answer: 'Deelname is gratis. Als partner bepaal je zelf hoeveel plaatsen je ter beschikking stelt.',
        keywords: 'kosten vergoeding bijdrage',
      },
      {
        id: 'partner-gegevens',
        question: 'Welke gegevens heeft een partner nodig bij afhaling?',
        answer: 'Bij afhaling toont de bezoeker de code op de voucher. Op de voucher staan ook het evenement en de praktische afhaalinformatie.',
        link: { label: 'Lees het privacybeleid', href: '/privacy' },
        keywords: 'privacy persoonsgegevens profiel naam validatie',
      },
    ],
  },
];

export default function FAQPage() {
  return <FaqClient topics={topics} />;
}
