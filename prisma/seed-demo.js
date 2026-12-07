const { PrismaClient } = require('@prisma/client');
const demoProgramma = require('./demo-programma');

const prisma = new PrismaClient();
const events = [
  {
    id: 'demo-winterjazz',
    eventTitle: 'Winterjazz in de Grote Post',
    eventDescription: 'Een lokaal jazztrio speelt warme winterklassiekers en eigen nummers. Een intieme concertavond in het hart van Oostende.',
    venueName: 'De Grote Post',
    venueAddress: 'Hendrik Serruyslaan 18A, 8400 Oostende',
    category: 'music',
    eventDate: '2026-12-18',
    eventTime: '20:00',
    distributionType: 'digital',
    partner: 'Bakkerij Peeters',
    places: 6,
  },
  {
    id: 'demo-kindertheater',
    eventTitle: 'Kindertheater: De vuurtorenwachter',
    eventDescription: 'Wanneer het licht van de vuurtoren uitgaat, trekt Noor op pad langs de kust. Een speelse voorstelling voor kinderen vanaf zes jaar.',
    venueName: 'OC De Ballon',
    venueAddress: 'Mansveldstraat 9, 8400 Oostende',
    category: 'kids',
    eventDate: '2026-12-20',
    eventTime: '14:30',
    distributionType: 'physical',
    partner: "Boekhandel 't Schrijverke",
    places: 4,
  },
  {
    id: 'demo-theater',
    eventTitle: 'Theater aan zee: Verhalen van de visserskaai',
    eventDescription: 'Drie spelers brengen kleine verhalen uit de Oostendse haven tot leven met theater en livemuziek.',
    venueName: 'De Grote Post',
    venueAddress: 'Hendrik Serruyslaan 18A, 8400 Oostende',
    category: 'theater',
    eventDate: '2026-12-27',
    eventTime: '16:00',
    distributionType: 'digital',
    partner: 'Café De Zeemeermin',
    places: 5,
  },
  {
    id: 'demo-voetbal-oostende',
    eventTitle: 'KV Diksmuide-Oostende – Racing Club Gent',
    eventDescription: 'KV Diksmuide-Oostende ontvangt Racing Club Gent in de Tweede Afdeling. Supporter mee vanuit de thuistribune van het Batimont Solar Park.',
    venueName: 'Batimont Solar Park',
    venueAddress: 'Léon Van Tyghemlaan 62, 8400 Oostende',
    category: 'sport',
    eventDate: '2027-01-09',
    eventTime: '20:00',
    distributionType: 'physical',
    partner: 'Slagerij Devos',
    places: 8,
  },
  {
    id: 'demo-basketbal-oostende',
    eventTitle: 'Coretec Oostende – Kortrijk Spurs',
    eventDescription: 'West-Vlaamse derby in de BNXT League. Coretec Oostende ontvangt Kortrijk Spurs in de COREtec Dôme. De tip-off is om 20.30 uur.',
    venueName: 'COREtec Dôme',
    venueAddress: 'Northlaan 13, 8400 Oostende',
    category: 'sport',
    eventDate: '2027-01-23',
    eventTime: '20:30',
    distributionType: 'digital',
    partner: 'Frituur Chez Marcel',
    places: 6,
  },
  ...demoProgramma,
];

async function seedDemo() {
  await prisma.$transaction(async (db) => {
    const providers = await db.provider.findMany({
      where: { businessName: { in: events.map(({ partner }) => partner) }, city: 'Oostende' },
    });
    const tickets = [];

    for (const { partner, places, ...event } of events) {
      const provider = providers.find(({ businessName }) => businessName === partner);
      if (!provider) throw new Error(`Demopartner ontbreekt: ${partner}`);

      const pickup = event.distributionType === 'physical'
        ? {
            pickupAddress: `${provider.address}, ${provider.postalCode} ${provider.city}`,
            pickupHours: provider.businessHours,
            pickupInstructions: 'Toon je afhaalcode aan de toonbank.',
          }
        : {};
      await db.listing.upsert({
        where: { id: event.id },
        create: { ...event, ...pickup, providerId: provider.id, publishedAt: new Date() },
        update: { ...event, ...pickup, providerId: provider.id },
      });
      for (let place = 1; place <= places; place++) {
        tickets.push({ listingId: event.id, ticketCode: `FT-${event.id.toUpperCase()}-${place}` });
      }
    }

    const existingTickets = await db.ticket.findMany({
      where: { ticketCode: { in: tickets.map(({ ticketCode }) => ticketCode) } },
      select: { ticketCode: true },
    });
    const existingCodes = new Set(existingTickets.map(({ ticketCode }) => ticketCode));
    const missingTickets = tickets.filter(({ ticketCode }) => !existingCodes.has(ticketCode));

    if (missingTickets.length) {
      await db.ticket.createMany({ data: missingTickets });
    }
  }, { timeout: 30_000 });
  console.log(`${events.length} demo-evenementen klaar.`);
}

seedDemo()
  .catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
