import Linea from './Linea';

const GROSOR = 0.06;

function Arco({ x, ancho, hacia }) {
  const alto = 0.7;
  return (
    <group position={[x, 0, 0]}>
      {[-ancho / 2, ancho / 2].map((z) => (
        <mesh key={z} position={[0, alto / 2, z]}>
          <cylinderGeometry args={[0.04, 0.04, alto, 8]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
      ))}
      <mesh position={[0, alto, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.04, 0.04, ancho, 8]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      {/* Red */}
      <mesh position={[hacia * 0.2, alto / 2, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[ancho, alto, 12, 6]} />
        <meshBasicMaterial color="#dfe6df" wireframe transparent opacity={0.45} />
      </mesh>
    </group>
  );
}

// El largo va en el eje X; para una cancha vertical se gira el grupo.
export default function CanchaFutbol({ largo, ancho, apagada }) {
  const franjas = 10;
  const paso = largo / franjas;
  const verdes = apagada ? ['#3f6650', '#385c48'] : ['#12904e', '#0c7f43'];

  return (
    <group>
      {Array.from({ length: franjas }, (_, i) => (
        <mesh key={i} position={[-largo / 2 + paso * (i + 0.5), 0, 0]}>
          <boxGeometry args={[paso, 0.02, ancho]} />
          <meshStandardMaterial color={verdes[i % 2]} roughness={1} />
        </mesh>
      ))}

      <Linea z={-ancho / 2 + 0.15} largoX={largo - 0.3} largoZ={GROSOR} />
      <Linea z={ancho / 2 - 0.15} largoX={largo - 0.3} largoZ={GROSOR} />
      <Linea x={-largo / 2 + 0.15} largoX={GROSOR} largoZ={ancho - 0.3} />
      <Linea x={largo / 2 - 0.15} largoX={GROSOR} largoZ={ancho - 0.3} />
      <Linea largoX={GROSOR} largoZ={ancho - 0.3} />
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[ancho * 0.14, ancho * 0.14 + GROSOR, 40]} />
        <meshStandardMaterial color="#f4f1e8" />
      </mesh>

      <Arco x={-largo / 2 + 0.2} ancho={ancho * 0.4} hacia={-1} />
      <Arco x={largo / 2 - 0.2} ancho={ancho * 0.4} hacia={1} />
    </group>
  );
}
