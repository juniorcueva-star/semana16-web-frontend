// Línea pintada en el piso (o barra delgada).
export default function Linea({ x = 0, z = 0, largoX, largoZ, y = 0.012, color = '#f4f1e8' }) {
  return (
    <mesh position={[x, y, z]}>
      <boxGeometry args={[largoX, 0.012, largoZ]} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}
