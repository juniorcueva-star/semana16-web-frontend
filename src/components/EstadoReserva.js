import { estadoDe } from '@/lib/reservas';

// Un dibujo y un color por cada momento de la reserva (se entiende sin leer).
const ESTILOS = {
  completada: { fondo: 'bg-[#12804a] text-white', dibujo: 'M7 12.5l3.2 3.2L17 9' },
  proceso: { fondo: 'bg-[#c6f36b] text-[#04140e]', dibujo: 'M9.5 7.5v9l7-4.5z' },
  pendiente: { fondo: 'bg-[#1d5fd1] text-white', dibujo: 'M12 7v5.2l3.4 2' },
  cancelada: { fondo: 'bg-[#c0392b] text-white', dibujo: 'M8.5 8.5l7 7M15.5 8.5l-7 7' },
};

export default function EstadoReserva({ reserva }) {
  const { clave, texto } = estadoDe(reserva);
  const { fondo, dibujo } = ESTILOS[clave];

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full py-1 pr-3 pl-1.5 text-xs font-semibold whitespace-nowrap ${fondo}`}>
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className={`size-5 ${clave === 'proceso' ? 'animate-pulse' : ''}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <path d={dibujo} />
      </svg>
      {texto}
    </span>
  );
}
