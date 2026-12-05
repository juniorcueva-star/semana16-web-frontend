'use client';

import { useState } from 'react';

// Pide un segundo toque para no cancelar sin querer.
export default function BotonCancelar({ ocupada, onCancelar }) {
  const [confirmando, setConfirmando] = useState(false);

  return (
    <button
      type="button"
      className="boton boton-linea"
      disabled={ocupada}
      onBlur={() => setConfirmando(false)}
      onClick={() => (confirmando ? onCancelar() : setConfirmando(true))}
    >
      {confirmando ? 'Toca otra vez para cancelar' : 'Cancelar reserva'}
    </button>
  );
}
