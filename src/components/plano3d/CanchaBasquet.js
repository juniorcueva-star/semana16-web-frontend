import { DoubleSide } from 'three';
import { maderaBasquet, useTextura } from './texturas';

const BLANCO = '#ffffff';

// Barra blanca (marco del tablero).
function Barra({ posicion, medidas, color = BLANCO }) {
  return (
    <mesh position={posicion}>
      <boxGeometry args={medidas} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}

// "hacia" apunta al centro de la cancha: -1 o 1 sobre el eje X.
function Aro({ x, hacia }) {
  return (
    <group position={[x, 0, 0]}>
      <mesh position={[0, 0.7, 0]} castShadow>
        <cylinderGeometry args={[0.06, 0.08, 1.4, 10]} />
        <meshStandardMaterial color="#d7dde0" metalness={0.6} roughness={0.35} />
      </mesh>
      <Barra posicion={[0, 0.2, 0]} medidas={[0.24, 0.4, 0.3]} color="#0f7a5a" />
      <Barra posicion={[hacia * 0.16, 1.35, 0]} medidas={[0.34, 0.06, 0.08]} color="#d7dde0" />

      {/* Tablero de vidrio con marco */}
      <group position={[hacia * 0.34, 1.42, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.03, 0.62, 1.02]} />
          <meshStandardMaterial color="#dff3ff" transparent opacity={0.4} roughness={0.1} />
        </mesh>
        {[-0.31, 0.31].map((y) => (
          <Barra key={y} posicion={[0, y, 0]} medidas={[0.05, 0.04, 1.06]} />
        ))}
        {[-0.51, 0.51].map((z) => (
          <Barra key={z} posicion={[0, 0, z]} medidas={[0.05, 0.66, 0.04]} />
        ))}
        {[-0.18, 0.04].map((y) => (
          <Barra key={y} posicion={[hacia * 0.025, y, 0]} medidas={[0.01, 0.025, 0.34]} color="#e5533c" />
        ))}
        {[-0.17, 0.17].map((z) => (
          <Barra key={z} posicion={[hacia * 0.025, -0.07, z]} medidas={[0.01, 0.24, 0.025]} color="#e5533c" />
        ))}
      </group>

      {/* Aro y red */}
      <group position={[hacia * 0.57, 1.24, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
          <torusGeometry args={[0.19, 0.026, 8, 28]} />
          <meshStandardMaterial color="#ff7a1f" emissive="#ff7a1f" emissiveIntensity={0.25} />
        </mesh>
        <mesh position={[0, -0.15, 0]}>
          <cylinderGeometry args={[0.18, 0.11, 0.3, 14, 4, true]} />
          <meshBasicMaterial color={BLANCO} wireframe side={DoubleSide} />
        </mesh>
      </group>
    </group>
  );
}

export default function CanchaBasquet({ largo, ancho, apagada }) {
  const piso = useTextura(() => maderaBasquet(largo, ancho, apagada), [largo, ancho, apagada]);

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]} receiveShadow>
        <planeGeometry args={[largo, ancho]} />
        <meshStandardMaterial map={piso} roughness={0.45} />
      </mesh>
      <Aro x={-(largo / 2 - 0.12)} hacia={1} />
      <Aro x={largo / 2 - 0.12} hacia={-1} />
    </group>
  );
}
