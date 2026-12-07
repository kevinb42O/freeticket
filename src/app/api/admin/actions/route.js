import { NextResponse } from 'next/server';
import prisma from '@/lib/db';

// Admin actions — moderation
export async function POST(request) {
  const { targetConsumerId, targetListingId, actionType, reason } = await request.json();

  if (!actionType || !reason) {
    return NextResponse.json({ error: 'Actie en reden zijn verplicht.' }, { status: 400 });
  }

  // Log the action
  await prisma.adminAction.create({
    data: {
      adminId: 'system',
      targetConsumerId: targetConsumerId || null,
      targetListingId: targetListingId || null,
      actionType,
      reason,
    },
  });

  // Execute the action
  if (targetConsumerId) {
    switch (actionType) {
      case 'warning':
        // Just logged — no status change
        break;
      case 'suspend_7d':
        await prisma.consumer.update({
          where: { id: targetConsumerId },
          data: { status: 'suspended', suspendedUntil: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) },
        });
        break;
      case 'suspend_30d':
        await prisma.consumer.update({
          where: { id: targetConsumerId },
          data: { status: 'suspended', suspendedUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) },
        });
        break;
      case 'ban':
        await prisma.consumer.update({
          where: { id: targetConsumerId },
          data: { status: 'banned', suspendedUntil: null },
        });
        break;
      case 'unban':
        await prisma.consumer.update({
          where: { id: targetConsumerId },
          data: { status: 'active', suspendedUntil: null },
        });
        break;
      case 'quota_credit':
        // Refund one claim — find latest non-refunded claim and mark as refunded
        const latestClaim = await prisma.claim.findFirst({
          where: { consumerId: targetConsumerId, status: { not: 'refunded' } },
          orderBy: { claimedAt: 'desc' },
        });
        if (latestClaim) {
          await prisma.claim.update({
            where: { id: latestClaim.id },
            data: { status: 'refunded' },
          });
        }
        break;
    }
  }

  if (targetListingId && actionType === 'listing_removed') {
    await prisma.listing.update({
      where: { id: targetListingId },
      data: { status: 'cancelled' },
    });
    // Refund all active claims for this listing
    const tickets = await prisma.ticket.findMany({
      where: { listingId: targetListingId },
      include: { claim: true },
    });
    for (const ticket of tickets) {
      if (ticket.claim && ticket.claim.status !== 'refunded') {
        await prisma.claim.update({
          where: { id: ticket.claim.id },
          data: { status: 'refunded' },
        });
      }
      await prisma.ticket.update({
        where: { id: ticket.id },
        data: { status: 'cancelled' },
      });
    }
  }

  return NextResponse.json({ success: true });
}

// Get admin actions log
export async function GET() {
  const actions = await prisma.adminAction.findMany({
    orderBy: { createdAt: 'desc' },
    take: 50,
  });
  return NextResponse.json(actions);
}
