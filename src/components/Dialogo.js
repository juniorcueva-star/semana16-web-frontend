'use client';

import { useEffect, useRef } from 'react';

// <dialog> nativo: atrapa el foco y se cierra con Escape.
export default function Dialogo({ etiqueta, onCerrar, children }) {
  const dialogo = useRef(null);

  useEffect(() => {
    const elemento = dialogo.current;
    elemento.showModal();
    return () => elemento.close();
  }, []);

  return (
    <dialog
      ref={dialogo}
      aria-label={etiqueta}
      onCancel={(e) => {
        e.preventDefault();
        onCerrar();
      }}
      className="tarjeta text-marfil backdrop:bg-noche/80 m-auto max-h-[92svh] w-[min(28rem,calc(100%-1.5rem))] overflow-y-auto p-5 backdrop:backdrop-blur-sm sm:p-6"
    >
      {children}
    </dialog>
  );
}
