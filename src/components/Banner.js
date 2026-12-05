import Image from 'next/image';
import Balon from './Balon';

// Cabecera con foto de fondo para las páginas internas.
export default function Banner({ foto, etiqueta, titulo, posicion = 'object-center', children }) {
  return (
    <div className="animate-entra border-perla/20 relative mb-6 flex min-h-56 items-end overflow-hidden rounded-3xl border shadow-2xl sm:min-h-64">
      <Image
        src={foto}
        alt=""
        fill
        priority
        placeholder="blur"
        sizes="(max-width: 1023px) 200vw, 1400px"
        className={`animate-zoom object-cover ${posicion}`}
      />
      <div className="from-noche via-noche/70 to-noche/10 absolute inset-0 bg-gradient-to-tr" />
      <Balon className="animate-gira absolute -top-8 -right-8 size-32 opacity-25" />

      <div className="relative w-full p-5 sm:p-8">
        {etiqueta ? <p className="etiqueta">{etiqueta}</p> : null}
        <h1 className="mt-1 text-4xl leading-tight sm:text-5xl">{titulo}</h1>
        {children ? <div className="text-marfil/90 mt-2 max-w-2xl">{children}</div> : null}
      </div>
    </div>
  );
}
