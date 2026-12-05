'use client';

import { useEffect, useState } from 'react';
import { ahoraEnLima, aTextoHora } from '@/lib/fechas';

// Turnos de atención en minutos: mañana y tarde, con almuerzo cerrado.
const INICIO = 8 * 60;
const FIN = 18 * 60;
const abierto = (m) => (m >= INICIO && m < 12 * 60) || (m >= 13 * 60 && m < FIN);
const posicion = (m) => `${((m - INICIO) / (FIN - INICIO)) * 100}%`;

// Hora de Lima, calculada en el navegador (null hasta que la página carga).
function useMinutos() {
  const [minutos, setMinutos] = useState(null);

  useEffect(() => {
    const actualizar = () => setMinutos(ahoraEnLima().minutos);
    actualizar();
    const reloj = setInterval(actualizar, 15_000);
    return () => clearInterval(reloj);
  }, []);

  return minutos;
}

export function EstadoAhora() {
  const minutos = useMinutos();
  const si = minutos !== null && abierto(minutos);

  return (
    <p className="border-perla/30 bg-noche/70 inline-flex min-h-11 items-center gap-3 rounded-full border px-4 text-sm backdrop-blur">
      <span className="relative flex size-3">
        <span className={`absolute inline-flex size-full animate-ping rounded-full opacity-70 ${si ? 'bg-libre' : 'bg-reservada'}`} />
        <span className={`relative inline-flex size-3 rounded-full ${si ? 'bg-libre' : 'bg-reservada'}`} />
      </span>
      {minutos === null
        ? 'Consultando la hora…'
        : `${si ? 'Abierto ahora' : 'Cerrado ahora'} · ${aTextoHora(minutos)} en Lima`}
    </p>
  );
}

// Barra del día con una marca en la hora actual.
export function LineaDelDia() {
  const minutos = useMinutos();
  const visible = minutos !== null && minutos >= INICIO && minutos <= FIN;

  return (
    <div className="pt-8">
      <div className="relative">
        <div className="font-titulo flex h-16 overflow-hidden rounded-2xl text-center text-lg">
          <p className="bg-cesped grid basis-[40%] place-items-center text-white">Mañana</p>
          <p className="bg-reservada/25 text-niebla grid basis-[10%] place-items-center text-xs">Almuerzo</p>
          <p className="bg-cesped grid basis-[50%] place-items-center text-white">Tarde</p>
        </div>
        {visible ? (
          <div className="bg-lima absolute -top-2 -bottom-2 w-1 -translate-x-1/2 rounded-full" style={{ left: posicion(minutos) }}>
            <span className="bg-lima text-noche absolute -top-6 left-1/2 -translate-x-1/2 rounded-full px-2 text-xs font-semibold">
              Ahora
            </span>
          </div>
        ) : null}
      </div>
      <div className="text-niebla relative mt-3 h-5 text-xs tabular-nums">
        <span className="absolute left-0">08:00</span>
        <span className="absolute -translate-x-1/2" style={{ left: '40%' }}>12:00</span>
        <span className="absolute left-1/2">13:00</span>
        <span className="absolute right-0">18:00</span>
      </div>
    </div>
  );
}
