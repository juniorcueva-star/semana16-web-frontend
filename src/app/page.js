import Image from 'next/image';
import Link from 'next/link';
import Balon from '@/components/Balon';
import Cabecera, { EnlaceMenu } from '@/components/Cabecera';
import Marquesina from '@/components/Marquesina';
import Pie from '@/components/Pie';
import { EstadoAhora, LineaDelDia } from '@/components/RelojCancha';
import Tablero from '@/components/Tablero';
import { FOTOS } from '@/lib/fotos';

const CIFRAS = [
  ['3', 'canchas'],
  ['30 min', 'turno mínimo'],
  ['2 h', 'turno máximo'],
  ['9 h', 'de juego al día'],
];

const CANCHAS = [
  {
    id: 1,
    nombre: 'Grass A',
    deporte: 'Fútbol',
    foto: FOTOS.cancha,
    texto: 'Césped sintético, arcos con red y reflectores para armar tu partido.',
  },
  {
    id: 2,
    nombre: 'Grass B',
    deporte: 'Fútbol',
    foto: FOTOS.jugadores,
    texto: 'La segunda cancha de grass: junta a tu equipo y elige tu hora.',
  },
  {
    id: 3,
    nombre: 'Básquet',
    deporte: 'Básquet',
    foto: FOTOS.basquet,
    texto: 'Aro, tablero y piso listo para tus tiros de tres.',
  },
];

const PASOS = [
  ['Crea tu cuenta', 'Con tu DNI, tu carrera, tu ciclo y tu correo del instituto.'],
  ['Elige cancha y hora', 'Toca una hora libre y decide cuánto tiempo vas a jugar.'],
  ['Recoge el balón', 'Lleva tu DNI donde el encargado y recibe el balón.'],
  ['Juega y devuélvelo', 'Al terminar tu turno, entrega el balón. ¡Y listo!'],
];

const REGLAS = [
  ['⏱', 'De 30 minutos a 2 horas por alumno.'],
  ['📅', 'Una reserva por día.'],
  ['🤝', 'Alumnos de la misma carrera y ciclo no pueden jugar en turnos seguidos.'],
  ['🪪', 'El balón se entrega solo con tu DNI.'],
  ['↩', 'Puedes cancelar antes de que empiece tu turno.'],
];

const PREGUNTAS = [
  ['¿Quién puede reservar?', 'Los alumnos con su cuenta. El encargado también puede reservar por ti si llegas con tu DNI.'],
  ['¿Necesito cuenta para ver los horarios?', 'No. El plano de hoy se puede mirar sin entrar; la cuenta solo hace falta para reservar.'],
  ['¿Cuál es mi correo para entrar?', 'Tu primer nombre, un punto y tu primer apellido, en minúsculas y sin tildes, terminado en @tecsup.edu.pe.'],
  ['¿Dónde veo mis reservas anteriores?', 'Al ingresar, toca “Mi historial”.'],
];

function Titulo({ etiqueta, children }) {
  return (
    <div className="aparece mb-8">
      <p className="etiqueta">{etiqueta}</p>
      <h2 className="mt-2 text-4xl sm:text-5xl">{children}</h2>
    </div>
  );
}

export default function Inicio() {
  return (
    <>
      <Cabecera>
        <EnlaceMenu href="#canchas" className="max-sm:hidden">
          Canchas
        </EnlaceMenu>
        <EnlaceMenu href="#pasos" className="max-md:hidden">
          Cómo funciona
        </EnlaceMenu>
        <EnlaceMenu href="/registro">Registrarme</EnlaceMenu>
        <EnlaceMenu href="/login">Ingresar</EnlaceMenu>
      </Cabecera>

      <main>
        <section className="relative flex min-h-svh items-end overflow-hidden lg:items-center">
          {/* En el celular la foto ocupa la parte alta para que el texto no tape el balón */}
          <div className="absolute inset-x-0 top-0 h-[62svh] overflow-hidden lg:h-full">
            <Image
              src={FOTOS.portada}
              alt="Jugador pateando un balón sobre césped sintético al anochecer"
              fill
              priority
              placeholder="blur"
              sizes="(max-width: 1023px) 300vw, 100vw"
              className="animate-zoom object-cover object-[70%_center]"
            />
            {/* Sombras para que el texto se lea sobre la foto */}
            <div className="from-noche via-noche/25 absolute inset-0 bg-gradient-to-t to-transparent" />
          </div>
          <div className="from-noche via-noche/60 absolute inset-0 hidden bg-gradient-to-r to-transparent to-70% lg:block" />
          {/* Luces de reflector */}
          <div aria-hidden className="animate-reflector bg-perla/30 absolute -top-24 right-[12%] size-72 rounded-full blur-3xl" />
          <div aria-hidden className="animate-reflector bg-lima/25 absolute top-1/4 -left-24 size-72 rounded-full blur-3xl [animation-delay:2s]" />

          <div className="relative mx-auto w-full max-w-7xl px-5 pt-24 pb-20">
            <div className="animate-entra">
              <EstadoAhora />
            </div>
            <h1 className="animate-entra mt-5 max-w-3xl text-6xl leading-[1] [animation-delay:0.12s] sm:text-7xl lg:text-8xl">
              El partido empieza <span className="text-lima italic">aquí</span>
            </h1>
            <p className="animate-entra text-marfil/90 mt-5 max-w-lg text-xl [animation-delay:0.24s]">
              Mira en vivo qué cancha está libre, reserva en segundos y recoge tu balón.
            </p>
            <div className="animate-entra mt-8 flex flex-wrap gap-3 [animation-delay:0.36s]">
              <Link href="/registro" className="boton boton-lima">
                Crear mi cuenta
              </Link>
              <Link href="/login" className="boton boton-linea">
                Ya tengo cuenta
              </Link>
              <a href="#plano" className="boton boton-linea">
                Ver canchas libres ↓
              </a>
            </div>

            <dl className="animate-entra mt-10 grid max-w-3xl grid-cols-2 gap-3 [animation-delay:0.5s] sm:grid-cols-4">
              {CIFRAS.map(([numero, texto]) => (
                <div key={texto} className="border-perla/20 bg-noche/55 flex flex-col-reverse rounded-2xl border p-4 backdrop-blur">
                  <dt className="text-niebla text-sm">{texto}</dt>
                  <dd className="font-titulo text-lima text-3xl whitespace-nowrap sm:text-4xl">{numero}</dd>
                </div>
              ))}
            </dl>
          </div>

          <Balon className="animate-flota absolute right-[8%] bottom-24 hidden size-24 drop-shadow-2xl lg:block" />
        </section>

        <div className="relative z-10 -mt-6">
          <Marquesina />
        </div>

        <section id="canchas" className="mx-auto max-w-7xl scroll-mt-20 px-5 pt-20">
          <Titulo etiqueta="Nuestras canchas">Elige dónde juegas</Titulo>
          <ul className="grid gap-5 md:grid-cols-3">
            {CANCHAS.map((cancha) => (
              <li key={cancha.id} className="aparece">
                <Link
                  href={`/canchas/${cancha.id}`}
                  className="tarjeta levanta group relative flex min-h-[26rem] items-end overflow-hidden"
                >
                  <Image
                    src={cancha.foto}
                    alt=""
                    fill
                    placeholder="blur"
                    sizes="(max-width: 767px) 200vw, 66vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <span className="from-noche via-noche/60 absolute inset-0 bg-gradient-to-t to-transparent" />
                  <span className="relative block p-6">
                    <span className="bg-lima text-noche inline-block rounded-full px-3 py-1 text-xs font-semibold tracking-widest uppercase">
                      {cancha.deporte}
                    </span>
                    <span className="font-titulo mt-3 block text-4xl">{cancha.nombre}</span>
                    <span className="text-marfil/85 mt-1 block">{cancha.texto}</span>
                    <span className="text-lima mt-3 block font-semibold">
                      Ver horarios <span className="inline-block transition-transform group-hover:translate-x-2">→</span>
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section id="pasos" className="mx-auto max-w-7xl scroll-mt-20 px-5 pt-20">
          <div className="tarjeta-perla relative overflow-hidden p-6 sm:p-10">
            <Balon className="animate-gira absolute -top-12 -right-12 size-48 opacity-15" />
            <p className="text-cesped text-sm font-semibold tracking-[0.2em] uppercase">Cómo funciona</p>
            <h2 className="mt-2 mb-8 text-4xl sm:text-5xl">Cuatro pasos y a jugar</h2>
            <ol className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PASOS.map(([titulo, texto], i) => (
                <li key={titulo} className="aparece levanta border-cesped/25 rounded-2xl border bg-white/70 p-5">
                  <span className="bg-pino text-lima font-titulo grid size-14 place-items-center rounded-full text-2xl">
                    {i + 1}
                  </span>
                  <h3 className="mt-4 text-2xl">{titulo}</h3>
                  <p className="text-musgo mt-2">{texto}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="plano" className="mx-auto max-w-7xl scroll-mt-20 px-5 pt-20">
          <Titulo etiqueta="En vivo">El plano de hoy</Titulo>
          <Tablero />
        </section>

        <section className="relative mt-20 overflow-hidden py-16">
          <Image src={FOTOS.jugadores} alt="" fill placeholder="blur" sizes="(max-width: 1023px) 300vw, 100vw" className="object-cover" />
          <div className="bg-noche/80 absolute inset-0" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-5 lg:grid-cols-2">
            <div className="aparece">
              <p className="etiqueta">Juego limpio</p>
              <h2 className="mt-2 text-4xl sm:text-6xl">La cancha es de todos</h2>
              <p className="text-marfil/90 mt-4 max-w-md text-xl">
                Reglas sencillas para que cada alumno tenga su turno.
              </p>
              <Link href="/registro" className="boton boton-lima mt-6">
                Quiero mi turno
              </Link>
            </div>
            <ul className="grid gap-3">
              {REGLAS.map(([icono, texto]) => (
                <li key={texto} className="aparece border-perla/20 bg-pino/85 flex items-center gap-4 rounded-2xl border p-4 backdrop-blur">
                  <span aria-hidden className="bg-perla grid size-12 shrink-0 place-items-center rounded-full text-2xl text-black">
                    {icono}
                  </span>
                  <span>{texto}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 pt-20">
          <Titulo etiqueta="Horario de atención">Así corre el día</Titulo>
          <div className="aparece tarjeta p-5 sm:p-8">
            <LineaDelDia />
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-8 px-5 pt-20 lg:grid-cols-2">
          <div>
            <Titulo etiqueta="Dudas">Preguntas frecuentes</Titulo>
            <div className="space-y-3">
              {PREGUNTAS.map(([pregunta, respuesta]) => (
                <details key={pregunta} className="aparece tarjeta group px-5">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 text-lg">
                    {pregunta}
                    <span aria-hidden className="text-lima text-3xl transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="text-niebla pb-5">{respuesta}</p>
                </details>
              ))}
            </div>
          </div>

          <div className="aparece border-perla/20 relative flex min-h-96 items-end overflow-hidden rounded-3xl border">
            <Image src={FOTOS.basquet} alt="" fill placeholder="blur" sizes="(max-width: 1023px) 200vw, 66vw" className="object-cover" />
            <div className="from-noche absolute inset-0 bg-gradient-to-t to-transparent to-70%" />
            <div className="relative p-6 sm:p-8">
              <h2 className="text-4xl">¿Listo para el próximo partido?</h2>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href="/registro" className="boton boton-perla">
                  Registrarme
                </Link>
                <Link href="/login" className="boton boton-linea">
                  Ingresar
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Pie />
    </>
  );
}
