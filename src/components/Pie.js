import Link from 'next/link';
import Balon from './Balon';
import { SITIO } from '@/lib/sitio';

const COLUMNAS = [
  [
    'Canchas',
    [
      ['/canchas/1', 'Grass A'],
      ['/canchas/2', 'Grass B'],
      ['/canchas/3', 'Básquet'],
    ],
  ],
  [
    'Tu cuenta',
    [
      ['/registro', 'Registrarme'],
      ['/login', 'Ingresar'],
      ['/mi-cancha', 'Reservar'],
    ],
  ],
];

export default function Pie() {
  return (
    <footer className="border-perla/15 bg-noche/80 mt-20 border-t">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-titulo flex items-center gap-3 text-2xl tracking-widest uppercase">
            <Balon className="size-9" />
            {SITIO.nombre}
          </p>
          <p className="text-niebla mt-3 text-sm">Reserva de canchas de grass sintético y básquet para alumnos.</p>
        </div>

        {COLUMNAS.map(([titulo, enlaces]) => (
          <nav key={titulo} aria-label={titulo}>
            <p className="etiqueta mb-2">{titulo}</p>
            <ul>
              {enlaces.map(([href, texto]) => (
                <li key={href}>
                  <Link href={href} className="text-niebla hover:text-lima flex min-h-11 items-center">
                    {texto}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div>
          <p className="etiqueta mb-2">Horario</p>
          <p className="text-niebla">08:00 a 12:00</p>
          <p className="text-niebla">13:00 a 18:00</p>
          <p className="text-niebla mt-2 text-sm">Hora de Lima</p>
        </div>
      </div>
    </footer>
  );
}
