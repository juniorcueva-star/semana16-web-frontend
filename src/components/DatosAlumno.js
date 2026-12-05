'use client';

import Link from 'next/link';
import { useState } from 'react';
import Dialogo from './Dialogo';
import { nombreCiclo } from '@/lib/turnos';

// Datos del alumno que ve el personal, con la foto de su DNI.
export default function DatosAlumno({ alumno }) {
  const [viendo, setViendo] = useState(false);
  const nombre = `${alumno.nombres} ${alumno.apellidos}`;

  return (
    <div className="text-sm">
      <p className="text-lg">{nombre}</p>
      <p className="tabular-nums">DNI {alumno.dni}</p>
      {alumno.carrera ? (
        <p className="text-niebla">
          {alumno.carrera} · Ciclo {nombreCiclo(alumno.ciclo)}
        </p>
      ) : null}
      <div className="flex flex-wrap gap-x-5">
        {alumno.celular ? (
          <a href={`tel:${alumno.celular}`} className="text-lima flex min-h-11 items-center underline">
            Celular {alumno.celular}
          </a>
        ) : null}
        {alumno.tieneFoto ? (
          <button type="button" className="text-lima min-h-11 underline" onClick={() => setViendo(true)}>
            Ver foto del DNI
          </button>
        ) : (
          <span className="text-niebla flex min-h-11 items-center">Sin foto del DNI</span>
        )}
        <Link href={`/panel/alumno?id=${alumno.id}`} className="text-lima flex min-h-11 items-center underline">
          Ver su historial
        </Link>
      </div>

      {viendo ? (
        <Dialogo etiqueta={`DNI de ${nombre}`} onCerrar={() => setViendo(false)}>
          <p className="etiqueta mb-3">DNI de {nombre}</p>
          {/* La imagen llega con la sesión del personal; no es pública. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/api/students/${alumno.id}/photo`} alt={`DNI de ${nombre}`} className="w-full rounded-xl" />
          <button type="button" className="boton boton-lima mt-4 w-full" onClick={() => setViendo(false)}>
            Cerrar
          </button>
        </Dialogo>
      ) : null}
    </div>
  );
}
