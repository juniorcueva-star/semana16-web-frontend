'use client';

import { useCallback, useEffect, useState } from 'react';
import Aviso from '@/components/Aviso';
import BotonCancelar from '@/components/BotonCancelar';
import DatosAlumno from '@/components/DatosAlumno';
import { pedir } from '@/lib/api';
import { fechaLarga, horaDe, hoyEnLima, sumarDias } from '@/lib/fechas';
import { textoDuracion } from '@/lib/turnos';
import { useAccion } from '@/lib/useAccion';

function Balon({ reserva }) {
  if (!reserva.balonEntregadoEn) return <span className="text-niebla">No se entregó</span>;
  return (
    <>
      Entregado {horaDe(reserva.balonEntregadoEn)} ·{' '}
      {reserva.balonDevueltoEn ? (
        <span className="text-libre">devuelto {horaDe(reserva.balonDevueltoEn)}</span>
      ) : (
        <span className="text-reservada">sin devolver</span>
      )}
    </>
  );
}

function Ficha({ reserva, ocupada, enviar }) {
  const confirmada = reserva.estado === 'CONFIRMADA';
  const porDevolver = reserva.balonEntregadoEn && !reserva.balonDevueltoEn;
  const sePuedeCancelar = confirmada && !reserva.balonEntregadoEn && reserva.fecha >= hoyEnLima();

  return (
    <li className="tarjeta space-y-2 p-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-2xl tabular-nums">
          {reserva.inicio} – {reserva.fin}
        </p>
        <p className={`text-xs tracking-widest uppercase ${confirmada ? 'text-libre' : 'text-reservada'}`}>
          {confirmada ? 'Confirmada' : 'Cancelada'}
        </p>
      </div>
      <p className="etiqueta">
        {reserva.cancha.nombre} · {textoDuracion(reserva.duracion)}
      </p>
      <DatosAlumno alumno={reserva.alumno} />
      <p className="text-sm">
        Balón: <Balon reserva={reserva} />
      </p>
      <p className="text-niebla text-xs">
        Reservó: {reserva.registradaPor} · {new Date(reserva.createdAt).toLocaleDateString('es-PE', { timeZone: 'America/Lima' })}{' '}
        {horaDe(reserva.createdAt)}
      </p>
      <div className="flex flex-wrap gap-2">
        {porDevolver ? (
          <button
            type="button"
            className="boton boton-oro"
            disabled={ocupada}
            onClick={() => enviar(reserva.id, `reservations/${reserva.id}/ball`, { devuelto: true })}
          >
            Devolvió el balón
          </button>
        ) : null}
        {sePuedeCancelar ? (
          <BotonCancelar
            ocupada={ocupada}
            onCancelar={() => enviar(reserva.id, `reservations/${reserva.id}/cancel`)}
          />
        ) : null}
      </div>
    </li>
  );
}

export default function Historial() {
  const [filtro, setFiltro] = useState({ desde: '', hasta: '', courtId: '' });
  const [canchas, setCanchas] = useState([]);
  const [reservas, setReservas] = useState(null);
  const [error, setError] = useState(null);

  // Por defecto: desde hace un mes (incluye las que vienen).
  useEffect(() => {
    setFiltro((f) => ({ ...f, desde: sumarDias(hoyEnLima(), -30) }));
    pedir('courts')
      .then((d) => setCanchas(d.canchas))
      .catch((e) => setError(e.message));
  }, []);

  const cargar = useCallback(
    async (signal) => {
      const consulta = new URLSearchParams(Object.entries(filtro).filter(([, v]) => v));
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
    if (!filtro.desde && !filtro.hasta) return undefined;
    const control = new AbortController();
    setReservas(null);
    cargar(control.signal);
    return () => control.abort();
  }, [filtro, cargar]);

  const accion = useAccion(cargar);
  const fechas = [...new Set(reservas?.map((r) => r.fecha))];
  const cambiar = (campo) => (e) => setFiltro({ ...filtro, [campo]: e.target.value });

  return (
    <div className="mt-5 space-y-5">
      <div className="grid gap-3 sm:max-w-2xl sm:grid-cols-3">
        <label>
          <span className="text-niebla mb-1 block text-xs">Desde</span>
          <input type="date" className="campo" value={filtro.desde} onChange={cambiar('desde')} />
        </label>
        <label>
          <span className="text-niebla mb-1 block text-xs">Hasta</span>
          <input type="date" className="campo" value={filtro.hasta} onChange={cambiar('hasta')} />
        </label>
        <label>
          <span className="text-niebla mb-1 block text-xs">Cancha</span>
          <select className="campo" value={filtro.courtId} onChange={cambiar('courtId')}>
            <option value="">Todas</option>
            {canchas.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nombre}
              </option>
            ))}
          </select>
        </label>
      </div>

      {error || accion.error ? <Aviso>{accion.error ?? error}</Aviso> : null}
      {!reservas && !error ? <p className="text-niebla animate-pulse text-sm">Cargando…</p> : null}
      {reservas?.length === 0 ? (
        <p className="tarjeta text-niebla p-6 text-sm">No hay reservas en esas fechas.</p>
      ) : null}
      {reservas?.length === 500 ? (
        <p className="text-oro text-sm">Se muestran 500 reservas. Acorta las fechas para ver el resto.</p>
      ) : null}

      {fechas.map((fecha) => (
        <section key={fecha}>
          <h2 className="mb-3 text-2xl first-letter:uppercase">{fechaLarga(fecha)}</h2>
          <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {reservas
              .filter((r) => r.fecha === fecha)
              .map((r) => (
                <Ficha key={r.id} reserva={r} ocupada={accion.ocupada === r.id} enviar={accion.enviar} />
              ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
