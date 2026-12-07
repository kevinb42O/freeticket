import { NextResponse } from 'next/server';
import prisma from '@/lib/db';

// Consumer Authentication — Simulated SMS verification for pilot
export async function POST(request) {
  const { phone, action, code } = await request.json();

  if (action === 'send_code') {
    // Normalize phone number
    const normalized = phone.replace(/\s/g, '');
    
    // Find or create consumer
    let consumer = await prisma.consumer.findUnique({
      where: { phoneNumber: normalized },
    });

    if (!consumer) {
      consumer = await prisma.consumer.create({
        data: {
          phoneNumber: normalized,
          verifyCode: '123456', // Simulated for pilot
          verifyCodeExp: new Date(Date.now() + 10 * 60 * 1000), // 10 min
        },
      });
    } else {
      // Check if banned/suspended
      if (consumer.status === 'banned') {
        return NextResponse.json({ error: 'Dit account is geblokkeerd. Neem contact op met de beheerder.' }, { status: 403 });
      }
      if (consumer.status === 'suspended' && consumer.suspendedUntil && new Date(consumer.suspendedUntil) > new Date()) {
        return NextResponse.json({ error: 'Dit account is tijdelijk geschorst.' }, { status: 403 });
      }

      await prisma.consumer.update({
        where: { id: consumer.id },
        data: {
          verifyCode: '123456',
          verifyCodeExp: new Date(Date.now() + 10 * 60 * 1000),
        },
      });
    }

    // In production: Send SMS via Twilio/MessageBird here
    return NextResponse.json({ success: true, message: 'Verificatiecode verzonden (pilot: 123456)' });
  }

  if (action === 'verify') {
    const normalized = phone.replace(/\s/g, '');
    const consumer = await prisma.consumer.findUnique({
      where: { phoneNumber: normalized },
    });

    if (!consumer) {
      return NextResponse.json({ error: 'Telefoonnummer niet gevonden.' }, { status: 404 });
    }

    // Pilot: accept 123456 as universal code
    if (code !== '123456' && code !== consumer.verifyCode) {
      return NextResponse.json({ error: 'Ongeldige verificatiecode.' }, { status: 400 });
    }

    // Mark as verified
    await prisma.consumer.update({
      where: { id: consumer.id },
      data: {
        phoneVerified: true,
        verifiedAt: new Date(),
        verifyCode: null,
        verifyCodeExp: null,
      },
    });

    return NextResponse.json({ consumerId: consumer.id, displayName: consumer.displayName });
  }

  return NextResponse.json({ error: 'Ongeldige actie.' }, { status: 400 });
}
