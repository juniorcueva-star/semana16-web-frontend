import { ahoraEnLima, aMinutos } from './fechas';

// Estado de la cancha en este momento (colores del plano).
export const ESTADOS_CANCHA = {
  libre: { texto: 'Libre ahora', color: '#4ee08a' },
  reservada: { texto: 'Reservada', color: '#ff7a6b' },
  cerrada: { texto: 'Cerrado ahora', color: '#94a49a' },
  cargando: { texto: 'Consultando…', color: '#c6f36b' },
};

export function estadoAhora(disponibilidad) {
  if (!disponibilidad) return 'cargando';
  if (!disponibilidad.cancha.activa) return 'cerrada';

  const { fecha, minutos } = ahoraEnLima();
  if (disponibilidad.fecha !== fecha) return 'cargando';

  const bloque = disponibilidad.bloques.find(
    (b) => aMinutos(b.inicio) <= minutos && minutos < aMinutos(b.fin),
  );
  if (bloque?.estado === 'LIBRE') return 'libre';
  if (bloque?.estado === 'RESERVADA') return 'reservada';
  return 'cerrada';
}

export const DEPORTES = { FUTBOL: 'Fútbol', BASQUET: 'Básquet' };
