import { NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { v4 as uuidv4 } from 'uuid';
import { formatDateLong } from '@/lib/utils';

// Create a new ticket claim
export async function POST(request) {
  const { consumerId, listingId, eedverklaringText } = await request.json();

  if (!consumerId || !listingId || !eedverklaringText) {
    return NextResponse.json({ error: 'Alle velden zijn verplicht.' }, { status: 400 });
  }

  // Verify consumer exists and is active
  const consumer = await prisma.consumer.findUnique({ where: { id: consumerId } });
  if (!consumer || consumer.status !== 'active') {
    return NextResponse.json({ error: 'Ongeldige gebruiker of account niet actief.' }, { status: 403 });
  }

  // Re-check quota (prevent race condition bypass)
  const quotaLimitConfig = await prisma.systemConfig.findUnique({ where: { key: 'quota_limit' } });
  const quotaPeriodConfig = await prisma.systemConfig.findUnique({ where: { key: 'quota_period' } });
  const quotaLimit = parseInt(quotaLimitConfig?.value || '2', 10);
  const quotaPeriod = quotaPeriodConfig?.value || 'monthly';

  const now = new Date();
  let periodStart;
  if (quotaPeriod === 'monthly') {
    periodStart = new Date(now.getFullYear(), now.getMonth(), 1);
  } else {
    const quarter = Math.floor(now.getMonth() / 3);
    periodStart = new Date(now.getFullYear(), quarter * 3, 1);
  }

  const claimsThisPeriod = await prisma.claim.count({
    where: {
      consumerId,
      claimedAt: { gte: periodStart },
      status: { not: 'refunded' },
    },
  });

  if (claimsThisPeriod >= quotaLimit) {
    return NextResponse.json({ error: 'Je quota voor deze periode is bereikt.' }, { status: 429 });
  }

  // Get listing with available tickets
  const listing = await prisma.listing.findUnique({
    where: { id: listingId },
    include: {
      provider: true,
      tickets: { where: { status: 'available' }, take: 1 },
    },
  });

  if (!listing || listing.status !== 'active') {
    return NextResponse.json({ error: 'Dit evenement is niet meer beschikbaar.' }, { status: 404 });
  }

  if (listing.tickets.length === 0) {
    return NextResponse.json({ error: 'Helaas, dit ticket is net geclaimd door iemand anders.' }, { status: 409 });
  }

  const ticket = listing.tickets[0];

  // Create the claim (using transaction for atomicity)
  try {
    const result = await prisma.$transaction(async (tx) => {
      // Double-check ticket is still available (optimistic lock)
      const freshTicket = await tx.ticket.findUnique({ where: { id: ticket.id } });
      if (freshTicket.status !== 'available') {
        throw new Error('TICKET_CLAIMED');
      }

      // Mark ticket as claimed
      await tx.ticket.update({
        where: { id: ticket.id },
        data: { status: 'claimed' },
      });

      // Create the claim
      const claim = await tx.claim.create({
        data: {
          consumerId,
          ticketId: ticket.id,
          eedverklaringText,
          deliveryType: listing.distributionType,
          status: 'active',
        },
      });

      // If physical: create voucher
      let voucher = null;
      if (listing.distributionType === 'physical') {
        const voucherCode = `FT-V-${uuidv4().substring(0, 5).toUpperCase()}`;
        voucher = await tx.voucher.create({
          data: {
            claimId: claim.id,
            voucherCode,
            expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 hours
            status: 'active',
          },
        });
      }

      return { claim, voucher };
    });

    return NextResponse.json({
      success: true,
      claimId: result.claim.id,
      ticketCode: ticket.ticketCode,
      deliveryType: listing.distributionType,
      eventTitle: listing.eventTitle,
      eventDate: formatDateLong(listing.eventDate),
      eventTime: listing.eventTime,
      venueName: listing.venueName,
      sponsorName: listing.provider.businessName,
      pickupAddress: listing.pickupAddress
        ? `${listing.provider.businessName}, ${listing.pickupAddress}`
        : null,
      voucherCode: result.voucher?.voucherCode || null,
      voucherExpiresAt: result.voucher?.expiresAt || null,
    });
  } catch (err) {
    if (err.message === 'TICKET_CLAIMED') {
      return NextResponse.json(
        { error: 'Helaas, dit ticket is net geclaimd door iemand anders.' },
        { status: 409 }
      );
    }
    console.error('Claim error:', err);
    return NextResponse.json({ error: 'Er is een interne fout opgetreden.' }, { status: 500 });
  }
}

// Get claims for a consumer
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const consumerId = searchParams.get('consumerId');

  if (!consumerId) {
    return NextResponse.json({ error: 'consumerId is verplicht' }, { status: 400 });
  }

  const claims = await prisma.claim.findMany({
    where: { consumerId },
    include: {
      ticket: {
        include: {
          listing: {
            include: { provider: true },
          },
        },
      },
      voucher: true,
    },
    orderBy: { claimedAt: 'desc' },
  });

  return NextResponse.json(claims);
}
