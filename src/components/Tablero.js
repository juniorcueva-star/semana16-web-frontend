'use client';

import { useEffect, useRef, useState } from 'react';
import Aviso from './Aviso';
import ListaCanchas from './ListaCanchas';
import PanelHorarios from './PanelHorarios';
import VistaPlano from './VistaPlano';
import { hoyEnLima } from '@/lib/fechas';
import { useCanchas, useHorarios } from '@/lib/useDisponibilidad';

export default function Tablero({ canchaInicial = null }) {
  const { datos: canchas, error, recargar } = useCanchas();
  const [seleccion, setSeleccion] = useState(canchaInicial);
  const [fecha, setFecha] = useState('');
  const panel = useRef(null);
  const horarios = useHorarios(seleccion, fecha);

  // La fecha se calcula en el navegador para no mezclarla con la del servidor.
  useEffect(() => setFecha(hoyEnLima()), []);

  const cancha = canchas?.find((c) => c.id === seleccion);

  function seleccionar(id) {
    setSeleccion(id);
    if (!id) return;
    // En el celular el panel está debajo: se acerca a la vista.
    if (window.matchMedia('(max-width: 1023px)').matches) {
      setTimeout(() => panel.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 150);
    }
  }

  if (!canchas) {
    return error ? (
      <Aviso
        accion={
          <button type="button" className="boton boton-linea" onClick={recargar}>
            Reintentar
          </button>
        }
      >
        {error}
      </Aviso>
    ) : (
      <div aria-busy="true" className="tarjeta text-niebla grid h-80 place-items-center text-sm">
        Cargando canchas… el servidor puede tardar un momento en despertar.
      </div>
    );
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_24rem] lg:items-start">
      <div className="space-y-4">
        <VistaPlano canchas={canchas} seleccion={seleccion} onSeleccionar={seleccionar} />
        <ListaCanchas canchas={canchas} seleccion={seleccion} onSeleccionar={seleccionar} />
      </div>

      <div ref={panel} className="scroll-mt-24">
        {cancha ? (
          <PanelHorarios
            cancha={cancha}
            fecha={fecha}
            onFecha={setFecha}
            horarios={horarios}
          />
        ) : (
          <div className="tarjeta text-niebla p-6 text-sm">
            <p className="etiqueta mb-2">Horarios</p>
            Toca una cancha para ver a qué horas está libre.
          </div>
        )}
      </div>
    </div>
  );
}
