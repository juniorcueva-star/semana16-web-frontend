'use client';

import Link from 'next/link';
import { useCallback, useState } from 'react';
import Aviso from '@/components/Aviso';
import BotonCancelar from '@/components/BotonCancelar';
import EstadoReserva from '@/components/EstadoReserva';
import Resumen from '@/components/Resumen';
import Tablero from '@/components/Tablero';
import { pedir } from '@/lib/api';
import { fechaLarga } from '@/lib/fechas';
import { cuando } from '@/lib/reservas';
import { textoDuracion } from '@/lib/turnos';
import { useAccion } from '@/lib/useAccion';
import { useConsultaPeriodica } from '@/lib/useDisponibilidad';

// Qué le pasa a una reserva, dicho en palabras sencillas.
function situacion(r) {
  const { empezo, termino } = cuando(r);
  const debeBalon = Boolean(r.balonEntregadoEn && !r.balonDevueltoEn);
  const vigente = r.estado === 'CONFIRMADA' && (!termino || debeBalon);

  let mensaje = 'Ve con tu DNI y pide el balón al encargado.';
  if (debeBalon) mensaje = 'Tienes el balón. Devuélvelo al encargado al terminar.';
  else if (r.balonDevueltoEn) mensaje = 'Ya devolviste el balón. ¡Gracias!';

  return { vigente, mensaje, sePuedeCancelar: vigente && !empezo && !r.balonEntregadoEn };
}

export default function MiCancha({ nuevo }) {
  const consultar = useCallback(
    async (signal) => (await pedir('me/reservations', { signal })).reservas,
    [],
  );
  const { datos, error, recargar } = useConsultaPeriodica(consultar);
  const accion = useAccion(recargar);
  const [version, setVersion] = useState(0);

  const conSituacion = datos?.map((r) => ({ ...r, ...situacion(r) })) ?? [];
  const proximas = conSituacion.filter((r) => r.vigente).reverse();

  return (
    <div className="space-y-8">
      {nuevo ? <Aviso tipo="exito">Tu cuenta quedó creada. Ya puedes reservar.</Aviso> : null}
      {error || accion.error ? <Aviso>{accion.error ?? error}</Aviso> : null}
      {datos?.length ? <Resumen reservas={datos} /> : null}

      {proximas.length ? (
        <section>
          <h2 className="mb-3 text-3xl">Mi reserva</h2>
          <ul className="grid gap-3 md:grid-cols-2">
            {proximas.map((r) => (
              <li key={r.id} className="tarjeta border-lima/60 space-y-2 p-5">
                <EstadoReserva reserva={r} />
                <p className="etiqueta">
                  {r.cancha.nombre} · {textoDuracion(r.duracion)}
                </p>
                <p className="text-3xl tabular-nums">
                  {r.inicio} – {r.fin}
                </p>
                <p className="first-letter:uppercase">{fechaLarga(r.fecha)}</p>
                <p className="text-niebla text-sm">{r.mensaje}</p>
                {r.sePuedeCancelar ? (
                  <BotonCancelar
                    ocupada={accion.ocupada === r.id}
                    onCancelar={async () => {
                      await accion.enviar(r.id, `me/reservations/${r.id}/cancel`);
                      setVersion((v) => v + 1);
                    }}
                  />
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section>
        <h2 className="text-3xl">Reservar una cancha</h2>
        <ol className="mt-2 mb-5 text-sm">
          <li>1. Toca la cancha.</li>
          <li>2. Toca la hora verde en la que quieres empezar.</li>
          <li>3. Elige cuánto tiempo y toca “Reservar”.</li>
        </ol>
        <p className="text-niebla mb-4 text-xs">
          Máximo 2 horas y una reserva por día. No puedes ir justo antes o después de alguien de tu
          misma carrera y ciclo.
        </p>
        {/* "version" obliga a refrescar los colores después de cancelar */}
        <Tablero key={version} modo="alumno" onReservada={recargar} />
      </section>

      <Link href="/mi-cancha/historial" className="boton boton-linea">
        Ver todo mi historial
      </Link>
    </div>
  );
}
