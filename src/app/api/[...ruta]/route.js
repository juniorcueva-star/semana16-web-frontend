// Puente hacia el backend: solo deja pasar las rutas de esta lista.
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { COOKIE, leerToken, llamarBackend, mismoOrigen } from '@/lib/servidor';

const PERMITIDAS = [
  ['GET', /^courts$/],
  ['GET', /^courts\/\d+\/availability$/],
  ['PUT', /^courts\/\d+$/],
  ['GET', /^reservations$/],
  ['POST', /^reservations$/],
  ['PATCH', /^reservations\/\d+\/(cancel|ball)$/],
  ['GET', /^careers$/],
  ['GET', /^me$/],
  ['GET', /^me\/photo$/],
  ['GET', /^students\/\d+\/history$/],
  ['GET', /^me\/reservations$/],
  ['POST', /^me\/reservations$/],
  ['PATCH', /^me\/reservations\/\d+\/cancel$/],
  ['POST', /^students\/search$/],
  ['GET', /^students\/\d+\/photo$/],
  ['POST', /^users$/],
  ['GET', /^admin\/(stats|report\.(csv|xlsx))$/],
];

const error = (status, mensaje) => NextResponse.json({ error: mensaje }, { status });

async function puente(request, { params }) {
  const ruta = (await params).ruta.join('/');
  const { method } = request;

  if (!PERMITIDAS.some(([m, patron]) => m === method && patron.test(ruta))) {
    return error(404, 'Ruta no encontrada');
  }
  if (method !== 'GET' && !mismoOrigen(request)) return error(403, 'Origen no permitido');

  const cuerpo = method === 'GET' ? '' : await request.text();
  if (cuerpo.length > 10_000) return error(413, 'La petición es demasiado grande');

  let res;
  try {
    res = await llamarBackend(`${ruta}${request.nextUrl.search}`, {
      method,
      token: await leerToken(),
      body: cuerpo || undefined,
      headers: cuerpo ? { 'Content-Type': 'application/json' } : undefined,
    });
  } catch {
    return error(502, 'No se pudo conectar con el servidor. Intenta de nuevo en un momento');
  }

  if (res.status === 401) (await cookies()).delete(COOKIE);

  const headers = { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' };
  for (const nombre of ['content-type', 'content-disposition']) {
    const valor = res.headers.get(nombre);
    if (valor) headers[nombre] = valor;
  }
  // El cuerpo se reenvía como stream (sirve también para el CSV).
  return new Response(res.body, { status: res.status, headers });
}

export { puente as GET, puente as POST, puente as PUT, puente as PATCH };
