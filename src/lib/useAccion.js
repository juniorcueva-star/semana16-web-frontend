'use client';

import { useState } from 'react';
import { pedir } from './api';

// Envía un cambio (PATCH), recarga la lista y guarda el error si lo hay.
export function useAccion(recargar) {
  const [ocupada, setOcupada] = useState(null);
  const [error, setError] = useState(null);

  async function enviar(id, ruta, body) {
    setOcupada(id);
    setError(null);
    try {
      await pedir(ruta, { method: 'PATCH', body });
    } catch (fallo) {
      setError(fallo.message);
    }
    await recargar();
    setOcupada(null);
  }

  return { ocupada, error, enviar };
}
