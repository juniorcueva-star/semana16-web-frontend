'use client';

// Todo lo que rodea a las canchas: piso, reja, reflectores, árboles, gradería y zonas del plano.
import { AdditiveBlending, DoubleSide } from 'three';
import { brillo, red, useTextura } from './texturas';
import Etiqueta3D from '../Etiqueta3D';
import { TERRENO, ZONAS, caja } from '@/lib/distribucion';

const ALTO_REJA = 0.55;

function Caja({ posicion, medidas, color, sombra = true }) {
  return (
    <mesh position={posicion} castShadow={sombra} receiveShadow>
      <boxGeometry args={medidas} />
      <meshStandardMaterial color={color} roughness={0.8} />
    </mesh>
  );
}

function Reja({ posicion, giro, largo }) {
  const malla = useTextura(() => red(Math.round(largo * 6), 3), [largo]);
  const postes = Math.round(largo / 1.4);

  return (
    <group position={posicion} rotation-y={giro}>
      <mesh position={[0, ALTO_REJA / 2, 0]}>
        <planeGeometry args={[largo, ALTO_REJA]} />
        <meshBasicMaterial map={malla} transparent opacity={0.35} side={DoubleSide} depthWrite={false} />
      </mesh>
      <Caja posicion={[0, ALTO_REJA, 0]} medidas={[largo, 0.04, 0.04]} color="#ffffff" sombra={false} />
      {Array.from({ length: postes + 1 }, (_, i) => (
        <Caja
          key={i}
          posicion={[-largo / 2 + (largo / postes) * i, ALTO_REJA / 2, 0]}
          medidas={[0.07, ALTO_REJA + 0.06, 0.07]}
          color="#ffffff"
        />
      ))}
    </group>
  );
}

function Reflector({ x, z }) {
  const luz = useTextura(brillo, []);
  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, 1.4, 0]} castShadow>
        <cylinderGeometry args={[0.045, 0.07, 2.8, 8]} />
        <meshStandardMaterial color="#cfd8dc" metalness={0.5} roughness={0.4} />
      </mesh>
      <mesh position={[0, 2.85, 0]}>
        <boxGeometry args={[0.45, 0.18, 0.22]} />
        <meshStandardMaterial color="#ffffff" emissive="#fff6d8" emissiveIntensity={2} />
      </mesh>
      <sprite position={[0, 2.85, 0]} scale={[2.2, 2.2, 1]} raycast={() => null}>
        <spriteMaterial map={luz} transparent depthWrite={false} blending={AdditiveBlending} />
      </sprite>
    </group>
  );
}

function Arbol({ x, z, escala }) {
  return (
    <group position={[x, 0, z]} scale={escala}>
      <mesh position={[0, 0.35, 0]}>
        <cylinderGeometry args={[0.1, 0.14, 0.7, 7]} />
        <meshStandardMaterial color="#6d4c33" />
      </mesh>
      {[
        [0, 1.05, 0, 0.55, '#1f7a45'],
        [0.28, 0.85, 0.15, 0.38, '#2a9155'],
        [-0.25, 0.9, -0.12, 0.4, '#17683a'],
      ].map(([px, py, pz, r, color]) => (
        <mesh key={color} position={[px, py, pz]} castShadow>
          <icosahedronGeometry args={[r, 1]} />
          <meshStandardMaterial color={color} flatShading />
        </mesh>
      ))}
    </group>
  );
}

// Árboles repartidos fuera de la reja, a los dos lados y al fondo.
const ARBOLES = [-1, 1].flatMap((lado) =>
  Array.from({ length: 9 }, (_, i) => ({
    x: lado * (TERRENO.ancho / 2 + (lado < 0 ? 3.1 : 1.4) + (i % 3) * 0.75),
    z: -TERRENO.fondo / 2 + i * (TERRENO.fondo / 8),
    escala: 0.85 + ((i * 7) % 5) * 0.1,
  })),
).concat(
  Array.from({ length: 8 }, (_, i) => ({
    x: -TERRENO.ancho / 2 + i * (TERRENO.ancho / 7),
    z: -TERRENO.fondo / 2 - 1.3 - (i % 2) * 0.6,
    escala: 0.9 + (i % 3) * 0.12,
  })),
);

// Gradería del lado izquierdo, con asientos blancos y lima.
function Graderia() {
  const x = -TERRENO.ancho / 2 - 0.8;
  return (
    <group>
      {[0, 1, 2].map((fila) => (
        <group key={fila}>
          <Caja posicion={[x - fila * 0.5, 0.1 + fila * 0.12, 0]} medidas={[0.5, 0.2 + fila * 0.24, 8]} color="#e8ece9" />
          {Array.from({ length: 16 }, (_, i) => (
            <Caja
              key={i}
              posicion={[x - fila * 0.5, 0.27 + fila * 0.24, -3.75 + i * 0.5]}
              medidas={[0.26, 0.1, 0.32]}
              color={(i + fila) % 2 ? '#c6f36b' : '#0f7a5a'}
              sombra={false}
            />
          ))}
        </group>
      ))}
    </group>
  );
}

function Sombrilla({ x, z, color }) {
  return (
    <group position={[x, 0, z]}>
      <Caja posicion={[0, 0.42, 0]} medidas={[0.05, 0.6, 0.05]} color="#ffffff" />
      <mesh position={[0, 0.8, 0]} castShadow>
        <coneGeometry args={[0.48, 0.24, 10]} />
        <meshStandardMaterial color={color} flatShading />
      </mesh>
      <mesh position={[0, 0.34, 0]}>
        <cylinderGeometry args={[0.26, 0.26, 0.04, 14]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      {[-0.4, 0.4].map((dx) => (
        <Caja key={dx} posicion={[dx, 0.2, 0]} medidas={[0.16, 0.16, 0.45]} color="#8a5a36" />
      ))}
    </group>
  );
}

function Recreativo({ zona }) {
  const [x, z] = zona.posicion;
  return (
    <group position={[x, 0, z]}>
      <Caja posicion={[0, 0.04, 0]} medidas={[zona.ancho, 0.08, zona.fondo]} color="#c99d6b" />
      <Sombrilla x={-1.25} z={-0.7} color="#ffffff" />
      <Sombrilla x={1.2} z={-0.4} color="#c6f36b" />
      <Sombrilla x={-0.1} z={0.85} color="#ffffff" />
      <Etiqueta3D position={[0, 1.35, 0]} titulo={zona.nombre} ancho={3.4} />
    </group>
  );
}

function Escalera({ zona }) {
  const [x, z] = zona.posicion;
  const pasos = 7;
  const paso = zona.ancho / pasos;
  return (
    <group position={[x, 0, z]}>
      {Array.from({ length: pasos }, (_, i) => (
        <Caja
          key={i}
          posicion={[-zona.ancho / 2 + paso * (i + 0.5), 0.05 * (i + 1), 0]}
          medidas={[paso, 0.1 * (i + 1), zona.fondo]}
          color={i % 2 ? '#dfe4e1' : '#c8cfcb'}
        />
      ))}
      <Etiqueta3D position={[0, 1.25, 0]} titulo={zona.nombre} ancho={2.8} />
    </group>
  );
}

// Veredas claras entre las canchas (en píxeles del plano, como en distribucion.js).
const VEREDAS = [
  caja({ x: 18, y: 199, ancho: 296, alto: 22 }),
  caja({ x: 262, y: 199, ancho: 52, alto: 470 }),
  caja({ x: 18, y: 640, ancho: 523, alto: 30 }),
];
const BANCAS = [300, 400, 500].map((y) => caja({ x: 232, y, ancho: 14, alto: 44 }));
const ARBUSTOS = [60, 130, 200, 400, 470].map((x) => caja({ x, y: 680, ancho: 16, alto: 16 }));

function Veredas() {
  return (
    <group>
      {VEREDAS.map(({ posicion: [x, z], ancho, fondo }) => (
        <Caja key={`${x}-${z}`} posicion={[x, -0.02, z]} medidas={[ancho, 0.03, fondo]} color="#e9e6da" sombra={false} />
      ))}
      {BANCAS.map(({ posicion: [x, z], ancho, fondo }) => (
        <group key={z} position={[x, 0, z]}>
          <Caja posicion={[0, 0.14, 0]} medidas={[ancho, 0.07, fondo]} color="#ffffff" />
          <Caja posicion={[-ancho / 2, 0.27, 0]} medidas={[0.06, 0.2, fondo]} color="#c6f36b" />
        </group>
      ))}
      {ARBUSTOS.map(({ posicion: [x, z] }) => (
        <group key={x} position={[x, 0, z]}>
          <Caja posicion={[0, 0.1, 0]} medidas={[0.34, 0.2, 0.34]} color="#ffffff" />
          <mesh position={[0, 0.34, 0]} castShadow>
            <icosahedronGeometry args={[0.22, 1]} />
            <meshStandardMaterial color="#2a9155" flatShading />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export default function Entorno() {
  const { ancho, fondo } = TERRENO;
  const x = ancho / 2 - 0.06;
  const z = fondo / 2 - 0.06;

  return (
    <group>
      {/* Césped de los alrededores y losa del recinto */}
      <mesh position={[0, -0.27, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[24, 48]} />
        <meshStandardMaterial color="#14583a" roughness={1} />
      </mesh>
      <Caja posicion={[0, -0.15, 0]} medidas={[ancho + 0.5, 0.2, fondo + 0.5]} color="#e9ede8" sombra={false} />
      <Caja posicion={[0, -0.08, 0]} medidas={[ancho - 0.1, 0.1, fondo - 0.1]} color="#3d6b55" sombra={false} />

      <Reja posicion={[0, 0, -z]} giro={0} largo={ancho} />
      <Reja posicion={[0, 0, z]} giro={0} largo={ancho} />
      <Reja posicion={[-x, 0, 0]} giro={Math.PI / 2} largo={fondo} />
      <Reja posicion={[x, 0, 0]} giro={Math.PI / 2} largo={fondo} />

      {[-1, 1].flatMap((a) =>
        [-1, 0, 1].map((b) => <Reflector key={`${a}${b}`} x={a * x} z={b * (z - 0.2)} />),
      )}
      {ARBOLES.map((arbol) => (
        <Arbol key={`${arbol.x}-${arbol.z}`} {...arbol} />
      ))}
      <Graderia />
      <Veredas />

      {ZONAS.map((zona) =>
        zona.escalones ? <Escalera key={zona.nombre} zona={zona} /> : <Recreativo key={zona.nombre} zona={zona} />,
      )}
    </group>
  );
}
