'use client';

import { RoundedBox, Sparkles } from '@react-three/drei';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useMemo, useRef, useState } from 'react';
import { MathUtils, Vector3 } from 'three';
import Etiqueta3D from './Etiqueta3D';
import CanchaBasquet from './plano3d/CanchaBasquet';
import CanchaFutbol from './plano3d/CanchaFutbol';
import Entorno from './plano3d/Entorno';
import Juego from './plano3d/Juego';
import { TERRENO, ubicar } from '@/lib/distribucion';
import { ESTADOS_CANCHA, estadoAhora } from '@/lib/estados';

const FOV = 36;
const ELEVACION = MathUtils.degToRad(50);
const GIRO_MAXIMO = 1.2;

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

// La cámara se acerca con suavidad a la cancha elegida y se puede girar arrastrando.
function Camara({ enfoque, giro, quieto }) {
  const { size } = useThree();
  const mirando = useRef(new Vector3());
  const iniciada = useRef(false);

  useFrame(({ camera, clock }, delta) => {
    const aspecto = size.width / size.height;
    const objetivo = new Vector3(enfoque?.posicion[0] ?? 0, 0, enfoque?.posicion[1] ?? 0);
    // Al enfocar se deja margen para seguir viendo el entorno.
    const distancia = enfoque
      ? distanciaPara(enfoque.ancho * 1.45, enfoque.fondo * 1.3, aspecto)
      : distanciaPara(TERRENO.ancho * 1.04, TERRENO.fondo * 1.02, aspecto);
    // Un vaivén lento para que el plano se sienta vivo.
    const vaiven = quieto || enfoque ? 0 : Math.sin(clock.elapsedTime * 0.18) * 0.12;
    const angulo = giro.current + vaiven;
    const lejos = Math.cos(ELEVACION) * distancia;
    const destino = new Vector3(
      objetivo.x + Math.sin(angulo) * lejos,
      Math.sin(ELEVACION) * distancia,
      objetivo.z + Math.cos(angulo) * lejos,
    );

    const t = iniciada.current ? 1 - Math.exp(-4 * delta) : 1;
    iniciada.current = true;
    camera.position.lerp(destino, t);
    mirando.current.lerp(objetivo, t);
    camera.lookAt(mirando.current);
  });

  return null;
}

function Cancha({ cancha, sitio, seleccionada, onSeleccionar, demostracion, quieto }) {
  const grupo = useRef();
  const [encima, setEncima] = useState(false);
  const estado = estadoAhora(cancha.hoy);
  const { texto, color } = ESTADOS_CANCHA[estado];

  const vertical = sitio.fondo > sitio.ancho;
  const largo = vertical ? sitio.fondo : sitio.ancho;
  const ancho = vertical ? sitio.ancho : sitio.fondo;
  const basquet = cancha.deporte === 'BASQUET';
  const Dibujo = basquet ? CanchaBasquet : CanchaFutbol;
  const resaltada = encima || seleccionada;

  // Animación: la cancha se eleva al pasar el dedo o el mouse.
  useFrame((_, delta) => {
    const altura = seleccionada ? 0.45 : encima ? 0.3 : 0.1;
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
          // Si fue un arrastre para girar, no cuenta como toque.
          if (e.delta < 6) onSeleccionar(cancha.id);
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
        {/* Borde con el color del estado actual */}
        <RoundedBox
          args={[sitio.ancho + 0.36, 0.1, sitio.fondo + 0.36]}
          radius={0.045}
          position={[0, -0.055, 0]}
        >
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={resaltada ? 1 : 0.5}
          />
        </RoundedBox>
        <group rotation-y={vertical ? Math.PI / 2 : 0}>
          <Dibujo largo={largo} ancho={ancho} apagada={estado === 'cerrada' && !demostracion} />
          <Juego
            largo={largo}
            ancho={ancho}
            basquet={basquet}
            jugando={demostracion || estado === 'reservada'}
            saltando={estado === 'libre'}
            quieto={quieto}
          />
        </group>
        <Etiqueta3D
          position={[0, 2, 0]}
          titulo={cancha.nombre}
          detalle={texto}
          color={color}
          destacada={seleccionada}
          ancho={3.3}
        />
      </group>
    </group>
  );
}

export default function Plano3D({ canchas, seleccion, onSeleccionar, demostracion }) {
  const ubicadas = useMemo(() => ubicar(canchas), [canchas]);
  const enfoque = ubicadas.find((u) => u.cancha.id === seleccion)?.sitio;
  // En celular se baja la calidad para que vaya fluido.
  const movil = typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches;
  const quieto =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const giro = useRef(0);
  const arrastre = useRef(null);

  return (
    <Canvas
      aria-label="Plano en 3D de las canchas"
      shadows={!movil}
      dpr={movil ? [1, 1.25] : [1, 2]}
      gl={{ antialias: !movil }}
      camera={{ fov: FOV, position: [0, 24, 16] }}
      // pan-y: deslizar hacia arriba mueve la página; de lado, gira el plano.
      style={{ touchAction: 'pan-y', cursor: 'grab' }}
      onPointerDown={(e) => {
        arrastre.current = e.clientX;
      }}
      onPointerMove={(e) => {
        if (arrastre.current === null || !e.buttons) return;
        const avance = (e.clientX - arrastre.current) * 0.006;
        giro.current = MathUtils.clamp(giro.current - avance, -GIRO_MAXIMO, GIRO_MAXIMO);
        arrastre.current = e.clientX;
      }}
      onPointerUp={() => {
        arrastre.current = null;
      }}
    >
      <hemisphereLight args={['#eaf4ff', '#2f6b48', 1.5]} />
      <directionalLight
        position={[9, 18, 8]}
        intensity={1.9}
        color="#fff6e4"
        castShadow={!movil}
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-12}
        shadow-camera-right={12}
        shadow-camera-top={12}
        shadow-camera-bottom={-12}
        shadow-bias={-0.0004}
      />
      <directionalLight position={[-10, 8, -8]} intensity={0.5} color="#a9c8ff" />
      <Camara enfoque={enfoque} giro={giro} quieto={quieto} />
      <Entorno />
      {quieto ? null : (
        <Sparkles count={movil ? 30 : 80} scale={[16, 4, 20]} position={[0, 2.5, 0]} size={3} speed={0.3} color="#fffbe0" />
      )}
      {ubicadas.map(({ cancha, sitio }) => (
        <Cancha
          key={cancha.id}
          cancha={cancha}
          sitio={sitio}
          seleccionada={cancha.id === seleccion}
          onSeleccionar={onSeleccionar}
          demostracion={demostracion}
          quieto={quieto}
        />
      ))}
    </Canvas>
  );
}
