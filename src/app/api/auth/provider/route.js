import { NextResponse } from 'next/server';
import prisma from '@/lib/db';

// Provider Magic Link auth — Simulated for pilot
export async function POST(request) {
  const { email, action, token } = await request.json();

  if (action === 'send_link') {
    const provider = await prisma.provider.findUnique({ where: { email } });

    if (!provider) {
      return NextResponse.json({ error: 'Geen provider gevonden met dit e-mailadres.' }, { status: 404 });
    }

    if (!provider.isActive) {
      return NextResponse.json({ error: 'Dit account is gedeactiveerd.' }, { status: 403 });
    }

    // Generate magic token (simulated)
    const magicToken = 'pilot-token-' + provider.id.substring(0, 8);
    await prisma.provider.update({
      where: { id: provider.id },
      data: {
        magicToken,
        magicTokenExp: new Date(Date.now() + 15 * 60 * 1000), // 15 min
      },
    });

    // In production: send email with magic link
    return NextResponse.json({ success: true, message: 'Magic link verzonden (pilot: token wordt automatisch ingevuld)', token: magicToken });
  }

  if (action === 'verify_token') {
    const provider = await prisma.provider.findFirst({
      where: { magicToken: token },
    });

    if (!provider) {
      return NextResponse.json({ error: 'Ongeldige of verlopen link.' }, { status: 400 });
    }

    // Clear token
    await prisma.provider.update({
      where: { id: provider.id },
      data: { magicToken: null, magicTokenExp: null },
    });

    return NextResponse.json({
      providerId: provider.id,
      businessName: provider.businessName,
    });
  }

  return NextResponse.json({ error: 'Ongeldige actie.' }, { status: 400 });
}
