import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { COOKIE, mismoOrigen } from '@/lib/servidor';

export async function POST(request) {
  if (!mismoOrigen(request)) {
    return NextResponse.json({ error: 'Origen no permitido' }, { status: 403 });
  }
  (await cookies()).delete(COOKIE);
  return NextResponse.json({ ok: true });
}
