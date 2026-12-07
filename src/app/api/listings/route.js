import { NextResponse } from 'next/server';
import prisma from '@/lib/db';

// Listings API — CRUD for providers
export async function POST(request) {
  const data = await request.json();
  const { providerId, eventTitle, eventDescription, venueName, venueAddress, category, eventDate, eventTime, distributionType, pickupAddress, pickupHours, pickupInstructions, ticketCount } = data;

  if (!providerId || !eventTitle || !venueName || !category || !eventDate || !eventTime || !distributionType) {
    return NextResponse.json({ error: 'Verplichte velden ontbreken.' }, { status: 400 });
  }

  // Verify provider
  const provider = await prisma.provider.findUnique({ where: { id: providerId } });
  if (!provider || !provider.isActive) {
    return NextResponse.json({ error: 'Ongeldige provider.' }, { status: 403 });
  }

  // Create listing
  const listing = await prisma.listing.create({
    data: {
      providerId,
      eventTitle,
      eventDescription: eventDescription || null,
      venueName,
      venueAddress: venueAddress || null,
      category,
      eventDate,
      eventTime,
      distributionType,
      pickupAddress: distributionType === 'physical' ? (pickupAddress || provider.address) : null,
      pickupHours: distributionType === 'physical' ? (pickupHours || provider.businessHours) : null,
      pickupInstructions: pickupInstructions || null,
      status: 'active',
      publishedAt: new Date(),
    },
  });

  // Create tickets
  const count = Math.min(parseInt(ticketCount || '1', 10), 20);
  const existingCount = await prisma.ticket.count();
  for (let i = 0; i < count; i++) {
    const code = `FT-2026-${String(existingCount + i + 1).padStart(5, '0')}`;
    await prisma.ticket.create({
      data: {
        listingId: listing.id,
        ticketCode: code,
        status: 'available',
      },
    });
  }

  return NextResponse.json({ success: true, listingId: listing.id });
}

// Get listings for a provider
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const providerId = searchParams.get('providerId');

  if (!providerId) {
    // Return all active listings (public)
    const listings = await prisma.listing.findMany({
      where: { status: 'active' },
      include: { provider: true, tickets: true },
      orderBy: { eventDate: 'asc' },
    });
    return NextResponse.json(listings);
  }

  const listings = await prisma.listing.findMany({
    where: { providerId },
    include: {
      tickets: {
        include: { claim: { include: { voucher: true } } },
      },
    },
    orderBy: { createdAt: 'desc' },
  });

  return NextResponse.json(listings);
}
