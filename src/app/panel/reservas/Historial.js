'use client';

import { useCallback, useEffect, useState } from 'react';
import AccionesReserva from '@/components/AccionesReserva';
import Aviso from '@/components/Aviso';
import DatosAlumno from '@/components/DatosAlumno';
import FichaReserva from '@/components/FichaReserva';
import Resumen from '@/components/Resumen';
import { pedir } from '@/lib/api';
import { fechaLarga, hoyEnLima, sumarDias } from '@/lib/fechas';
import { useAccion } from '@/lib/useAccion';

const DESDE_SIEMPRE = '2020-01-01';

export default function Historial() {
  const [filtro, setFiltro] = useState(null);
  const [canchas, setCanchas] = useState([]);
  const [reservas, setReservas] = useState(null);
  const [error, setError] = useState(null);

  // Por defecto: desde hace un mes (incluye las que vienen).
  useEffect(() => {
    setFiltro({ desde: sumarDias(hoyEnLima(), -30), hasta: '', courtId: '' });
    pedir('courts')
      .then((d) => setCanchas(d.canchas))
      .catch((e) => setError(e.message));
  }, []);

  const cargar = useCallback(
    async (signal) => {
      if (!filtro) return;
      const { desde, hasta, courtId } = filtro;
      const consulta = new URLSearchParams({
        desde: desde || DESDE_SIEMPRE,
        ...(hasta && { hasta }),
        ...(courtId && { courtId }),
      });
      try {
        const datos = await pedir(`reservations?${consulta}`, { signal });
        setReservas(datos.reservas);
        setError(null);
      } catch (fallo) {
        if (!signal?.aborted) setError(fallo.detalles[0]?.mensaje ?? fallo.message);
      }
    },
    [filtro],
  );

  useEffect(() => {
    const control = new AbortController();
    setReservas(null);
    cargar(control.signal);
    return () => control.abort();
  }, [cargar]);

  const accion = useAccion(cargar);
  const fechas = [...new Set(reservas?.map((r) => r.fecha))];
  const cambiar = (campo, valor) => setFiltro({ ...filtro, [campo]: valor });

  if (!filtro) return null;

  return (
    <div className="mt-5 space-y-5">
      <div role="group" aria-label="Cancha" className="flex flex-wrap gap-2">
        {[{ id: '', nombre: 'Todas' }, ...canchas].map((c) => {
          const elegida = String(c.id) === filtro.courtId;
          return (
            <button
              key={c.id}
              type="button"
              aria-pressed={elegida}
              className={`boton ${elegida ? 'boton-lima' : 'boton-linea'}`}
              onClick={() => cambiar('courtId', String(c.id))}
            >
              {c.nombre}
            </button>
          );
        })}
      </div>

      <div className="grid gap-3 sm:max-w-md sm:grid-cols-2">
        {['desde', 'hasta'].map((campo) => (
          <label key={campo}>
            <span className="text-niebla mb-1 block text-xs capitalize">{campo}</span>
            <input
              type="date"
              className="campo"
              value={filtro[campo]}
              onChange={(e) => cambiar(campo, e.target.value)}
            />
          </label>
        ))}
      </div>

      {error || accion.error ? <Aviso>{accion.error ?? error}</Aviso> : null}
      {!reservas && !error ? <p className="text-niebla animate-pulse text-sm">Cargando…</p> : null}
      {reservas ? <Resumen reservas={reservas} /> : null}
      {reservas?.length === 0 ? (
        <p className="tarjeta text-niebla p-6 text-sm">No hay reservas en esas fechas.</p>
      ) : null}
      {reservas?.length === 500 ? (
        <p className="text-lima text-sm">Se muestran 500 reservas. Acorta las fechas para ver el resto.</p>
      ) : null}

      {fechas.map((fecha) => (
        <section key={fecha}>
          <h2 className="mb-3 text-2xl first-letter:uppercase">{fechaLarga(fecha)}</h2>
          <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {reservas
              .filter((r) => r.fecha === fecha)
              .map((r) => (
                <FichaReserva
                  key={r.id}
                  reserva={r}
                  acciones={
                    <AccionesReserva
                      reserva={r}
                      ocupada={accion.ocupada === r.id}
                      enviar={accion.enviar}
                    />
                  }
                >
                  <DatosAlumno alumno={r.alumno} />
                </FichaReserva>
              ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
