'use client';

import Aviso from './Aviso';
import Selector from './Selector';
import { nombreCiclo } from '@/lib/turnos';
import { useCarreras } from '@/lib/useCarreras';

// Los ciclos que se ofrecen dependen de la carrera elegida (4 o 6).
export default function CarreraCiclo({ carrera, ciclo, onCambiar, errores = {} }) {
  const { carreras, error } = useCarreras();
  const total = carreras.find((c) => c.nombre === carrera)?.ciclos ?? 0;

  return (
    <>
      {error ? <Aviso>{error}</Aviso> : null}
      <Selector
        etiqueta="Carrera"
        value={carrera}
        onChange={(e) => onCambiar({ carrera: e.target.value, ciclo: '' })}
        error={errores.carrera}
      >
        <option value="">Toca aquí para elegir</option>
        {carreras.map((c) => (
          <option key={c.nombre} value={c.nombre}>
            {c.nombre}
          </option>
        ))}
      </Selector>
      <Selector
        etiqueta="Ciclo"
        value={ciclo}
        disabled={!total}
        onChange={(e) => onCambiar({ carrera, ciclo: e.target.value })}
        error={errores.ciclo}
      >
        <option value="">{total ? 'Toca aquí para elegir' : 'Primero elige la carrera'}</option>
        {Array.from({ length: total }, (_, i) => (
          <option key={i + 1} value={i + 1}>
            Ciclo {nombreCiclo(i + 1)}
          </option>
        ))}
      </Selector>
    </>
  );
}
