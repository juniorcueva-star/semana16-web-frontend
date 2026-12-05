import Image from 'next/image';
import Cabecera, { EnlaceMenu } from '@/components/Cabecera';
import Pie from '@/components/Pie';
import Tablero from '@/components/Tablero';
import portada from '../../public/portada.jpg';

export default function Inicio() {
  return (
    <>
      <Cabecera>
        <EnlaceMenu href="#plano" className="max-sm:hidden">
          Canchas
        </EnlaceMenu>
        <EnlaceMenu href="/registro">Registrarme</EnlaceMenu>
        <EnlaceMenu href="/login">Ingresar</EnlaceMenu>
      </Cabecera>

      <main>
        <section className="relative flex min-h-svh items-end overflow-hidden lg:items-center">
          {/* En el celular la foto ocupa la parte alta para que el texto no tape el balón */}
          <div className="absolute inset-x-0 top-0 h-[70svh] lg:h-full">
            <Image
              src={portada}
              alt="Jugador pateando un balón sobre césped sintético al anochecer"
              fill
              priority
              placeholder="blur"
              sizes="(max-width: 1023px) 300vw, 100vw"
              className="object-cover object-[70%_center]"
            />
            {/* Sombras para que el texto se lea sobre la foto */}
            <div className="from-noche via-noche/20 absolute inset-0 bg-gradient-to-t to-transparent" />
          </div>
          <div className="from-noche/90 absolute inset-0 hidden bg-gradient-to-r to-transparent to-60% lg:block" />

          <div className="relative mx-auto w-full max-w-7xl px-5 pt-24 pb-16">
            <p className="etiqueta">Grass A · Grass B · Básquet</p>
            <h1 className="mt-4 max-w-xl text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">
              El partido empieza <span className="text-oro">aquí</span>
            </h1>
            <p className="text-marfil/80 mt-5 max-w-md text-lg font-light">
              Mira en vivo qué cancha está libre y a qué hora, antes de salir.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="/registro" className="boton boton-oro">
                Crear mi cuenta
              </a>
              <a href="/login" className="boton boton-linea">
                Ya tengo cuenta
              </a>
            </div>
            <a href="#plano" className="text-marfil/80 hover:text-oro mt-2 inline-flex min-h-11 items-center text-sm underline">
              Ver las canchas libres ↓
            </a>
          </div>
        </section>

        <section id="plano" className="mx-auto max-w-7xl scroll-mt-20 px-5 pt-16">
          <p className="etiqueta">En vivo</p>
          <h2 className="mt-2 mb-6 text-4xl">El plano de hoy</h2>
          <Tablero />
        </section>
      </main>

      <Pie />
    </>
  );
}
