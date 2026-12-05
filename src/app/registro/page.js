import Image from 'next/image';
import Link from 'next/link';
import FormRegistro from './FormRegistro';
import Cabecera, { EnlaceMenu } from '@/components/Cabecera';
import Pie from '@/components/Pie';
import { FOTOS } from '@/lib/fotos';

export const metadata = {
  title: 'Crear mi cuenta',
  description: 'Regístrate con tu DNI para reservar una cancha.',
};

const NECESITAS = [
  'Tu DNI (y una foto de él)',
  'Tu número de celular',
  'Saber tu carrera y tu ciclo',
];

export default function PaginaRegistro() {
  return (
    <>
      <Cabecera>
        <EnlaceMenu href="/">Inicio</EnlaceMenu>
        <EnlaceMenu href="/login">Ingresar</EnlaceMenu>
      </Cabecera>
      <main className="mx-auto grid min-h-svh max-w-6xl gap-8 px-5 pt-24 lg:grid-cols-2 lg:items-start">
        <aside className="animate-entra border-perla/20 relative flex min-h-60 items-end overflow-hidden rounded-3xl border shadow-2xl lg:sticky lg:top-24 lg:min-h-[40rem]">
          <Image
            src={FOTOS.jugadores}
            alt="Alumnos jugando fútbol de noche en una cancha de grass"
            fill
            priority
            placeholder="blur"
            sizes="(max-width: 1023px) 200vw, 1100px"
            className="animate-zoom object-cover"
          />
          <div className="from-noche via-noche/70 absolute inset-0 bg-gradient-to-t to-transparent" />
          <div className="relative p-6 sm:p-8">
            <p className="etiqueta">Alumnos</p>
            <h1 className="mt-1 text-4xl sm:text-5xl">Crea tu cuenta</h1>
            <p className="mt-2">Son 3 pasos. Ten esto a la mano:</p>
            <ul className="mt-3 space-y-2">
              {NECESITAS.map((cosa) => (
                <li key={cosa} className="flex items-center gap-3">
                  <span aria-hidden className="bg-lima text-noche grid size-6 shrink-0 place-items-center rounded-full text-sm">
                    ✓
                  </span>
                  {cosa}
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <div className="animate-entra [animation-delay:0.15s]">
          <FormRegistro />
          <p className="text-niebla mt-6 text-center">
            ¿Ya tienes cuenta?{' '}
            <Link href="/login" className="text-lima inline-flex min-h-11 items-center underline">
              Ingresa aquí
            </Link>
          </p>
        </div>
      </main>
      <Pie />
    </>
  );
}
