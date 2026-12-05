// Envía al backend un login o registro y guarda la sesión. Solo corre en el servidor.
import 'server-only';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { COOKIE, llamarBackend, mismoOrigen, opcionesCookie } from './servidor';

const error = (status, mensaje, detalles) =>
  NextResponse.json({ error: mensaje, detalles }, { status });

export async function entrarCon(request, ruta, maximo) {
  if (!mismoOrigen(request)) return error(403, 'Origen no permitido');

  const cuerpo = await request.text();
  if (cuerpo.length > maximo) return error(413, 'La petición es demasiado grande');

  let res;
  try {
    res = await llamarBackend(ruta, {
      method: 'POST',
      body: cuerpo,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch {
    return error(502, 'No se pudo conectar con el servidor. Intenta de nuevo en un momento');
  }

  const datos = await res.json().catch(() => null);
  if (!res.ok) {
    return error(res.status, datos?.error ?? 'No se pudo completar', datos?.detalles);
  }

  (await cookies()).set(COOKIE, datos.token, opcionesCookie);
  return NextResponse.json({ usuario: datos.usuario }, { status: res.status });
}
