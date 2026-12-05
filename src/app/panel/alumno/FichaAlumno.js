'use client';

import Link from 'next/link';
import { useCallback } from 'react';
import AccionesReserva from '@/components/AccionesReserva';
import Aviso from '@/components/Aviso';
import DatosCompletos from '@/components/DatosCompletos';
import FichaReserva from '@/components/FichaReserva';
import Resumen from '@/components/Resumen';
import { pedir } from '@/lib/api';
import { hoyEnLima } from '@/lib/fechas';
import { useAccion } from '@/lib/useAccion';
import { useConsultaPeriodica } from '@/lib/useDisponibilidad';

function Lista({ reservas, accion, conFecha }) {
  return (
    <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
      {reservas.map((r) => (
        <FichaReserva
          key={r.id}
          reserva={r}
          conFecha={conFecha}
          acciones={
            <AccionesReserva reserva={r} ocupada={accion.ocupada === r.id} enviar={accion.enviar} />
          }
        />
      ))}
    </ul>
  );
}

// Todo lo de un alumno: datos, foto del DNI, lo que toca hoy y su historial.
export default function FichaAlumno({ id }) {
  const consultar = useCallback((signal) => pedir(`students/${id}/history`, { signal }), [id]);
  const { datos, error, recargar } = useConsultaPeriodica(consultar);
  const accion = useAccion(recargar);

  if (!datos) {
    return error ? <Aviso>{error}</Aviso> : <p className="text-niebla animate-pulse text-sm">Cargando…</p>;
  }

  const { alumno, reservas } = datos;
  const hoy = hoyEnLima();
  const paraHoy = reservas.filter((r) => r.estado === 'CONFIRMADA' && r.fecha === hoy);
  const pendientes = reservas.filter(
    (r) => r.fecha !== hoy && r.balonEntregadoEn && !r.balonDevueltoEn,
  );
  // En el historial no se repite lo que ya se muestra arriba.
  const arriba = new Set([...paraHoy, ...pendientes].map((r) => r.id));
  const resto = reservas.filter((r) => !arriba.has(r.id));

  return (
    <div className="space-y-6">
      {error || accion.error ? <Aviso>{accion.error ?? error}</Aviso> : null}

      <section>
        <h2 className="mb-3 text-2xl">Reserva de hoy</h2>
        {paraHoy.length ? (
          <Lista reservas={paraHoy} accion={accion} />
        ) : (
          <Aviso
            accion={
              <Link href="/panel/reservar" className="boton boton-linea">
                Hacerle una reserva
              </Link>
            }
          >
            {alumno.nombres} no tiene reserva para hoy.
          </Aviso>
        )}
      </section>

      {pendientes.length ? (
        <section>
          <h2 className="text-reservada mb-3 text-2xl">Debe un balón de otro día</h2>
          <Lista reservas={pendientes} accion={accion} conFecha />
        </section>
      ) : null}

      <section className="grid gap-5 lg:grid-cols-2 lg:items-start">
        <DatosCompletos alumno={alumno} />
        <div className="tarjeta p-5">
          <h2 className="mb-3 text-2xl">Foto del DNI</h2>
          {alumno.tieneFoto ? (
            // La imagen llega con la sesión del personal; no es pública.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={`/api/students/${alumno.id}/photo`}
              alt={`DNI de ${alumno.nombres} ${alumno.apellidos}`}
              className="w-full rounded-xl"
            />
          ) : (
            <p className="text-niebla text-sm">
              No subió foto (lo anotó el encargado). Revisa su DNI en físico.
            </p>
          )}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl">Su historial</h2>
        <Resumen reservas={reservas} />
        {resto.length ? (
          <Lista reservas={resto} accion={accion} conFecha />
        ) : (
          <p className="text-niebla text-sm">No tiene otras reservas.</p>
        )}
      </section>
    </div>
  );
}
