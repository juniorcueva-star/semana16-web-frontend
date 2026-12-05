'use client';

import dynamic from 'next/dynamic';
import { Component, useEffect, useState } from 'react';

// El 3D pesa: se descarga solo en el navegador y cuando hace falta.
const Plano3D = dynamic(() => import('./Plano3D'), {
  ssr: false,
  loading: () => <Mensaje>Preparando el plano 3D…</Mensaje>,
});

function Mensaje({ children }) {
  return <div className="text-niebla grid h-full place-items-center px-6 text-center text-sm">{children}</div>;
}

const SIN_3D = 'Este equipo no puede mostrar el plano 3D. Usa la lista de canchas.';

class SiFalla extends Component {
  state = { fallo: false };

  static getDerivedStateFromError() {
    return { fallo: true };
  }

  render() {
    return this.state.fallo ? <Mensaje>{SIN_3D}</Mensaje> : this.props.children;
  }
}

function hayWebGL() {
  try {
    return Boolean(document.createElement('canvas').getContext('webgl2'));
  } catch {
    return false;
  }
}

export default function VistaPlano({ canchas, seleccion, onSeleccionar }) {
  const [soporta, setSoporta] = useState(null);
  const [demostracion, setDemostracion] = useState(false);
  useEffect(() => setSoporta(hayWebGL()), []);

  return (
    <div className="tarjeta-cielo relative h-[28rem] overflow-hidden sm:h-[36rem] lg:h-[42rem]">
      {soporta === false ? <Mensaje>{SIN_3D}</Mensaje> : null}
      {soporta ? (
        <SiFalla>
          <Plano3D
            canchas={canchas}
            seleccion={seleccion}
            onSeleccionar={onSeleccionar}
            demostracion={demostracion}
          />
        </SiFalla>
      ) : null}
      {soporta ? (
        <>
          <button
            type="button"
            aria-pressed={demostracion}
            onClick={() => setDemostracion(!demostracion)}
            className="boton boton-perla absolute top-3 right-3"
          >
            {demostracion ? '■ Parar partido' : '▶ Ver partido'}
          </button>
          <p className="bg-noche/70 pointer-events-none absolute right-3 bottom-3 max-w-[60%] rounded-xl px-3 py-1 text-right text-xs">
            {demostracion
              ? 'Partido de muestra: no son reservas reales.'
              : 'Arrastra de lado para girar. Si hay jugadores, la cancha está ocupada.'}
          </p>
        </>
      ) : null}
      {seleccion ? (
        <button
          type="button"
          onClick={() => onSeleccionar(null)}
          className="boton boton-linea bg-noche/80 absolute bottom-3 left-3"
        >
          Ver todo
        </button>
      ) : null}
    </div>
  );
}
