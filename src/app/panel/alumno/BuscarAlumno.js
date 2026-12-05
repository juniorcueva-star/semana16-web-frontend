'use client';

import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import Aviso from '@/components/Aviso';
import Campo from '@/components/Campo';
import FichaAlumno from './FichaAlumno';
import { pedir } from '@/lib/api';

export default function BuscarAlumno({ inicial }) {
  const [dni, setDni] = useState('');
  const [id, setId] = useState(inicial);
  const [mensaje, setMensaje] = useState(null);

  // Al completar los 8 números se busca solo.
  useEffect(() => {
    if (dni.length !== 8) return undefined;
    const control = new AbortController();
    pedir('students/search', { method: 'POST', body: { dni }, signal: control.signal })
      .then(({ alumno }) => {
        setId(alumno?.id ?? null);
        setMensaje(alumno ? null : 'No hay ningún alumno con ese DNI.');
      })
      .catch((e) => !control.signal.aborted && setMensaje(e.message));
    return () => control.abort();
  }, [dni]);

  const escribir = useCallback((e) => {
    setDni(e.target.value.replace(/\D/g, ''));
    setId(null);
    setMensaje(null);
  }, []);

  return (
    <div className="space-y-5">
      <div className="sm:max-w-sm">
        <Campo
          etiqueta="DNI del alumno (8 números)"
          inputMode="numeric"
          maxLength={8}
          autoComplete="off"
          value={dni}
          onChange={escribir}
        />
      </div>

      {mensaje ? (
        <Aviso
          accion={
            <Link href="/panel/reservar" className="boton boton-linea">
              Hacerle una reserva
            </Link>
          }
        >
          {mensaje}
        </Aviso>
      ) : null}

      {id ? <FichaAlumno key={id} id={id} /> : null}
    </div>
  );
}
