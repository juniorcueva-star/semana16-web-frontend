'use client';

import { useEffect, useRef, useState } from 'react';
import Aviso from './Aviso';
import Campo from './Campo';
import { pedir } from '@/lib/api';
import { fechaLarga } from '@/lib/fechas';
import { errorDni, errorNombre, limpiarNombre, soloErrores } from '@/lib/validacion';

export default function FormReserva({ cancha, fecha, bloque, onCerrar, onGuardada }) {
  const dialogo = useRef(null);
  const [errores, setErrores] = useState({});
  const [error, setError] = useState(null);
  const [enviando, setEnviando] = useState(false);

  // <dialog> nativo: atrapa el foco y se cierra con Escape.
  useEffect(() => {
    const elemento = dialogo.current;
    elemento.showModal();
    return () => elemento.close();
  }, []);

  async function enviar(evento) {
    evento.preventDefault();
    const form = new FormData(evento.currentTarget);
    const nombres = form.get('nombres');
    const apellidos = form.get('apellidos');
    const dni = form.get('dni').trim();

    const fallos = soloErrores({
      nombres: errorNombre(nombres),
      apellidos: errorNombre(apellidos),
      dni: errorDni(dni),
    });
    setErrores(fallos);
    setError(null);
    if (Object.keys(fallos).length > 0) return;

    setEnviando(true);
    try {
      await pedir('reservations', {
        method: 'POST',
        body: {
          courtId: cancha.id,
          fecha,
          horaInicio: Number(bloque.inicio.slice(0, 2)),
          nombres: limpiarNombre(nombres),
          apellidos: limpiarNombre(apellidos),
          dni,
          balonPrestado: form.has('balonPrestado'),
        },
      });
      onGuardada(`Reserva registrada: ${cancha.nombre}, ${bloque.inicio} a ${bloque.fin}`);
    } catch (fallo) {
      setError(fallo.message);
      setErrores(Object.fromEntries(fallo.detalles.map((d) => [d.campo, d.mensaje])));
      setEnviando(false);
    }
  }

  return (
    <dialog
      ref={dialogo}
      onCancel={(e) => {
        e.preventDefault();
        onCerrar();
      }}
      className="tarjeta text-marfil backdrop:bg-noche/80 m-auto max-h-[92svh] w-[min(28rem,calc(100%-2rem))] overflow-y-auto p-6 backdrop:backdrop-blur-sm"
    >
      <p className="etiqueta">Nueva reserva</p>
      <h2 className="mt-1 text-3xl">{cancha.nombre}</h2>
      <p className="text-niebla mt-1 text-sm first-letter:uppercase">
        {fechaLarga(fecha)} · {bloque.inicio} a {bloque.fin}
      </p>

      <form onSubmit={enviar} noValidate className="mt-5 space-y-4">
        <Campo etiqueta="Nombres" name="nombres" maxLength={60} error={errores.nombres} autoFocus />
        <Campo etiqueta="Apellidos" name="apellidos" maxLength={60} error={errores.apellidos} />
        <Campo
          etiqueta="DNI"
          name="dni"
          inputMode="numeric"
          maxLength={8}
          autoComplete="off"
          error={errores.dni}
        />
        <label className="flex min-h-11 items-center gap-3 text-sm">
          <input type="checkbox" name="balonPrestado" className="accent-oro size-5" />
          Se presta balón
        </label>

        {error ? <Aviso>{error}</Aviso> : null}

        <div className="flex gap-3">
          <button type="button" className="boton boton-linea flex-1" onClick={onCerrar}>
            Cerrar
          </button>
          <button type="submit" className="boton boton-oro flex-1" disabled={enviando}>
            {enviando ? 'Guardando…' : 'Reservar'}
          </button>
        </div>
      </form>
    </dialog>
  );
}
