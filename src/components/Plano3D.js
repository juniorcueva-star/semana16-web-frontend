'use client';

import { RoundedBox } from '@react-three/drei';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useMemo, useRef, useState } from 'react';
import { MathUtils, Vector3 } from 'three';
import CanchaBasquet from './CanchaBasquet';
import CanchaFutbol from './CanchaFutbol';
import Etiqueta3D from './Etiqueta3D';
import { TERRENO, ZONAS, ubicar } from '@/lib/distribucion';
import { ESTADOS_CANCHA, estadoAhora } from '@/lib/estados';

const FOV = 36;
const ELEVACION = MathUtils.degToRad(56);

// Distancia a la que una caja (ancho x fondo) entra completa en pantalla.
function distanciaPara(ancho, fondo, aspecto) {
  const tanV = Math.tan(MathUtils.degToRad(FOV) / 2);
  const tanH = tanV * aspecto;
  const adelante = new Vector3(0, -Math.sin(ELEVACION), -Math.cos(ELEVACION));
  const arriba = new Vector3(0, Math.cos(ELEVACION), -Math.sin(ELEVACION));
  let distancia = 0;

  for (const x of [-ancho / 2, ancho / 2]) {
    for (const z of [-fondo / 2, fondo / 2]) {
      const punto = new Vector3(x, 0.6, z);
      const profundidad = punto.dot(adelante);
      distancia = Math.max(
        distancia,
        Math.abs(x) / tanH - profundidad,
        Math.abs(punto.dot(arriba)) / tanV - profundidad,
      );
    }
  }
  return distancia;
}

// La cámara se acerca con suavidad a la cancha seleccionada.
function Camara({ enfoque }) {
  const { size } = useThree();
  const mirando = useRef(new Vector3());
  const iniciada = useRef(false);

  useFrame(({ camera }, delta) => {
    const aspecto = size.width / size.height;
    const objetivo = new Vector3(enfoque?.posicion[0] ?? 0, 0, enfoque?.posicion[1] ?? 0);
    // Al enfocar se deja margen para seguir viendo el entorno.
    const distancia = enfoque
      ? distanciaPara(enfoque.ancho * 1.45, enfoque.fondo * 1.35, aspecto)
      : distanciaPara(TERRENO.ancho * 1.03, TERRENO.fondo * 1.03, aspecto);
    const destino = new Vector3(
      objetivo.x,
      Math.sin(ELEVACION) * distancia,
      objetivo.z + Math.cos(ELEVACION) * distancia,
    );

    const t = iniciada.current ? 1 - Math.exp(-4 * delta) : 1;
    iniciada.current = true;
    camera.position.lerp(destino, t);
    mirando.current.lerp(objetivo, t);
    camera.lookAt(mirando.current);
  });

  return null;
}

function Cancha({ cancha, sitio, seleccionada, onSeleccionar }) {
  const grupo = useRef();
  const [encima, setEncima] = useState(false);
  const estado = estadoAhora(cancha.hoy);
  const { texto, color } = ESTADOS_CANCHA[estado];

  const vertical = sitio.fondo > sitio.ancho;
  const largo = vertical ? sitio.fondo : sitio.ancho;
  const ancho = vertical ? sitio.ancho : sitio.fondo;
  const Dibujo = cancha.deporte === 'BASQUET' ? CanchaBasquet : CanchaFutbol;
  const resaltada = encima || seleccionada;

  // Animación: la cancha se eleva al pasar el dedo o el mouse.
  useFrame((_, delta) => {
    const altura = seleccionada ? 0.5 : encima ? 0.32 : 0.1;
    grupo.current.position.y = MathUtils.damp(grupo.current.position.y, altura, 8, delta);
  });

  const cursor = (valor) => {
    document.body.style.cursor = valor;
  };

  return (
    <group position={[sitio.posicion[0], 0, sitio.posicion[1]]}>
      <group
        ref={grupo}
        position-y={0.1}
        onClick={(e) => {
          e.stopPropagation();
          onSeleccionar(cancha.id);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setEncima(true);
          cursor('pointer');
        }}
        onPointerOut={() => {
          setEncima(false);
          cursor('auto');
        }}
      >
        {/* Base con el color del estado actual */}
        <RoundedBox
          args={[sitio.ancho + 0.34, 0.1, sitio.fondo + 0.34]}
          radius={0.045}
          position={[0, -0.07, 0]}
        >
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={resaltada ? 0.9 : 0.4}
          />
        </RoundedBox>
        <group rotation-y={vertical ? Math.PI / 2 : 0}>
          <Dibujo largo={largo} ancho={ancho} apagada={estado === 'cerrada'} />
        </group>
        <Etiqueta3D
          position={[0, 1.2, 0]}
          titulo={cancha.nombre}
          detalle={texto}
          color={color}
          destacada={seleccionada}
        />
      </group>
    </group>
  );
}

function Zona({ zona }) {
  const [x, z] = zona.posicion;
  return (
    <group position={[x, 0, z]}>
      {zona.escalones ? (
        Array.from({ length: 6 }, (_, i) => (
          <mesh key={i} position={[-zona.ancho / 2 + (zona.ancho / 6) * (i + 0.5), 0.05 * (i + 1), 0]}>
            <boxGeometry args={[zona.ancho / 6, 0.1 * (i + 1), zona.fondo]} />
            <meshStandardMaterial color={i % 2 ? '#7d827f' : '#8d928f'} />
          </mesh>
        ))
      ) : (
        <mesh position={[0, 0.1, 0]}>
          <boxGeometry args={[zona.ancho, 0.2, zona.fondo]} />
          <meshStandardMaterial color="#6f746f" />
        </mesh>
      )}
      <Etiqueta3D position={[0, 0.8, 0]} titulo={zona.nombre} ancho={3.6} />
    </group>
  );
}

// Piso del recinto y muro perimetral.
function Terreno() {
  const { ancho, fondo } = TERRENO;
  const muro = 0.28;
  return (
    <group>
      <mesh position={[0, -0.15, 0]}>
        <boxGeometry args={[ancho, 0.2, fondo]} />
        <meshStandardMaterial color="#24352b" roughness={1} />
      </mesh>
      {[-1, 1].map((lado) => (
        <group key={lado}>
          <mesh position={[0, 0.1, (lado * (fondo - muro)) / 2]}>
            <boxGeometry args={[ancho, 0.35, muro]} />
            <meshStandardMaterial color="#0b0f0d" />
          </mesh>
          <mesh position={[(lado * (ancho - muro)) / 2, 0.1, 0]}>
            <boxGeometry args={[muro, 0.35, fondo]} />
            <meshStandardMaterial color="#0b0f0d" />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export default function Plano3D({ canchas, seleccion, onSeleccionar }) {
  const ubicadas = useMemo(() => ubicar(canchas), [canchas]);
  const enfoque = ubicadas.find((u) => u.cancha.id === seleccion)?.sitio;
  // En celular se baja la calidad para que vaya fluido.
  const movil = typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches;

  return (
    <Canvas
      aria-label="Plano en 3D de las canchas"
      dpr={movil ? [1, 1.25] : [1, 2]}
      gl={{ antialias: !movil, powerPreference: 'low-power' }}
      camera={{ fov: FOV, position: [0, 24, 16] }}
      // pan-y: deslizar el dedo sobre el plano sigue moviendo la página.
      style={{ touchAction: 'pan-y' }}
    >
      <ambientLight intensity={1.1} />
      <directionalLight position={[8, 16, 6]} intensity={1.8} color="#fff1d6" />
      <directionalLight position={[-10, 8, -8]} intensity={0.6} color="#9fc2ff" />
      <Camara enfoque={enfoque} />
      <Terreno />
      {ZONAS.map((zona) => (
        <Zona key={zona.nombre} zona={zona} />
      ))}
      {ubicadas.map(({ cancha, sitio }) => (
        <Cancha
          key={cancha.id}
          cancha={cancha}
          sitio={sitio}
          seleccionada={cancha.id === seleccion}
          onSeleccionar={onSeleccionar}
        />
      ))}
    </Canvas>
  );
}
