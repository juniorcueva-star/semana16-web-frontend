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
  useEffect(() => setSoporta(hayWebGL()), []);

  return (
    <div className="tarjeta relative h-[26rem] overflow-hidden sm:h-[34rem] lg:h-[38rem]">
      {soporta === false ? <Mensaje>{SIN_3D}</Mensaje> : null}
      {soporta ? (
        <SiFalla>
          <Plano3D canchas={canchas} seleccion={seleccion} onSeleccionar={onSeleccionar} />
        </SiFalla>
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
