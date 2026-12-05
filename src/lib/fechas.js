const formato = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'America/Lima',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  hourCycle: 'h23',
});

// Fecha (YYYY-MM-DD) y hora actuales en Perú, aunque el celular tenga otra zona horaria.
export function ahoraEnLima() {
  const p = Object.fromEntries(formato.formatToParts(new Date()).map((x) => [x.type, x.value]));
  return { fecha: `${p.year}-${p.month}-${p.day}`, hora: Number(p.hour) };
}

export const hoyEnLima = () => ahoraEnLima().fecha;

export const fechaLarga = (fecha) =>
  new Intl.DateTimeFormat('es-PE', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  }).format(new Date(`${fecha}T00:00:00Z`));
