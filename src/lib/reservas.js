import { ahoraEnLima, aMinutos } from './fechas';

// En qué momento está una reserva respecto a la hora de Perú.
export function cuando(r) {
  const ahora = ahoraEnLima();
  const pasado = (hora) =>
    r.fecha < ahora.fecha || (r.fecha === ahora.fecha && aMinutos(hora) <= ahora.minutos);
  return { empezo: pasado(r.inicio), termino: pasado(r.fin) };
}

export function estadoDe(r) {
  if (r.estado === 'CANCELADA') return { clave: 'cancelada', texto: 'Cancelada' };
  const { empezo, termino } = cuando(r);
  if (termino) return { clave: 'completada', texto: 'Completada' };
  if (empezo) return { clave: 'proceso', texto: 'En proceso' };
  return { clave: 'pendiente', texto: 'Aún no empieza' };
}

// Cuentas para el resumen de un historial.
export function resumir(reservas) {
  const confirmadas = reservas.filter((r) => r.estado === 'CONFIRMADA');
  return {
    reservas: confirmadas.length,
    horas: confirmadas.reduce((total, r) => total + r.duracion, 0) / 60,
    canceladas: reservas.length - confirmadas.length,
    sinDevolver: reservas.filter((r) => r.balonEntregadoEn && !r.balonDevueltoEn).length,
  };
}
