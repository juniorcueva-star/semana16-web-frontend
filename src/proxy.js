// Primera barrera de las rutas privadas: sin cookie no se entra.
// La validez del token y el rol se confirman en el layout de cada sección y en el backend.
import { NextResponse } from 'next/server';

export function proxy(request) {
  if (request.cookies.has('sesion')) return NextResponse.next();

  const login = new URL('/login', request.url);
  login.searchParams.set('destino', request.nextUrl.pathname);
  return NextResponse.redirect(login);
}

export const config = { matcher: ['/mi-cancha/:path*', '/panel/:path*', '/admin/:path*'] };
