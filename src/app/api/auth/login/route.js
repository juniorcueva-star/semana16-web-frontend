// Route handler de inicio de sesión: el token se guarda en una cookie httpOnly
// y nunca llega al JavaScript del navegador.
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { COOKIE, llamarBackend, mismoOrigen, opcionesCookie } from '@/lib/servidor';

const error = (status, mensaje) => NextResponse.json({ error: mensaje }, { status });

export async function POST(request) {
  if (!mismoOrigen(request)) return error(403, 'Origen no permitido');

  const cuerpo = await request.text();
  if (cuerpo.length > 2_000) return error(413, 'La petición es demasiado grande');

  let res;
  try {
    res = await llamarBackend('auth/login', {
      method: 'POST',
      body: cuerpo,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch {
    return error(502, 'No se pudo conectar con el servidor. Intenta de nuevo en un momento');
  }

  const datos = await res.json().catch(() => null);
  if (!res.ok) return error(res.status, datos?.error ?? 'No se pudo iniciar sesión');

  (await cookies()).set(COOKIE, datos.token, opcionesCookie);
  return NextResponse.json({ usuario: datos.usuario });
}
