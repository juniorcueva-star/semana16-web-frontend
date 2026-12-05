'use client';

import { useCallback, useEffect, useState } from 'react';
import { pedir } from './api';
import { hoyEnLima } from './fechas';

const CADA = 30_000;

// Ejecuta la consulta al entrar y cada 30 segundos mientras la pestaña esté visible.
export function useConsultaPeriodica(consultar) {
  const [estado, setEstado] = useState({ datos: null, error: null });
  const [version, setVersion] = useState(0);

  useEffect(() => {
    if (!consultar) return undefined;
    const control = new AbortController();

    const actualizar = async () => {
      try {
        const datos = await consultar(control.signal);
        setEstado({ datos, error: null });
      } catch (error) {
        if (!control.signal.aborted) setEstado((previo) => ({ ...previo, error: error.message }));
      }
    };
    const siVisible = () => document.visibilityState === 'visible' && actualizar();

    actualizar();
    const reloj = setInterval(siVisible, CADA);
    document.addEventListener('visibilitychange', siVisible);

    return () => {
      control.abort();
      clearInterval(reloj);
      document.removeEventListener('visibilitychange', siVisible);
    };
  }, [consultar, version]);

  const recargar = useCallback(() => setVersion((v) => v + 1), []);
  return { ...estado, recargar };
}

// Canchas con la disponibilidad de hoy (para los colores del plano).
export function useCanchas() {
  const consultar = useCallback(async (signal) => {
    const { canchas } = await pedir('courts', { signal });
    const fecha = hoyEnLima();
    return Promise.all(
      canchas.map(async (cancha) => ({
        ...cancha,
        hoy: await pedir(`courts/${cancha.id}/availability?fecha=${fecha}`, { signal }),
      })),
    );
  }, []);

  return useConsultaPeriodica(consultar);
}

// Horarios de una cancha en la fecha elegida.
export function useHorarios(courtId, fecha) {
  const consultar = useCallback(
    (signal) => pedir(`courts/${courtId}/availability?fecha=${fecha}`, { signal }),
    [courtId, fecha],
  );
  const { datos, error, recargar } = useConsultaPeriodica(courtId && fecha ? consultar : null);

  // No mostrar los datos de la cancha o fecha anterior mientras llegan los nuevos.
  const vigentes = datos && datos.cancha.id === courtId && datos.fecha === fecha;
  return { datos: vigentes ? datos : null, error, recargar };
}
