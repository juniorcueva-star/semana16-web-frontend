import { DoubleSide } from 'three';
import { cesped, red, useTextura } from './texturas';

const ALTO = 0.75;
const FONDO = 0.4;
const PALO = 0.04;

function Palo({ posicion, largo, giro }) {
  return (
    <mesh position={posicion} rotation={giro} castShadow>
      <cylinderGeometry args={[PALO, PALO, largo, 10]} />
      <meshStandardMaterial color="#ffffff" roughness={0.3} />
    </mesh>
  );
}

function Malla({ textura, posicion, giro, medidas }) {
  return (
    <mesh position={posicion} rotation={giro}>
      <planeGeometry args={medidas} />
      <meshBasicMaterial map={textura} transparent opacity={0.75} side={DoubleSide} depthWrite={false} />
    </mesh>
  );
}

// "hacia" es el lado de la red: -1 o 1 sobre el eje X.
function Arco({ x, ancho, hacia }) {
  const frente = useTextura(() => red(14, 7), []);
  const costado = useTextura(() => red(4, 7), []);
  const techo = useTextura(() => red(14, 4), []);
  const atras = hacia * FONDO;

  return (
    <group position={[x, 0, 0]}>
      {[-ancho / 2, ancho / 2].map((z) => (
        <group key={z}>
          <Palo posicion={[0, ALTO / 2, z]} largo={ALTO} />
          <Palo posicion={[atras, ALTO / 2, z]} largo={ALTO} />
          <Palo posicion={[atras / 2, ALTO, z]} largo={FONDO} giro={[0, 0, Math.PI / 2]} />
          <Malla textura={costado} posicion={[atras / 2, ALTO / 2, z]} medidas={[FONDO, ALTO]} />
        </group>
      ))}
      <Palo posicion={[0, ALTO, 0]} largo={ancho} giro={[Math.PI / 2, 0, 0]} />
      <Palo posicion={[atras, ALTO, 0]} largo={ancho} giro={[Math.PI / 2, 0, 0]} />
      <Malla textura={frente} posicion={[atras, ALTO / 2, 0]} giro={[0, Math.PI / 2, 0]} medidas={[ancho, ALTO]} />
      <Malla textura={techo} posicion={[atras / 2, ALTO, 0]} giro={[-Math.PI / 2, 0, Math.PI / 2]} medidas={[ancho, FONDO]} />
    </group>
  );
}

function Banderin({ x, z }) {
  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, 0.25, 0]}>
        <cylinderGeometry args={[0.015, 0.015, 0.5, 6]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      <mesh position={[0.08, 0.44, 0]}>
        <boxGeometry args={[0.15, 0.1, 0.01]} />
        <meshStandardMaterial color="#c6f36b" emissive="#c6f36b" emissiveIntensity={0.35} />
      </mesh>
    </group>
  );
}

// El largo va en el eje X; para una cancha vertical se gira el grupo.
export default function CanchaFutbol({ largo, ancho, apagada }) {
  const piso = useTextura(() => cesped(largo, ancho, apagada), [largo, ancho, apagada]);
  const x = largo / 2 - 0.18;
  const z = ancho / 2 - 0.18;

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]} receiveShadow>
        <planeGeometry args={[largo, ancho]} />
        <meshStandardMaterial map={piso} roughness={0.95} />
      </mesh>

      <Arco x={-x - 0.02} ancho={ancho * 0.34} hacia={1} />
      <Arco x={x + 0.02} ancho={ancho * 0.34} hacia={-1} />

      {[-1, 1].flatMap((a) => [-1, 1].map((b) => <Banderin key={`${a}${b}`} x={a * x} z={b * z} />))}
    </group>
  );
}
