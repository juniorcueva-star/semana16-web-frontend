'use client';

import { horaDe } from '@/lib/fechas';

// Casilla grande: un toque la marca y otro la quita (por si fue un error).
function Casilla({ numero, marcado, hora, textoPendiente, textoHecho, ...props }) {
  return (
    <button
      type="button"
      aria-pressed={marcado}
      className={`flex min-h-16 flex-1 items-center gap-3 rounded-xl border px-3 text-left text-sm ${
        marcado ? 'border-libre bg-libre/15' : 'border-lima/50 hover:bg-lima/10 disabled:opacity-40'
      }`}
      {...props}
    >
      <span
        aria-hidden
        className={`grid size-8 shrink-0 place-items-center rounded-lg border text-lg ${
          marcado ? 'border-libre bg-libre text-noche' : 'border-lima text-lima'
        }`}
      >
        {marcado ? '✓' : numero}
      </span>
      <span>
        <span className="block">{marcado ? textoHecho : textoPendiente}</span>
        {marcado ? <span className="text-niebla block text-xs">a las {horaDe(hora)}</span> : null}
      </span>
    </button>
  );
}

export default function BotonesBalon({ reserva, ocupada, onMarcar }) {
  const entregado = Boolean(reserva.balonEntregadoEn);
  const devuelto = Boolean(reserva.balonDevueltoEn);

  return (
    <div className="flex flex-col gap-2 sm:flex-row">
      <Casilla
        numero="1"
        marcado={entregado}
        hora={reserva.balonEntregadoEn}
        textoPendiente="Le di el balón"
        textoHecho="Balón entregado"
        disabled={ocupada || devuelto}
        onClick={() => onMarcar({ entregado: !entregado })}
      />
      <Casilla
        numero="2"
        marcado={devuelto}
        hora={reserva.balonDevueltoEn}
        textoPendiente="Devolvió el balón"
        textoHecho="Balón devuelto"
        disabled={ocupada || !entregado}
        onClick={() => onMarcar({ devuelto: !devuelto })}
      />
    </div>
  );
}
