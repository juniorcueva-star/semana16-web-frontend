'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Aviso from './Aviso';
import FormReserva from './FormReserva';
import ListaCanchas from './ListaCanchas';
import PanelHorarios from './PanelHorarios';
import VistaPlano from './VistaPlano';
import { ahoraEnLima, sumarDias } from '@/lib/fechas';
import { duracionesPosibles } from '@/lib/turnos';
import { useCanchas, useHorarios } from '@/lib/useDisponibilidad';

// modo: "publico" solo mira; "alumno" reserva para sí; "personal" reserva con el DNI.
export default function Tablero({ canchaInicial = null, modo = 'publico', onReservada }) {
  const { datos: canchas, error, recargar } = useCanchas();
  const [seleccion, setSeleccion] = useState(canchaInicial);
  const [fecha, setFecha] = useState('');
  const panel = useRef(null);
  const horarios = useHorarios(seleccion, fecha);
  const [bloque, setBloque] = useState(null);
  const [exito, setExito] = useState(null);

  // La fecha se calcula en el navegador para no mezclarla con la del servidor.
  useEffect(() => {
    const { fecha: hoy, minutos } = ahoraEnLima();
    // Después de las 18:00 ya no queda nada hoy: se abre el día siguiente.
    setFecha(minutos >= 18 * 60 ? sumarDias(hoy, 1) : hoy);
  }, []);

  const cancha = canchas?.find((c) => c.id === seleccion);

  function seleccionar(id) {
    setSeleccion(id);
    setExito(null);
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
      <div aria-busy="true" className="tarjeta text-niebla grid h-80 place-items-center px-6 text-center text-sm">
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
        {exito ? (
          <div className="mb-3">
            <Aviso tipo="exito">{exito}</Aviso>
          </div>
        ) : null}
        {cancha ? (
          <PanelHorarios
            cancha={cancha}
            fecha={fecha}
            onFecha={setFecha}
            horarios={horarios}
            onElegir={
              modo === 'publico'
                ? undefined
                : (elegido) => {
                    setExito(null);
                    setBloque(elegido);
                  }
            }
          />
        ) : (
          <div className="tarjeta text-niebla p-6 text-sm">
            <p className="etiqueta mb-2">Horarios</p>
            Toca una cancha para ver a qué horas está libre.
          </div>
        )}
        {cancha && modo === 'publico' ? (
          <Link href="/mi-cancha" className="boton boton-lima mt-3 w-full">
            Quiero reservar
          </Link>
        ) : null}
      </div>

      {bloque && cancha ? (
        <FormReserva
          modo={modo}
          cancha={cancha}
          fecha={fecha}
          inicio={bloque.inicio}
          opciones={duracionesPosibles(horarios.datos?.bloques ?? [], bloque.inicio)}
          onCerrar={() => {
            setBloque(null);
            horarios.recargar();
          }}
          onGuardada={(mensaje) => {
            setBloque(null);
            setExito(mensaje);
            horarios.recargar();
            recargar();
            onReservada?.();
          }}
        />
      ) : null}
    </div>
  );
}
