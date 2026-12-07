import { NextResponse } from 'next/server';
import prisma from '@/lib/db';

// Check consumer's quota status
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const consumerId = searchParams.get('consumerId');

  if (!consumerId) {
    return NextResponse.json({ error: 'consumerId is verplicht' }, { status: 400 });
  }

  // Get system config
  const quotaLimitConfig = await prisma.systemConfig.findUnique({ where: { key: 'quota_limit' } });
  const quotaPeriodConfig = await prisma.systemConfig.findUnique({ where: { key: 'quota_period' } });

  const quotaLimit = parseInt(quotaLimitConfig?.value || '2', 10);
  const quotaPeriod = quotaPeriodConfig?.value || 'monthly';

  // Calculate period start
  const now = new Date();
  let periodStart;
  if (quotaPeriod === 'monthly') {
    periodStart = new Date(now.getFullYear(), now.getMonth(), 1);
  } else {
    // Quarterly
    const quarter = Math.floor(now.getMonth() / 3);
    periodStart = new Date(now.getFullYear(), quarter * 3, 1);
  }

  // Count claims in the current period (excluding refunded)
  const claimsThisPeriod = await prisma.claim.count({
    where: {
      consumerId,
      claimedAt: { gte: periodStart },
      status: { not: 'refunded' },
    },
  });

  const quotaRemaining = Math.max(0, quotaLimit - claimsThisPeriod);

  return NextResponse.json({
    quotaLimit,
    quotaPeriod,
    claimsThisPeriod,
    quotaRemaining,
    quotaExceeded: quotaRemaining <= 0,
  });
}
