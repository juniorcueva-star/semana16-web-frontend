import Link from 'next/link';
import { SITIO } from '@/lib/sitio';

// flotante: va encima de la portada. En las zonas privadas el menú ocupa su propio espacio,
// así puede tener dos líneas en el celular sin tapar el contenido.
export default function Cabecera({ children, flotante = true }) {
  return (
    <header
      className={`border-linea/60 bg-noche/70 inset-x-0 top-0 z-30 border-b backdrop-blur-md ${
        flotante ? 'fixed' : 'sticky'
      }`}
    >
      <div className="mx-auto flex min-h-16 max-w-7xl flex-wrap items-center justify-between gap-x-3 px-4 sm:px-5">
        <Link href="/" className="font-titulo flex min-h-11 items-center text-lg tracking-[0.12em] whitespace-nowrap uppercase sm:text-xl sm:tracking-[0.2em]">
          {SITIO.nombre}
          <span aria-hidden className="text-oro ml-1">
            ·
          </span>
        </Link>
        <nav className="flex flex-wrap items-center gap-1 text-[0.7rem] tracking-[0.1em] uppercase sm:text-xs sm:tracking-[0.16em]">{children}</nav>
      </div>
    </header>
  );
}

export function EnlaceMenu({ href, children, className = '' }) {
  return (
    <Link
      href={href}
      className={`text-niebla hover:text-oro flex min-h-11 items-center px-1.5 sm:px-3 ${className}`}
    >
      {children}
    </Link>
  );
}
