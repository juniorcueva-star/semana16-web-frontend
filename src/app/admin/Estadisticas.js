'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import Aviso from '@/components/Aviso';
import { pedir } from '@/lib/api';

const Graficos = dynamic(() => import('./Graficos'), {
  ssr: false,
  loading: () => <p className="text-niebla animate-pulse text-sm">Cargando gráficos…</p>,
});

export default function Estadisticas() {
  const [rango, setRango] = useState({ desde: '', hasta: '' });
  const [datos, setDatos] = useState(null);
  const [error, setError] = useState(null);

  const filtro = new URLSearchParams(Object.entries(rango).filter(([, v]) => v)).toString();
  const consulta = filtro ? `?${filtro}` : '';

  useEffect(() => {
    const control = new AbortController();
    pedir(`admin/stats${consulta}`, { signal: control.signal })
      .then((respuesta) => {
        setDatos(respuesta);
        setError(null);
      })
      .catch((fallo) => !control.signal.aborted && setError(fallo.message));
    return () => control.abort();
  }, [consulta]);

  return (
    <section aria-label="Estadísticas" className="space-y-4">
      <h2 className="text-3xl">Estadísticas</h2>
      <div className="flex flex-wrap items-end gap-3">
        {['desde', 'hasta'].map((campo) => (
          <label key={campo} className="grow sm:grow-0">
            <span className="text-niebla mb-1 block text-xs capitalize">{campo}</span>
            <input
              type="date"
              className="campo"
              value={rango[campo]}
              onChange={(e) => setRango({ ...rango, [campo]: e.target.value })}
            />
          </label>
        ))}
        <a href={`/api/admin/report.csv${consulta}`} download className="boton boton-linea">
          Descargar CSV
        </a>
      </div>

      {error ? <Aviso>{error}</Aviso> : null}

      {datos ? (
        <>
          <dl className="grid grid-cols-3 gap-3">
            {[
              ['Confirmadas', datos.totales.confirmadas],
              ['Canceladas', datos.totales.canceladas],
              ['Balones por devolver', datos.totales.balonesPendientes],
            ].map(([nombre, valor]) => (
              <div key={nombre} className="tarjeta p-4">
                <dt className="text-niebla text-xs">{nombre}</dt>
                <dd className="text-lima mt-1 text-4xl font-semibold tabular-nums">{valor}</dd>
              </div>
            ))}
          </dl>
          <Graficos datos={datos} />
        </>
      ) : null}
    </section>
  );
}
