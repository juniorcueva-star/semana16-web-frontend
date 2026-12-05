// Distribución del plano oficial (docs/plano.png).
// Los números son píxeles de la imagen: para mover algo, basta cambiar su caja.
// x, y = esquina superior izquierda.
const ESCALA = 1 / 40;
const CENTRO = { x: 279.5, y: 357 };

export const caja = ({ x, y, ancho, alto }) => ({
  posicion: [(x + ancho / 2 - CENTRO.x) * ESCALA, (y + alto / 2 - CENTRO.y) * ESCALA],
  ancho: ancho * ESCALA, // eje este-oeste
  fondo: alto * ESCALA, // eje norte-sur
});

export const TERRENO = caja({ x: 3, y: 7, ancho: 553, alto: 700 });

// Lugar de cada cancha, por deporte y en orden de id: 1.ª de fútbol = Grass A, 2.ª = Grass B.
const SITIOS = {
  FUTBOL: [
    caja({ x: 33, y: 38, ancho: 266, alto: 143 }),
    caja({ x: 40, y: 240, ancho: 180, alto: 366 }),
  ],
  BASQUET: [caja({ x: 336, y: 204, ancho: 182, alto: 279 })],
};

export const ZONAS = [
  { nombre: 'Lugar recreativo', ...caja({ x: 337, y: 25, ancho: 181, alto: 143 }) },
  { nombre: 'Escalera', escalones: true, ...caja({ x: 361, y: 534, ancho: 180, alto: 45 }) },
];

// Une cada cancha del backend con su lugar. Las que no tengan sitio quedan solo en la lista.
export function ubicar(canchas) {
  const usados = { FUTBOL: 0, BASQUET: 0 };
  return canchas.flatMap((cancha) => {
    const sitio = SITIOS[cancha.deporte]?.[usados[cancha.deporte]++];
    return sitio ? [{ cancha, sitio }] : [];
  });
}
