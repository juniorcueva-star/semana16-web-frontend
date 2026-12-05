'use client';

import { useCallback } from 'react';
import Aviso from '@/components/Aviso';
import FichaReserva from '@/components/FichaReserva';
import Resumen from '@/components/Resumen';
import { pedir } from '@/lib/api';
import { useConsultaPeriodica } from '@/lib/useDisponibilidad';

export default function MiHistorial() {
  const consultar = useCallback(
    async (signal) => (await pedir('me/reservations', { signal })).reservas,
    [],
  );
  const { datos, error } = useConsultaPeriodica(consultar);

  if (error && !datos) return <Aviso>{error}</Aviso>;
  if (!datos) return <p className="text-niebla animate-pulse text-sm">Cargando…</p>;
  if (datos.length === 0) {
    return <p className="tarjeta text-niebla p-6 text-sm">Todavía no tienes reservas.</p>;
  }

  return (
    <div className="space-y-5">
      <Resumen reservas={datos} />
      <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {datos.map((r) => (
          <FichaReserva key={r.id} reserva={r} conFecha paraAlumno />
        ))}
      </ul>
    </div>
  );
}
