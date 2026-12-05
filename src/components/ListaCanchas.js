import { DEPORTES, ESTADOS_CANCHA, estadoAhora } from '@/lib/estados';

// Alternativa accesible al plano 3D (también si el equipo no soporta 3D).
export default function ListaCanchas({ canchas, seleccion, onSeleccionar }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-3">
      {canchas.map((cancha) => {
        const estado = ESTADOS_CANCHA[estadoAhora(cancha.hoy)];
        const activa = cancha.id === seleccion;
        return (
          <li key={cancha.id}>
            <button
              type="button"
              aria-pressed={activa}
              onClick={() => onSeleccionar(cancha.id)}
              className={`tarjeta flex min-h-11 w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors ${
                activa ? 'border-lima' : 'hover:border-lima/50'
              }`}
            >
              <span>
                <span className="font-titulo block text-lg">{cancha.nombre}</span>
                <span className="text-niebla text-xs">{DEPORTES[cancha.deporte]}</span>
              </span>
              <span className="flex items-center gap-2 text-xs">
                <span
                  aria-hidden
                  className="size-2.5 rounded-full"
                  style={{ background: estado.color, boxShadow: `0 0 12px ${estado.color}` }}
                />
                {estado.texto}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
