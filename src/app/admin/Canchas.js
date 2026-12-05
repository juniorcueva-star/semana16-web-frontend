'use client';

import { useEffect, useState } from 'react';
import Aviso from '@/components/Aviso';
import { pedir } from '@/lib/api';
import { DEPORTES } from '@/lib/estados';

function FilaCancha({ cancha }) {
  const [datos, setDatos] = useState(cancha);
  const [mensaje, setMensaje] = useState(null);
  const [enviando, setEnviando] = useState(false);

  async function guardar(evento) {
    evento.preventDefault();
    setEnviando(true);
    setMensaje(null);
    try {
      const { nombre, deporte, activa } = datos;
      await pedir(`courts/${cancha.id}`, {
        method: 'PUT',
        body: { nombre, deporte, activa },
      });
      setMensaje({ tipo: 'exito', texto: 'Cambios guardados' });
    } catch (fallo) {
      setMensaje({ tipo: 'error', texto: fallo.detalles[0]?.mensaje ?? fallo.message });
    } finally {
      setEnviando(false);
    }
  }

  return (
    <form onSubmit={guardar} className="tarjeta space-y-3 p-4">
      <label className="block">
        <span className="text-niebla mb-1 block text-xs">Nombre</span>
        <input
          className="campo"
          value={datos.nombre}
          maxLength={50}
          required
          onChange={(e) => setDatos({ ...datos, nombre: e.target.value })}
        />
      </label>
      <label className="block">
        <span className="text-niebla mb-1 block text-xs">Deporte</span>
        <select
          className="campo"
          value={datos.deporte}
          onChange={(e) => setDatos({ ...datos, deporte: e.target.value })}
        >
          {Object.entries(DEPORTES).map(([valor, texto]) => (
            <option key={valor} value={valor}>
              {texto}
            </option>
          ))}
        </select>
      </label>
      <label className="flex min-h-11 items-center gap-3 text-sm">
        <input
          type="checkbox"
          className="accent-lima size-5"
          checked={datos.activa}
          onChange={(e) => setDatos({ ...datos, activa: e.target.checked })}
        />
        Activa (se puede reservar)
      </label>
      {mensaje ? <Aviso tipo={mensaje.tipo}>{mensaje.texto}</Aviso> : null}
      <button type="submit" className="boton boton-linea w-full" disabled={enviando}>
        Guardar
      </button>
    </form>
  );
}

export default function Canchas() {
  const [canchas, setCanchas] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    pedir('courts')
      .then((d) => setCanchas(d.canchas))
      .catch((e) => setError(e.message));
  }, []);

  return (
    <section aria-labelledby="titulo-canchas">
      <h2 id="titulo-canchas" className="mb-3 text-2xl">
        Canchas
      </h2>
      {error ? <Aviso>{error}</Aviso> : null}
      <div className="grid gap-4 md:grid-cols-3">
        {canchas?.map((cancha) => (
          <FilaCancha key={cancha.id} cancha={cancha} />
        ))}
      </div>
    </section>
  );
}
