import Linea from './Linea';

const GROSOR = 0.06;

function Tablero({ x, hacia }) {
  return (
    <group position={[x, 0, 0]}>
      <mesh position={[0, 0.55, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 1.1, 8]} />
        <meshStandardMaterial color="#c9ccc9" />
      </mesh>
      <mesh position={[hacia * 0.15, 1.15, 0]}>
        <boxGeometry args={[0.07, 0.55, 0.95]} />
        <meshStandardMaterial color="#f4f1e8" />
      </mesh>
      <mesh position={[hacia * 0.36, 0.98, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.17, 0.025, 8, 24]} />
        <meshStandardMaterial color="#ef7d2d" />
      </mesh>
    </group>
  );
}

export default function CanchaBasquet({ largo, ancho, apagada }) {
  const piso = apagada ? '#7f5c48' : '#a9633a';
  const zona = apagada ? '#6a4b3b' : '#8c4a2a';
  const radio = ancho * 0.16;

  return (
    <group>
      <mesh>
        <boxGeometry args={[largo, 0.02, ancho]} />
        <meshStandardMaterial color={piso} roughness={0.6} />
      </mesh>

      <Linea z={-ancho / 2 + 0.15} largoX={largo - 0.3} largoZ={GROSOR} />
      <Linea z={ancho / 2 - 0.15} largoX={largo - 0.3} largoZ={GROSOR} />
      <Linea x={-largo / 2 + 0.15} largoX={GROSOR} largoZ={ancho - 0.3} />
      <Linea x={largo / 2 - 0.15} largoX={GROSOR} largoZ={ancho - 0.3} />
      <Linea largoX={GROSOR} largoZ={ancho - 0.3} />
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[radio, radio + GROSOR, 40]} />
        <meshStandardMaterial color="#f4f1e8" />
      </mesh>

      {[-1, 1].map((lado) => (
        <group key={lado}>
          <Linea
            x={lado * (largo / 2 - 0.9)}
            y={0.008}
            largoX={1.5}
            largoZ={ancho * 0.4}
            color={zona}
          />
          <Tablero x={lado * (largo / 2 - 0.2)} hacia={-lado} />
        </group>
      ))}
    </group>
  );
}
