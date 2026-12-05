'use client';

import Aviso from './Aviso';
import { DEPORTES } from '@/lib/estados';
import { fechaLarga, hoyEnLima } from '@/lib/fechas';

const ESTILOS = {
  LIBRE: { texto: 'Libre', clase: 'border-libre/40 text-libre' },
  RESERVADA: { texto: 'Reservada', clase: 'border-reservada/40 text-reservada' },
  ALMUERZO: { texto: 'Almuerzo', clase: 'border-linea text-cerrado' },
  PASADA: { texto: 'Pasada', clase: 'border-linea text-cerrado opacity-60' },
};

export default function PanelHorarios({ cancha, fecha, onFecha, horarios, onElegir }) {
  const { datos, error, recargar } = horarios;
  const puedeReservar = Boolean(onElegir);

  return (
    <section aria-label={`Horarios de ${cancha.nombre}`} className="tarjeta p-5 sm:p-6">
      <p className="etiqueta">{DEPORTES[cancha.deporte]}</p>
      <h2 className="mt-1 text-3xl">{cancha.nombre}</h2>

      <label className="mt-4 block">
        <span className="text-niebla mb-1 block text-xs first-letter:uppercase">
          {fecha ? fechaLarga(fecha) : 'Fecha'}
        </span>
        <input
          type="date"
          className="campo"
          value={fecha}
          min={hoyEnLima()}
          onChange={(e) => e.target.value && onFecha(e.target.value)}
        />
      </label>

      {datos && !datos.cancha.activa ? (
        <p className="text-niebla mt-5 text-sm">Esta cancha está desactivada por el momento.</p>
      ) : null}

      {error ? (
        <div className="mt-4">
          <Aviso
            accion={
              <button type="button" className="boton boton-linea" onClick={recargar}>
                Reintentar
              </button>
            }
          >
            {error}
          </Aviso>
        </div>
      ) : null}

      {!datos && !error ? (
        <ul aria-busy="true" aria-label="Cargando horarios" className="mt-4 space-y-2">
          {Array.from({ length: 6 }, (_, i) => (
            <li key={i} className="bg-linea/40 h-11 animate-pulse rounded-xl" />
          ))}
        </ul>
      ) : null}

      {datos?.cancha.activa ? (
        <ul className="mt-4 space-y-2">
          {datos.bloques.map((bloque) => {
            const { texto, clase } = ESTILOS[bloque.estado];
            const horas = `${bloque.inicio} – ${bloque.fin}`;
            const base = `flex min-h-11 w-full items-center justify-between rounded-xl border px-4 text-sm ${clase}`;
            const contenido = (
              <>
                <span className="text-marfil tabular-nums">{horas}</span>
                <span className="text-xs tracking-widest uppercase">
                  {texto}
                  {puedeReservar && bloque.estado === 'LIBRE' ? ' · Reservar' : ''}
                </span>
              </>
            );

            return (
              <li key={bloque.inicio}>
                {puedeReservar && bloque.estado === 'LIBRE' ? (
                  <button
                    type="button"
                    className={`${base} hover:bg-libre/10`}
                    onClick={() => onElegir(bloque)}
                  >
                    {contenido}
                  </button>
                ) : (
                  <div className={base}>{contenido}</div>
                )}
              </li>
            );
          })}
        </ul>
      ) : null}

      <p className="text-niebla mt-4 text-xs">Se actualiza solo cada 30 segundos.</p>
    </section>
  );
}
