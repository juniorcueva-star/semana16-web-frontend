import { fechaLarga, horaDe } from '@/lib/fechas';
import { estadoDe } from '@/lib/reservas';
import { textoDuracion } from '@/lib/turnos';

const diaDe = (instante) =>
  new Date(instante).toLocaleDateString('es-PE', { timeZone: 'America/Lima' });

function Balon({ reserva }) {
  if (!reserva.balonEntregadoEn) return <span className="text-niebla">No se entregó</span>;
  return (
    <>
      Entregado a las {horaDe(reserva.balonEntregadoEn)} ·{' '}
      {reserva.balonDevueltoEn ? (
        <span className="text-libre">devuelto a las {horaDe(reserva.balonDevueltoEn)}</span>
      ) : (
        <span className="text-reservada">sin devolver</span>
      )}
    </>
  );
}

// Todos los detalles de una reserva. "children" son los datos del alumno o los botones.
export default function FichaReserva({
  reserva,
  conFecha = false,
  paraAlumno = false,
  acciones,
  children,
}) {
  const estado = estadoDe(reserva);
  const quien =
    paraAlumno && reserva.registradaPor !== 'El alumno' ? 'El encargado' : reserva.registradaPor;

  return (
    <li className="tarjeta space-y-2 p-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-2xl tabular-nums">
          {reserva.inicio} – {reserva.fin}
        </p>
        <p className={`text-xs tracking-widest uppercase ${estado.clase}`}>{estado.texto}</p>
      </div>
      <p className="etiqueta">
        {reserva.cancha.nombre} · {textoDuracion(reserva.duracion)}
      </p>
      {conFecha ? <p className="first-letter:uppercase">{fechaLarga(reserva.fecha)}</p> : null}
      {children}
      <p className="text-sm">
        Balón: <Balon reserva={reserva} />
      </p>
      <p className="text-niebla text-xs">
        Reservó: {paraAlumno && quien === 'El alumno' ? 'Tú' : quien} · el {diaDe(reserva.createdAt)} a
        las {horaDe(reserva.createdAt)}
      </p>
      {acciones}
    </li>
  );
}
