'use client';

import { useEffect, useState } from 'react';
import Aviso from '@/components/Aviso';
import DatosCompletos from '@/components/DatosCompletos';
import { pedir } from '@/lib/api';

export default function MisDatos() {
  const [alumno, setAlumno] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    pedir('me')
      .then((d) => setAlumno(d.alumno))
      .catch((e) => setError(e.message));
  }, []);

  if (error) return <Aviso>{error}</Aviso>;
  if (!alumno) return <p className="text-niebla animate-pulse text-sm">Cargando…</p>;

  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:items-start">
      <DatosCompletos alumno={alumno} />
      <section className="tarjeta p-5">
        <h2 className="mb-3 text-2xl">La foto de mi DNI</h2>
        {alumno.tieneFoto ? (
          // La imagen llega con mi sesión; no es pública.
          // eslint-disable-next-line @next/next/no-img-element
          <img src="/api/me/photo" alt="Foto de mi DNI" className="w-full rounded-xl" />
        ) : (
          <p className="text-niebla text-sm">No hay una foto guardada.</p>
        )}
        <p className="text-niebla mt-3 text-xs">Lleva tu DNI cuando vayas a recoger el balón.</p>
      </section>
    </div>
  );
}
