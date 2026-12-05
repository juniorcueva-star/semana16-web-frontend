'use client';

import { useCallback, useEffect, useState } from 'react';
import Aviso from '@/components/Aviso';
import { pedir } from '@/lib/api';
import { hoyEnLima } from '@/lib/fechas';

function Balon({ reserva }) {
  if (!reserva.balonPrestado) return <span className="text-niebla">No</span>;
  return reserva.balonDevueltoEn ? (
    <span className="text-libre">Devuelto</span>
  ) : (
    <span className="text-oro">Prestado</span>
  );
}

function Acciones({ reserva, ocupada, onAccion }) {
  const [confirmando, setConfirmando] = useState(false);
  const porDevolver = reserva.balonPrestado && !reserva.balonDevueltoEn;

  return (
    <div className="flex flex-wrap gap-2 md:justify-end">
      {porDevolver ? (
        <button
          type="button"
          className="boton boton-oro"
          disabled={ocupada}
          onClick={() => onAccion(reserva, 'return-ball')}
        >
          Balón devuelto
        </button>
      ) : null}
      {reserva.estado === 'CONFIRMADA' ? (
        <button
          type="button"
          className="boton boton-linea"
          disabled={ocupada}
          onBlur={() => setConfirmando(false)}
          onClick={() => (confirmando ? onAccion(reserva, 'cancel') : setConfirmando(true))}
        >
          {confirmando ? '¿Confirmar?' : 'Cancelar'}
        </button>
      ) : null}
    </div>
  );
}

export default function Reservas() {
  const [fecha, setFecha] = useState('');
  const [courtId, setCourtId] = useState('');
  const [canchas, setCanchas] = useState([]);
  const [reservas, setReservas] = useState(null);
  const [error, setError] = useState(null);
  const [ocupada, setOcupada] = useState(null);

  useEffect(() => {
    setFecha(hoyEnLima());
    pedir('courts')
      .then((d) => setCanchas(d.canchas))
      .catch((e) => setError(e.message));
  }, []);

  const cargar = useCallback(
    async (signal) => {
      const filtro = new URLSearchParams({ fecha, ...(courtId && { courtId }) });
      try {
        const datos = await pedir(`reservations?${filtro}`, { signal });
        setReservas(datos.reservas);
        setError(null);
      } catch (fallo) {
        if (!signal?.aborted) setError(fallo.message);
      }
    },
    [fecha, courtId],
  );

  useEffect(() => {
    if (!fecha) return undefined;
    const control = new AbortController();
    setReservas(null);
    cargar(control.signal);
    return () => control.abort();
  }, [fecha, cargar]);

  async function accion(reserva, tipo) {
    setOcupada(reserva.id);
    setError(null);
    try {
      await pedir(`reservations/${reserva.id}/${tipo}`, { method: 'PATCH' });
      await cargar();
    } catch (fallo) {
      setError(fallo.message);
    } finally {
      setOcupada(null);
    }
  }

  return (
    <div className="mt-6 space-y-4">
      <div className="grid gap-3 sm:max-w-md sm:grid-cols-2">
        <label>
          <span className="text-niebla mb-1 block text-xs">Fecha</span>
          <input
            type="date"
            className="campo"
            value={fecha}
            onChange={(e) => e.target.value && setFecha(e.target.value)}
          />
        </label>
        <label>
          <span className="text-niebla mb-1 block text-xs">Cancha</span>
          <select className="campo" value={courtId} onChange={(e) => setCourtId(e.target.value)}>
            <option value="">Todas</option>
            {canchas.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nombre}
              </option>
            ))}
          </select>
        </label>
      </div>

      {error ? <Aviso>{error}</Aviso> : null}
      {!reservas && !error ? <p className="text-niebla animate-pulse text-sm">Cargando…</p> : null}
      {reservas?.length === 0 ? (
        <p className="tarjeta text-niebla p-6 text-sm">No hay reservas con ese filtro.</p>
      ) : null}

      {reservas?.length ? (
        // En celular cada fila se ve como tarjeta; desde 768px como tabla.
        <table className="w-full text-left text-sm">
          <thead className="etiqueta max-md:sr-only">
            <tr className="border-linea border-b">
              <th className="py-3 pr-3">Hora</th>
              <th className="pr-3">Cancha</th>
              <th className="pr-3">Alumno</th>
              <th className="pr-3">DNI</th>
              <th className="pr-3">Balón</th>
              <th className="pr-3">Estado</th>
              <th>
                <span className="sr-only">Acciones</span>
              </th>
            </tr>
          </thead>
          <tbody className="max-md:block max-md:space-y-3">
            {reservas.map((r) => {
              const celda =
                'md:py-3 md:pr-3 max-md:flex max-md:justify-between max-md:gap-4 max-md:py-1 max-md:before:text-niebla max-md:before:content-[attr(data-titulo)]';
              return (
                <tr key={r.id} className="border-linea/60 max-md:bg-pino max-md:block max-md:rounded-2xl max-md:border max-md:p-4 md:border-b">
                  <td data-titulo="Hora" className={`${celda} tabular-nums`}>
                    {r.inicio} – {r.fin}
                  </td>
                  <td data-titulo="Cancha" className={celda}>
                    {r.cancha.nombre}
                  </td>
                  <td data-titulo="Alumno" className={`${celda} max-md:text-right`}>
                    {r.alumno.nombres} {r.alumno.apellidos}
                  </td>
                  <td data-titulo="DNI" className={`${celda} tabular-nums`}>
                    {r.alumno.dni}
                  </td>
                  <td data-titulo="Balón" className={celda}>
                    <Balon reserva={r} />
                  </td>
                  <td data-titulo="Estado" className={celda}>
                    <span className={r.estado === 'CONFIRMADA' ? 'text-libre' : 'text-cerrado'}>
                      {r.estado === 'CONFIRMADA' ? 'Confirmada' : 'Cancelada'}
                    </span>
                  </td>
                  <td className="max-md:block max-md:pt-3 md:py-2">
                    <Acciones reserva={r} ocupada={ocupada === r.id} onAccion={accion} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      ) : null}
    </div>
  );
}
