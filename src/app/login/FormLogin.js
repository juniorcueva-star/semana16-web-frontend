'use client';

import { useState } from 'react';
import Aviso from '@/components/Aviso';
import Campo from '@/components/Campo';
import { pedir } from '@/lib/api';

export default function FormLogin({ destino, expirada }) {
  const [error, setError] = useState(expirada ? 'Tu sesión venció. Ingresa de nuevo' : null);
  const [enviando, setEnviando] = useState(false);

  async function enviar(evento) {
    evento.preventDefault();
    const datos = Object.fromEntries(new FormData(evento.currentTarget));
    setError(null);
    setEnviando(true);

    try {
      const { usuario } = await pedir('auth/login', { method: 'POST', body: datos });
      const inicio = { ADMIN: '/admin', ENCARGADO: '/panel', ALUMNO: '/mi-cancha' }[usuario.rol];
      // Navegación completa para que el servidor lea la cookie nueva.
      window.location.assign(destino ?? inicio);
    } catch (fallo) {
      setError(fallo.message);
      setEnviando(false);
    }
  }

  return (
    <form onSubmit={enviar} method="post" className="mt-6 space-y-4">
      <Campo
        etiqueta="Correo"
        name="email"
        type="email"
        autoComplete="username"
        placeholder="nombre.apellido@tecsup.edu.pe"
        required
      />
      <Campo
        etiqueta="Contraseña"
        name="password"
        type="password"
        autoComplete="current-password"
        required
      />
      {error ? <Aviso>{error}</Aviso> : null}
      <button type="submit" className="boton boton-lima w-full" disabled={enviando}>
        {enviando ? 'Ingresando…' : 'Ingresar'}
      </button>
    </form>
  );
}
