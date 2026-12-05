// Solo se ejecuta en el servidor de Next: aquí vive la URL del backend y la cookie.
import 'server-only';
import { cookies } from 'next/headers';

export const API_URL = (process.env.API_URL ?? 'http://localhost:4000').replace(/\/$/, '');
export const COOKIE = 'sesion';

export const opcionesCookie = {
  httpOnly: true, // JavaScript del navegador no puede leer el token
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax',
  path: '/',
  maxAge: 8 * 60 * 60,
};

export const leerToken = async () => (await cookies()).get(COOKIE)?.value;

export function llamarBackend(ruta, { token, headers, ...opciones } = {}) {
  return fetch(`${API_URL}/api/${ruta}`, {
    cache: 'no-store',
    // El plan gratuito de Render puede tardar en despertar.
    signal: AbortSignal.timeout(60_000),
    ...opciones,
    headers: { ...headers, ...(token && { Authorization: `Bearer ${token}` }) },
  });
}

// Usuario de la sesión actual, confirmado por el backend. null si no hay o venció.
export async function obtenerUsuario() {
  const token = await leerToken();
  if (!token) return null;

  const res = await llamarBackend('auth/me', { token });
  if (res.status === 401) return null;
  if (!res.ok) throw new Error('No se pudo verificar la sesión');
  return (await res.json()).usuario;
}

export async function obtenerCanchas() {
  try {
    const res = await fetch(`${API_URL}/api/courts`, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(8_000),
    });
    return res.ok ? (await res.json()).canchas : [];
  } catch {
    return []; // la página igual carga; el navegador vuelve a consultar
  }
}

// Rechaza peticiones que cambian datos si vienen de otro sitio (CSRF).
export function mismoOrigen(request) {
  const origen = request.headers.get('origin');
  if (!origen) return true;
  try {
    return new URL(origen).host === request.headers.get('host');
  } catch {
    return false;
  }
}
