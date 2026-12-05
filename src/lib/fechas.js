const ZONA = 'America/Lima';

const formato = new Intl.DateTimeFormat('en-CA', {
  timeZone: ZONA,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

// Fecha (YYYY-MM-DD) y minuto del día en Perú, aunque el celular tenga otra zona horaria.
export function ahoraEnLima() {
  const p = Object.fromEntries(formato.formatToParts(new Date()).map((x) => [x.type, x.value]));
  return { fecha: `${p.year}-${p.month}-${p.day}`, minutos: Number(p.hour) * 60 + Number(p.minute) };
}

export const hoyEnLima = () => ahoraEnLima().fecha;

export function sumarDias(fecha, dias) {
  const dia = new Date(`${fecha}T00:00:00Z`);
  dia.setUTCDate(dia.getUTCDate() + dias);
  return dia.toISOString().slice(0, 10);
}

export const fechaLarga = (fecha) =>
  new Intl.DateTimeFormat('es-PE', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  }).format(new Date(`${fecha}T00:00:00Z`));

// Hora de Perú de un momento guardado (por ejemplo, cuándo se entregó el balón).
export const horaDe = (instante) =>
  new Intl.DateTimeFormat('es-PE', {
    timeZone: ZONA,
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).format(new Date(instante));

export const aMinutos = (texto) => {
  const [horas, minutos] = texto.split(':').map(Number);
  return horas * 60 + minutos;
};

export const aTextoHora = (minutos) =>
  [Math.floor(minutos / 60), minutos % 60].map((n) => String(n).padStart(2, '0')).join(':');
