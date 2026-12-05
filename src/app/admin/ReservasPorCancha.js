'use client';

import { useCallback, useEffect, useState } from 'react';
import Aviso from '@/components/Aviso';
import EstadoReserva from '@/components/EstadoReserva';
import { pedir } from '@/lib/api';
import { fechaLarga, horaDe, hoyEnLima, sumarDias } from '@/lib/fechas';
import { useConsultaPeriodica } from '@/lib/useDisponibilidad';

const balon = (r) => {
  if (r.balonDevueltoEn) return `devuelto a las ${horaDe(r.balonDevueltoEn)}`;
  if (r.balonEntregadoEn) return `prestado a las ${horaDe(r.balonEntregadoEn)}`;
  return 'sin entregar';
};

// Hora, alumno y estado. En el celular el alumno baja a una segunda línea.
function Fila({ reserva }) {
  const { alumno } = reserva;
  return (
    <li className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 py-3 sm:grid-cols-[7.5rem_1fr_auto]">
      <p className="font-semibold tabular-nums">
        {reserva.inicio} – {reserva.fin}
      </p>
      <p className="max-sm:order-3 max-sm:col-span-2">
        {alumno.nombres} {alumno.apellidos}
        <span className="text-niebla block text-xs tabular-nums">
          DNI {alumno.dni}
          {reserva.estado === 'CANCELADA' ? '' : ` · Balón ${balon(reserva)}`}
        </span>
      </p>
      <p className="justify-self-end">
        <EstadoReserva reserva={reserva} />
      </p>
    </li>
  );
}

// Lista de reservas de cada cancha, agrupada por fecha.
export default function ReservasPorCancha() {
  const [rango, setRango] = useState(null);
  const [canchas, setCanchas] = useState([]);
  const [elegida, setElegida] = useState(null);

  // Por defecto: la semana pasada y la que viene (se calcula en el navegador).
  useEffect(() => {
    const hoy = hoyEnLima();
    setRango({ desde: sumarDias(hoy, -7), hasta: sumarDias(hoy, 7) });
    pedir('courts')
      .then((d) => setCanchas(d.canchas))
      .catch(() => {});
  }, []);

  const consultar = useCallback(
    async (signal) => {
      const filtro = new URLSearchParams(Object.entries(rango).filter(([, v]) => v));
      return (await pedir(`reservations?${filtro}`, { signal })).reservas;
    },
    [rango],
  );
  const { datos, error } = useConsultaPeriodica(rango?.desde || rango?.hasta ? consultar : null);

  if (!rango) return null;

  const cancha = canchas.find((c) => c.id === elegida) ?? canchas[0];
  const deCancha = (id) => datos?.filter((r) => r.cancha.id === id) ?? [];
  const reservas = cancha ? deCancha(cancha.id) : [];
  // De la fecha más nueva a la más antigua; dentro del día, por hora.
  const fechas = [...new Set(reservas.map((r) => r.fecha))].sort().reverse();

  return (
    <section aria-labelledby="titulo-lista" className="space-y-4">
      <h2 id="titulo-lista" className="text-3xl">
        Reservas por cancha
      </h2>

      <div className="flex flex-wrap items-end gap-3">
        {['desde', 'hasta'].map((campo) => (
          <label key={campo} className="grow sm:grow-0">
            <span className="text-niebla mb-1 block text-xs capitalize">{campo}</span>
            <input
              type="date"
              className="campo"
              value={rango[campo]}
              onChange={(e) => setRango({ ...rango, [campo]: e.target.value })}
            />
          </label>
        ))}
        <a href={`/api/admin/report.xlsx?${new URLSearchParams(Object.entries(rango).filter(([, v]) => v))}`} download className="boton boton-lima">
          ⬇ Descargar Excel
        </a>
      </div>

      <div role="group" aria-label="Cancha" className="flex flex-wrap gap-2">
        {canchas.map((c) => (
          <button
            key={c.id}
            type="button"
            aria-pressed={c.id === cancha?.id}
            className={`boton ${c.id === cancha?.id ? 'boton-perla' : 'boton-linea'}`}
            onClick={() => setElegida(c.id)}
          >
            {c.nombre} ({deCancha(c.id).length})
          </button>
        ))}
      </div>

      {error ? <Aviso>{error}</Aviso> : null}
      {!datos && !error ? <p className="text-niebla animate-pulse text-sm">Cargando…</p> : null}
      {datos && fechas.length === 0 ? (
        <p className="tarjeta p-6">No hay reservas de {cancha?.nombre} en esas fechas.</p>
      ) : null}

      <div className="grid gap-4 xl:grid-cols-2 xl:items-start">
        {fechas.map((fecha) => (
          <div key={fecha} className="tarjeta px-4 pt-4 sm:px-5">
            <h3 className="text-2xl first-letter:uppercase">
              {fechaLarga(fecha)}
              {fecha === hoyEnLima() ? ' · hoy' : ''}
            </h3>
            <ul className="divide-linea divide-y">
              {reservas
                .filter((r) => r.fecha === fecha)
                .sort((a, b) => a.inicio.localeCompare(b.inicio))
                .map((r) => (
                  <Fila key={r.id} reserva={r} />
                ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
