import { NextResponse } from 'next/server';
import prisma from '@/lib/db';

// Confirm physical voucher pickup
export async function POST(request) {
  const { voucherCode } = await request.json();

  if (!voucherCode) {
    return NextResponse.json({ error: 'Voucher code is verplicht.' }, { status: 400 });
  }

  const voucher = await prisma.voucher.findUnique({
    where: { voucherCode },
    include: {
      claim: {
        include: {
          ticket: {
            include: { listing: true },
          },
        },
      },
    },
  });

  if (!voucher) {
    return NextResponse.json({ error: 'Voucher niet gevonden. Controleer de code.' }, { status: 404 });
  }

  if (voucher.status === 'picked_up') {
    return NextResponse.json({ error: 'Deze voucher is al opgehaald.' }, { status: 400 });
  }

  if (voucher.status === 'expired' || new Date(voucher.expiresAt) < new Date()) {
    return NextResponse.json({ error: 'Deze voucher is verlopen.' }, { status: 400 });
  }

  // Mark as picked up
  await prisma.$transaction([
    prisma.voucher.update({
      where: { id: voucher.id },
      data: { status: 'picked_up', pickedUpAt: new Date() },
    }),
    prisma.claim.update({
      where: { id: voucher.claimId },
      data: { status: 'picked_up' },
    }),
  ]);

  return NextResponse.json({
    success: true,
    eventTitle: voucher.claim.ticket.listing.eventTitle,
    ticketCode: voucher.claim.ticket.ticketCode,
  });
}
