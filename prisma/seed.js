const { PrismaClient } = require('@prisma/client');
const { v4: uuidv4 } = require('uuid');

const prisma = new PrismaClient();

function genTicketCode(index) {
  const num = String(index).padStart(5, '0');
  return `FT-2026-${num}`;
}

function genVoucherCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 5; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return `FT-V-${code}`;
}

async function main() {
  console.log('🌱 Seeding FreeTicket database...');

  // Clear existing data
  await prisma.voucher.deleteMany();
  await prisma.claim.deleteMany();
  await prisma.abuseReport.deleteMany();
  await prisma.adminAction.deleteMany();
  await prisma.ticket.deleteMany();
  await prisma.listing.deleteMany();
  await prisma.provider.deleteMany();
  await prisma.consumer.deleteMany();
  await prisma.systemConfig.deleteMany();

  // ─── System Config ─────────────────────────────────
  const configs = [
    { key: 'quota_limit', value: '2' },
    { key: 'quota_period', value: 'monthly' },
    { key: 'eedverklaring_text', value: 'Ik verklaar dat ik dit ticket nodig heb en geen kansen ontneem van anderen.' },
    { key: 'voucher_expiry_hours', value: '24' },
    { key: 'max_tickets_per_listing', value: '20' },
    { key: 'pilot_city', value: 'Oostende' },
  ];
  for (const c of configs) {
    await prisma.systemConfig.create({ data: c });
  }
  console.log('  ✅ System config seeded');

  // ─── Providers ─────────────────────────────────────
  const providers = await Promise.all([
    prisma.provider.create({
      data: {
        businessName: 'Slagerij Devos',
        email: 'info@slagerijdevos.be',
        phone: '+32 59 70 12 34',
        address: 'Kapellestraat 42',
        city: 'Oostende',
        postalCode: '8400',
        businessHours: 'Ma-Vr: 8:00-18:00, Za: 8:00-13:00',
        isVerified: true,
        logoUrl: '/images/sponsors/slagerij-devos.svg',
      },
    }),
    prisma.provider.create({
      data: {
        businessName: 'Bakkerij Peeters',
        email: 'contact@bakkerijpeeters.be',
        phone: '+32 59 80 56 78',
        address: 'Langestraat 15',
        city: 'Oostende',
        postalCode: '8400',
        businessHours: 'Ma-Za: 6:30-18:00, Zo: 7:00-13:00',
        isVerified: true,
        logoUrl: '/images/sponsors/bakkerij-peeters.svg',
      },
    }),
    prisma.provider.create({
      data: {
        businessName: 'Café De Zeemeermin',
        email: 'hallo@dezeemeermin.be',
        phone: '+32 59 51 23 45',
        address: 'Visserskaai 8',
        city: 'Oostende',
        postalCode: '8400',
        businessHours: 'Ma-Zo: 10:00-23:00',
        isVerified: true,
        logoUrl: '/images/sponsors/cafe-zeemeermin.svg',
      },
    }),
    prisma.provider.create({
      data: {
        businessName: "Boekhandel 't Schrijverke",
        email: 'info@schrijverke.be',
        phone: '+32 59 43 21 09',
        address: 'Adolf Buylstraat 33',
        city: 'Oostende',
        postalCode: '8400',
        businessHours: 'Ma-Za: 9:30-18:00',
        isVerified: true,
        logoUrl: '/images/sponsors/boekhandel-schrijverke.svg',
      },
    }),
    prisma.provider.create({
      data: {
        businessName: 'Frituur Chez Marcel',
        email: 'marcel@chezmarcel.be',
        phone: '+32 59 70 99 88',
        address: 'Wapenplein 5',
        city: 'Oostende',
        postalCode: '8400',
        businessHours: 'Di-Zo: 11:30-21:00',
        isVerified: true,
        logoUrl: '/images/sponsors/frituur-marcel.svg',
      },
    }),
    prisma.provider.create({
      data: {
        businessName: 'Apotheek Zonnebloem',
        email: 'info@apzonnebloem.be',
        phone: '+32 59 50 11 22',
        address: 'Torhoutsesteenweg 112',
        city: 'Oostende',
        postalCode: '8400',
        businessHours: 'Ma-Vr: 9:00-18:30, Za: 9:00-12:30',
        isVerified: true,
        logoUrl: '/images/sponsors/apotheek-zonnebloem.svg',
      },
    }),
  ]);
  console.log(`  ✅ ${providers.length} providers seeded`);

  // ─── Listings ──────────────────────────────────────
  let ticketCounter = 1;
  const listingsData = [
    {
      provider: providers[0], // Slagerij Devos
      eventTitle: 'KV Oostende vs Club Brugge',
      eventDescription: 'Een spannende competitiewedstrijd in de Jupiler Pro League. KV Oostende ontvangt rivaal Club Brugge voor wat een onvergetelijke avond belooft te worden in de Diaz Arena.',
      venueName: 'Diaz Arena',
      venueAddress: 'Schierveldestraat 26, 8400 Oostende',
      category: 'sport',
      eventDate: '2026-07-19',
      eventTime: '20:00',
      distributionType: 'physical',
      ticketCount: 4,
    },
    {
      provider: providers[1], // Bakkerij Peeters
      eventTitle: 'Jazz aan Zee Festival',
      eventDescription: 'Het jaarlijkse Jazz aan Zee festival brengt de beste Belgische en internationale jazzmuzikanten samen op het strand van Oostende. Een avond vol swing, blues en improvisatie.',
      venueName: 'Kursaal Oostende',
      venueAddress: 'Westhelling 2, 8400 Oostende',
      category: 'music',
      eventDate: '2026-07-25',
      eventTime: '19:30',
      distributionType: 'digital',
      ticketCount: 3,
    },
    {
      provider: providers[2], // Café De Zeemeermin
      eventTitle: 'Kursaal Comedy Night',
      eventDescription: 'Een avond vol lachen met de beste Vlaamse comedians. Line-up wordt binnenkort aangekondigd. Bereid je voor op buikpijn van het lachen!',
      venueName: 'Kursaal Oostende',
      venueAddress: 'Westhelling 2, 8400 Oostende',
      category: 'theater',
      eventDate: '2026-07-31',
      eventTime: '21:00',
      distributionType: 'digital',
      ticketCount: 2,
    },
    {
      provider: providers[3], // Boekhandel 't Schrijverke
      eventTitle: 'Kindertheater: Kapitein Kansen',
      eventDescription: 'Een interactieve voorstelling voor kinderen van 4 tot 10 jaar. Kapitein Kansen neemt de kinderen mee op een avontuur door Oostende, vol muziek en verrassingen.',
      venueName: 'De Grote Post',
      venueAddress: 'Hendrik Serruyslaan 18a, 8400 Oostende',
      category: 'kids',
      eventDate: '2026-08-02',
      eventTime: '14:00',
      distributionType: 'physical',
      ticketCount: 5,
    },
    {
      provider: providers[4], // Frituur Chez Marcel
      eventTitle: 'Oostende Beach Volleyball Tornooi',
      eventDescription: 'Het grote beachvolleybal toernooi op het strand van Oostende. Kom kijken naar de beste teams die strijden om de felbegeerde beker!',
      venueName: 'Strand Oostende - Klein Strand',
      venueAddress: 'Albert I-Promenade, 8400 Oostende',
      category: 'sport',
      eventDate: '2026-08-09',
      eventTime: '10:00',
      distributionType: 'digital',
      ticketCount: 6,
    },
    {
      provider: providers[5], // Apotheek Zonnebloem
      eventTitle: 'Klassiek Concert: Belgisch Philharmonisch',
      eventDescription: 'Het Belgisch Philharmonisch Orkest speelt werken van Grieg, Dvořák en een wereldpremière van een Belgische componist. Een cultureel hoogtepunt.',
      venueName: 'Kursaal Oostende',
      venueAddress: 'Westhelling 2, 8400 Oostende',
      category: 'music',
      eventDate: '2026-08-15',
      eventTime: '20:00',
      distributionType: 'physical',
      ticketCount: 3,
    },
    {
      provider: providers[0], // Slagerij Devos (again)
      eventTitle: 'KV Oostende vs RSC Anderlecht',
      eventDescription: 'De Kustboys nemen het op tegen RSC Anderlecht in een cruciale thuiswedstrijd. Sfeer verzekerd!',
      venueName: 'Diaz Arena',
      venueAddress: 'Schierveldestraat 26, 8400 Oostende',
      category: 'sport',
      eventDate: '2026-08-23',
      eventTime: '18:30',
      distributionType: 'physical',
      ticketCount: 3,
    },
    {
      provider: providers[2], // Café De Zeemeermin
      eventTitle: 'Theater aan Zee: Stormvogels',
      eventDescription: 'Een indrukwekkend openluchttheaterstuk over de geschiedenis van Oostende, opgevoerd door lokale en professionele acteurs tegen de achtergrond van de zee.',
      venueName: 'Fort Napoleon',
      venueAddress: 'Vuurtorenweg 13, 8400 Oostende',
      category: 'theater',
      eventDate: '2026-08-30',
      eventTime: '20:30',
      distributionType: 'digital',
      ticketCount: 4,
    },
  ];

  const listings = [];
  for (const data of listingsData) {
    const listing = await prisma.listing.create({
      data: {
        providerId: data.provider.id,
        eventTitle: data.eventTitle,
        eventDescription: data.eventDescription,
        venueName: data.venueName,
        venueAddress: data.venueAddress,
        category: data.category,
        eventDate: data.eventDate,
        eventTime: data.eventTime,
        distributionType: data.distributionType,
        pickupAddress: data.distributionType === 'physical' ? data.provider.address : null,
        pickupHours: data.distributionType === 'physical' ? data.provider.businessHours : null,
        pickupInstructions: data.distributionType === 'physical' ? `Vraag naar uw FreeTicket bij ${data.provider.businessName}` : null,
        status: 'active',
        publishedAt: new Date(),
      },
    });

    // Create individual tickets for each listing
    for (let i = 0; i < data.ticketCount; i++) {
      await prisma.ticket.create({
        data: {
          listingId: listing.id,
          ticketCode: genTicketCode(ticketCounter++),
          status: 'available',
        },
      });
    }

    listings.push(listing);
  }
  console.log(`  ✅ ${listings.length} listings with ${ticketCounter - 1} tickets seeded`);

  // ─── Demo Consumer ─────────────────────────────────
  const consumer = await prisma.consumer.create({
    data: {
      phoneNumber: '+32 470 12 34 56',
      displayName: 'Demo Gebruiker',
      phoneVerified: true,
      verifiedAt: new Date(),
      status: 'active',
    },
  });
  console.log('  ✅ Demo consumer seeded');

  console.log('\n🎉 Database seeded successfully!');
  console.log('   Demo consumer phone: +32 470 12 34 56');
  console.log('   Provider emails: info@slagerijdevos.be, contact@bakkerijpeeters.be, etc.');
}

main()
  .catch((e) => {
    console.error('❌ Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
