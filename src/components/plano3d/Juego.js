'use client';

import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import { pelotaBasquet, pelotaFutbol, useTextura } from './texturas';

const EQUIPOS = ['#ffffff', '#c6f36b'];
const PIEL = ['#c98e68', '#8d5a3c', '#e3ad85'];

// Muñequito sencillo: piernas, camiseta y cabeza.
function Jugador({ referencia, equipo, piel }) {
  return (
    <group ref={referencia} scale={1.4}>
      {[-0.06, 0.06].map((z) => (
        <mesh key={z} name="pierna" position={[0, 0.13, z]} castShadow>
          <cylinderGeometry args={[0.035, 0.035, 0.24, 6]} />
          <meshStandardMaterial color="#10231a" />
        </mesh>
      ))}
      <mesh position={[0, 0.39, 0]} castShadow>
        <capsuleGeometry args={[0.11, 0.16, 4, 10]} />
        <meshStandardMaterial color={equipo} />
      </mesh>
      <mesh position={[0, 0.65, 0]} castShadow>
        <sphereGeometry args={[0.085, 12, 10]} />
        <meshStandardMaterial color={piel} />
      </mesh>
    </group>
  );
}

// Por dónde anda cada cosa en el instante "t".
const ruta = (t, i, largo, ancho) => {
  const lado = i % 2 ? 1 : -1;
  const fila = Math.floor(i / 2) - 1;
  return [
    lado * largo * 0.17 + Math.sin(t * (0.55 + i * 0.06) + i * 2.1) * largo * 0.2,
    fila * ancho * 0.26 + Math.cos(t * (0.7 + i * 0.05) + i * 1.3) * ancho * 0.13,
  ];
};
const rutaPelota = (t, largo, ancho) => [Math.sin(t * 0.9) * largo * 0.32, Math.sin(t * 1.7) * ancho * 0.27];

// Pelota de la cancha. Con "jugando" además corren los jugadores.
export default function Juego({ largo, ancho, basquet, jugando, saltando, quieto }) {
  const piel = useTextura(() => (basquet ? pelotaBasquet() : pelotaFutbol()), [basquet]);
  const pelota = useRef();
  const jugadores = useRef([]);
  const cuantos = basquet ? 4 : 6;
  const indices = useMemo(() => Array.from({ length: cuantos }, (_, i) => i), [cuantos]);
  const radio = basquet ? 0.18 : 0.16;

  useFrame(({ clock }) => {
    const t = quieto ? 1 : clock.elapsedTime;
    const bola = pelota.current;

    if (jugando) {
      const [x, z] = rutaPelota(t, largo, ancho);
      const bote = basquet ? Math.abs(Math.sin(t * 6)) * 0.55 : Math.abs(Math.sin(t * 3.1)) * 0.1;
      bola.position.set(x, radio + bote, z);
      bola.rotation.set(t * 4, 0, t * 5);
    } else {
      // Sin partido: espera en el centro (si la cancha está libre, da botes suaves).
      const bote = saltando && !quieto ? Math.abs(Math.sin(t * 2.4)) * 0.35 : 0;
      bola.position.set(0, radio + bote, 0);
      bola.rotation.y = saltando ? t : 0;
    }

    jugadores.current.forEach((grupo, i) => {
      if (!grupo) return;
      const [x, z] = ruta(t, i, largo, ancho);
      const [x2, z2] = ruta(t + 0.05, i, largo, ancho);
      grupo.position.set(x, Math.abs(Math.sin(t * 7 + i)) * 0.04, z);
      grupo.rotation.y = Math.atan2(-(z2 - z), x2 - x);
      grupo.children[0].rotation.z = Math.sin(t * 9 + i) * 0.5;
      grupo.children[1].rotation.z = -Math.sin(t * 9 + i) * 0.5;
    });
  });

  return (
    <group>
      <mesh ref={pelota} position={[0, radio, 0]} castShadow>
        <sphereGeometry args={[radio, 20, 16]} />
        <meshStandardMaterial map={piel} roughness={0.5} />
      </mesh>
      {jugando
        ? indices.map((i) => (
            <Jugador
              key={i}
              referencia={(g) => {
                jugadores.current[i] = g;
              }}
              equipo={EQUIPOS[i % 2]}
              piel={PIEL[i % PIEL.length]}
            />
          ))
        : null}
    </group>
  );
}
