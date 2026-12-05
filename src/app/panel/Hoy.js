'use client';

import { useCallback, useState } from 'react';
import Aviso from '@/components/Aviso';
import BotonCancelar from '@/components/BotonCancelar';
import BotonesBalon from '@/components/BotonesBalon';
import DatosAlumno from '@/components/DatosAlumno';
import { pedir } from '@/lib/api';
import { ahoraEnLima, aMinutos, fechaLarga, hoyEnLima } from '@/lib/fechas';
import { textoDuracion } from '@/lib/turnos';
import { useAccion } from '@/lib/useAccion';
import { useConsultaPeriodica } from '@/lib/useDisponibilidad';

function momento(reserva) {
  const { minutos } = ahoraEnLima();
  if (aMinutos(reserva.fin) <= minutos) return { texto: 'Ya terminó', clase: 'text-cerrado' };
  if (aMinutos(reserva.inicio) <= minutos) return { texto: 'Es ahora', clase: 'text-libre' };
  return { texto: 'Más tarde', clase: 'text-lima' };
}

function Turno({ reserva, ocupada, enviar }) {
  const estado = momento(reserva);
  const debeBalon =
    estado.texto === 'Ya terminó' && reserva.balonEntregadoEn && !reserva.balonDevueltoEn;

  return (
    <li className={`tarjeta space-y-3 p-4 sm:p-5 ${estado.texto === 'Es ahora' ? 'border-libre' : ''}`}>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-3xl tabular-nums">
          {reserva.inicio} – {reserva.fin}
        </p>
        <p className={`text-xs tracking-widest uppercase ${estado.clase}`}>{estado.texto}</p>
      </div>
      <p className="etiqueta">
        {reserva.cancha.nombre} · {textoDuracion(reserva.duracion)}
      </p>
      <DatosAlumno alumno={reserva.alumno} />
      {debeBalon ? <Aviso>Falta que devuelva el balón.</Aviso> : null}
      <BotonesBalon
        reserva={reserva}
        ocupada={ocupada}
        onMarcar={(marca) => enviar(reserva.id, `reservations/${reserva.id}/ball`, marca)}
      />
      {!reserva.balonEntregadoEn ? (
        <BotonCancelar
          ocupada={ocupada}
          onCancelar={() => enviar(reserva.id, `reservations/${reserva.id}/cancel`)}
        />
      ) : null}
    </li>
  );
}

// Cómo va el día, de un vistazo.
function Cifras({ reservas }) {
  const prestados = reservas.filter((r) => r.balonEntregadoEn && !r.balonDevueltoEn).length;
  const cifras = [
    ['Reservas de hoy', reservas.length],
    ['Esperan balón', reservas.filter((r) => !r.balonEntregadoEn).length],
    ['Balones prestados', prestados],
    ['Balones devueltos', reservas.filter((r) => r.balonDevueltoEn).length],
  ];

  return (
    <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {cifras.map(([nombre, valor]) => (
        <div key={nombre} className="tarjeta-perla animate-entra flex flex-col-reverse p-4">
          <dt className="text-musgo text-sm">{nombre}</dt>
          <dd className="text-4xl font-semibold tabular-nums">{valor}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function Hoy() {
  const [busqueda, setBusqueda] = useState('');
  const consultar = useCallback(async (signal) => {
    const { reservas } = await pedir('reservations', { signal });
    return reservas.filter((r) => r.estado === 'CONFIRMADA');
  }, []);
  const { datos, error, recargar } = useConsultaPeriodica(consultar);
  const accion = useAccion(recargar);

  const buscado = busqueda.trim().toLowerCase();
  const visibles = datos?.filter((r) =>
    `${r.alumno.dni} ${r.alumno.nombres} ${r.alumno.apellidos}`.toLowerCase().includes(buscado),
  );

  return (
    <div className="space-y-4">
      <p className="text-niebla first-letter:uppercase">{fechaLarga(hoyEnLima())}</p>
      {datos ? <Cifras reservas={datos} /> : null}
      <input
        type="search"
        className="campo sm:max-w-sm"
        aria-label="Buscar por DNI o nombre"
        placeholder="Buscar por DNI o nombre"
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />

      {error || accion.error ? <Aviso>{accion.error ?? error}</Aviso> : null}
      {!datos && !error ? <p className="text-niebla animate-pulse text-sm">Cargando…</p> : null}
      {visibles?.length === 0 ? (
        <p className="tarjeta text-niebla p-6 text-sm">
          {buscado
            ? 'No encontré ese DNI o nombre hoy. Para ver otros días usa “Buscar por DNI”.'
            : 'Hoy todavía no hay reservas.'}
        </p>
      ) : null}

      <ul className="grid gap-4 lg:grid-cols-2">
        {visibles?.map((r) => (
          <Turno key={r.id} reserva={r} ocupada={accion.ocupada === r.id} enviar={accion.enviar} />
        ))}
      </ul>
    </div>
  );
}
