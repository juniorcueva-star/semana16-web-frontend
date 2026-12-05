import { ahoraEnLima } from './fechas';

// Estado de la cancha en este momento (colores del plano).
export const ESTADOS_CANCHA = {
  libre: { texto: 'Libre ahora', color: '#3ecf7c' },
  reservada: { texto: 'Reservada', color: '#e5645c' },
  cerrada: { texto: 'Cerrado', color: '#8a918c' },
  cargando: { texto: 'Consultando…', color: '#d6b36a' },
};

export function estadoAhora(disponibilidad) {
  if (!disponibilidad) return 'cargando';
  if (!disponibilidad.cancha.activa) return 'cerrada';

  const { fecha, hora } = ahoraEnLima();
  if (disponibilidad.fecha !== fecha) return 'cargando';

  const bloque = disponibilidad.bloques.find((b) => Number(b.inicio.slice(0, 2)) === hora);
  if (bloque?.estado === 'LIBRE') return 'libre';
  if (bloque?.estado === 'RESERVADA') return 'reservada';
  return 'cerrada';
}

export const DEPORTES = { FUTBOL: 'Fútbol', BASQUET: 'Básquet' };
