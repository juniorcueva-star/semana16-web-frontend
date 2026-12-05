import { aMinutos, aTextoHora } from './fechas';

export const DURACIONES = [
  { minutos: 30, texto: 'Media hora' },
  { minutos: 60, texto: '1 hora' },
  { minutos: 90, texto: '1 hora y media' },
  { minutos: 120, texto: '2 horas' },
];

export const textoDuracion = (minutos) =>
  DURACIONES.find((d) => d.minutos === minutos)?.texto ?? `${minutos} min`;

// Duraciones que caben desde esa hora: solo cuentan las medias horas libres y seguidas.
export function duracionesPosibles(bloques, inicio) {
  const desde = bloques.findIndex((b) => b.inicio === inicio);
  if (desde === -1) return [];
  const siguientes = bloques.slice(desde);
  const corte = siguientes.findIndex((b) => b.estado !== 'LIBRE');
  const libres = (corte === -1 ? siguientes.length : corte) * 30;

  return DURACIONES.filter((d) => d.minutos <= libres).map((d) => ({
    ...d,
    fin: aTextoHora(aMinutos(inicio) + d.minutos),
  }));
}

export const nombreCiclo = (ciclo) => ['I', 'II', 'III', 'IV', 'V', 'VI'][ciclo - 1] ?? ciclo;
