'use client';

import Aviso from './Aviso';
import { DEPORTES } from '@/lib/estados';
import { fechaLarga, hoyEnLima } from '@/lib/fechas';

const ESTILOS = {
  LIBRE: { texto: 'Libre', clase: 'border-libre/50 text-libre' },
  RESERVADA: { texto: 'Ocupado', clase: 'border-reservada/50 bg-reservada/10 text-reservada' },
  PASADA: { texto: 'Ya pasó', clase: 'border-linea text-cerrado opacity-50' },
};

function Bloque({ bloque, onElegir }) {
  const { texto, clase } = ESTILOS[bloque.estado];
  const base = `flex min-h-14 w-full flex-col items-center justify-center rounded-xl border ${clase}`;
  const contenido = (
    <>
      <span className="text-marfil tabular-nums">{bloque.inicio}</span>
      <span className="text-[0.65rem] tracking-widest uppercase">{texto}</span>
    </>
  );

  return onElegir && bloque.estado === 'LIBRE' ? (
    <button
      type="button"
      aria-label={`Reservar desde las ${bloque.inicio}`}
      className={`${base} bg-libre/10 hover:bg-libre/25`}
      onClick={() => onElegir(bloque)}
    >
      {contenido}
    </button>
  ) : (
    <div className={base}>{contenido}</div>
  );
}

export default function PanelHorarios({ cancha, fecha, onFecha, horarios, onElegir }) {
  const { datos, error, recargar } = horarios;
  const turnos = [
    ['Mañana', datos?.bloques.filter((b) => b.inicio < '12:00')],
    ['Tarde', datos?.bloques.filter((b) => b.inicio >= '13:00')],
  ];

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

      {onElegir ? (
        <p className="text-marfil mt-4 text-sm">Toca la hora en la que quieres empezar.</p>
      ) : null}

      {datos && !datos.cancha.activa ? (
        <p className="text-niebla mt-5 text-sm">Esta cancha está cerrada por el momento.</p>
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
        <div aria-busy="true" aria-label="Cargando horarios" className="mt-4 grid grid-cols-3 gap-2">
          {Array.from({ length: 12 }, (_, i) => (
            <div key={i} className="bg-linea/40 h-14 animate-pulse rounded-xl" />
          ))}
        </div>
      ) : null}

      {datos?.cancha.activa
        ? turnos.map(([nombre, bloques]) => (
            <div key={nombre} className="mt-4">
              <h3 className="etiqueta mb-2">{nombre}</h3>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-3">
                {bloques.map((bloque) => (
                  <Bloque key={bloque.inicio} bloque={bloque} onElegir={onElegir} />
                ))}
              </div>
            </div>
          ))
        : null}

      <p className="text-niebla mt-4 text-xs">
        Cada cuadro es media hora. De 12:00 a 13:00 está cerrado por almuerzo.
      </p>
    </section>
  );
}
