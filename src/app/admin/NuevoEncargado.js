'use client';

import { useState } from 'react';
import Aviso from '@/components/Aviso';
import Campo from '@/components/Campo';
import { pedir } from '@/lib/api';
import { errorEmail, errorNombre, errorPassword, limpiarNombre, soloErrores } from '@/lib/validacion';

export default function NuevoEncargado() {
  const [errores, setErrores] = useState({});
  const [mensaje, setMensaje] = useState(null);
  const [enviando, setEnviando] = useState(false);

  async function crear(evento) {
    evento.preventDefault();
    const form = evento.currentTarget;
    const { nombres, email, password } = Object.fromEntries(new FormData(form));

    const fallos = soloErrores({
      nombres: errorNombre(nombres),
      email: errorEmail(email),
      password: errorPassword(password),
    });
    setErrores(fallos);
    setMensaje(null);
    if (Object.keys(fallos).length > 0) return;

    setEnviando(true);
    try {
      await pedir('users', {
        method: 'POST',
        body: { nombres: limpiarNombre(nombres), email: email.trim(), password },
      });
      form.reset();
      setMensaje({ tipo: 'exito', texto: 'Encargado creado' });
    } catch (fallo) {
      setMensaje({ tipo: 'error', texto: fallo.message });
    } finally {
      setEnviando(false);
    }
  }

  return (
    <section aria-labelledby="titulo-encargado" className="tarjeta p-5">
      <h2 id="titulo-encargado" className="mb-3 text-2xl">
        Nuevo encargado
      </h2>
      <form onSubmit={crear} method="post" noValidate className="grid gap-3 md:grid-cols-3">
        <Campo etiqueta="Nombre completo" name="nombres" autoComplete="off" error={errores.nombres} />
        <Campo etiqueta="Correo" name="email" type="email" autoComplete="off" error={errores.email} />
        <Campo
          etiqueta="Contraseña inicial"
          name="password"
          type="password"
          autoComplete="new-password"
          error={errores.password}
        />
        <div className="space-y-3 md:col-span-3">
          {mensaje ? <Aviso tipo={mensaje.tipo}>{mensaje.texto}</Aviso> : null}
          <button type="submit" className="boton boton-lima w-full sm:w-auto" disabled={enviando}>
            Crear encargado
          </button>
        </div>
      </form>
    </section>
  );
}
