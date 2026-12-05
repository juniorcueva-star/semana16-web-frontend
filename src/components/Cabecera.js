import Link from 'next/link';
import { SITIO } from '@/lib/sitio';

// flotante: va encima de la portada. En las zonas privadas el menú ocupa su propio espacio,
// así puede tener dos líneas en el celular sin tapar el contenido.
export default function Cabecera({ children, flotante = true }) {
  return (
    <header
      className={`barra-blanca inset-x-0 top-0 z-30 backdrop-blur-md ${
        flotante ? 'fixed' : 'sticky'
      }`}
    >
      <div className="mx-auto flex min-h-16 max-w-7xl flex-wrap items-center justify-between gap-x-3 px-4 sm:px-5">
        <Link href="/" className="font-titulo flex min-h-11 items-center text-lg tracking-[0.12em] whitespace-nowrap uppercase sm:text-xl sm:tracking-[0.2em]">
          {SITIO.nombre}
          <span aria-hidden className="text-lima ml-1">
            ·
          </span>
        </Link>
        <nav className="flex grow flex-wrap items-center justify-between text-[0.66rem] font-medium whitespace-nowrap uppercase sm:justify-end sm:gap-1 sm:text-xs sm:tracking-[0.16em]">{children}</nav>
      </div>
    </header>
  );
}

export function EnlaceMenu({ href, children, className = '' }) {
  return (
    <Link
      href={href}
      className={`text-niebla hover:text-lima flex min-h-11 items-center px-0.5 transition-colors sm:px-3 ${className}`}
    >
      {children}
    </Link>
  );
}
