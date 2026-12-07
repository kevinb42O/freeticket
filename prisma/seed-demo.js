const { PrismaClient } = require('@prisma/client');
const events = require('./demo-events');

const prisma = new PrismaClient();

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
