import Image from 'next/image';
import Link from 'next/link';
import FormLogin from './FormLogin';
import Balon from '@/components/Balon';
import { SITIO } from '@/lib/sitio';
import portada from '../../../public/portada.jpg';

export const metadata = { title: 'Ingresar', robots: { index: false } };

// Solo se aceptan destinos internos conocidos (evita redirecciones a otros sitios).
const DESTINOS = ['/mi-cancha', '/panel', '/panel/alumno', '/panel/reservar', '/panel/reservas', '/admin'];

const VENTAJAS = ['Canchas libres en vivo', 'Reserva en tres toques', 'Tu historial siempre a la mano'];

export default async function PaginaLogin({ searchParams }) {
  const { destino, expirada } = await searchParams;

  return (
    <main className="relative grid min-h-svh items-center justify-items-center gap-10 overflow-hidden px-5 py-10 lg:grid-cols-[26rem_1fr] lg:px-[6vw]">
      <Image
        src={portada}
        alt=""
        fill
        priority
        placeholder="blur"
        sizes="(max-width: 1023px) 300vw, 100vw"
        className="animate-zoom object-cover object-[68%_center]"
      />
      <div className="bg-noche/45 absolute inset-0" />

      <div className="animate-entra border-perla/25 bg-noche/75 relative w-full max-w-md rounded-3xl border p-7 shadow-2xl backdrop-blur-xl sm:p-9">
        <p className="etiqueta">{SITIO.nombre}</p>
        <h1 className="mt-2 text-4xl">Bienvenido</h1>
        <p className="text-niebla mt-2 text-sm">Escribe tu correo y tu contraseña.</p>
        <FormLogin
          destino={DESTINOS.includes(destino) ? destino : null}
          expirada={Boolean(expirada)}
        />
        <Link href="/registro" className="boton boton-linea mt-3 w-full">
          Soy alumno nuevo
        </Link>
        <Link
          href="/"
          className="text-niebla hover:text-lima mt-4 flex min-h-11 items-center justify-center text-sm"
        >
          ← Volver a las canchas
        </Link>
      </div>

      <div className="animate-entra relative hidden self-end justify-self-end text-right [animation-delay:0.25s] lg:block">
        <Balon className="animate-flota mb-6 ml-auto size-24 drop-shadow-2xl" />
        <p className="font-titulo text-6xl leading-tight drop-shadow-lg">
          Tu cancha <br /> te espera
        </p>
        <ul className="mt-5 space-y-2">
          {VENTAJAS.map((ventaja) => (
            <li key={ventaja} className="bg-noche/70 ml-auto w-fit rounded-full px-4 py-2 backdrop-blur">
              {ventaja} <span className="text-lima">●</span>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
