import { NextResponse } from 'next/server';
import prisma from '@/lib/db';

export async function POST(request) {
  const data = await request.json();

  try {
    for (const [key, value] of Object.entries(data)) {
      await prisma.systemConfig.upsert({
        where: { key },
        update: { value: String(value), updatedAt: new Date() },
        create: { key, value: String(value) },
      });
    }
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Config save error:', err);
    return NextResponse.json({ error: 'Failed to save config' }, { status: 500 });
  }
}
