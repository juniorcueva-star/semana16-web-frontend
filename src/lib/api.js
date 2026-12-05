// Cliente del navegador. Todo pasa por /api de Next, que agrega la sesión desde la cookie.
export class ErrorApi extends Error {
  constructor(status, mensaje, detalles = []) {
    super(mensaje);
    this.status = status;
    this.detalles = detalles;
  }
}

export async function pedir(ruta, { method = 'GET', body, signal } = {}) {
  let res;
  try {
    res = await fetch(`/api/${ruta}`, {
      method,
      signal,
      cache: 'no-store',
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch (error) {
    if (error.name === 'AbortError') throw error;
    throw new ErrorApi(0, 'Sin conexión. Revisa tu internet e intenta de nuevo');
  }

  const datos = await res.json().catch(() => null);

  // Sesión vencida: se vuelve al inicio de sesión.
  if (res.status === 401 && ruta !== 'auth/login') window.location.assign('/login?expirada=1');

  if (!res.ok) {
    throw new ErrorApi(res.status, datos?.error ?? 'No se pudo completar la solicitud', datos?.detalles);
  }
  return datos;
}
