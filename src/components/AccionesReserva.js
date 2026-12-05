import BotonCancelar from './BotonCancelar';
import BotonesBalon from './BotonesBalon';
import { hoyEnLima } from '@/lib/fechas';

// Lo que el personal puede hacer con una reserva, según el día y el balón.
export default function AccionesReserva({ reserva, ocupada, enviar }) {
  const confirmada = reserva.estado === 'CONFIRMADA';
  const entregado = Boolean(reserva.balonEntregadoEn);
  const hoy = hoyEnLima();
  const conBalon = entregado
    ? reserva.fecha === hoy || !reserva.balonDevueltoEn
    : confirmada && reserva.fecha === hoy;
  const sePuedeCancelar = confirmada && !entregado && reserva.fecha >= hoy;

  if (!conBalon && !sePuedeCancelar) return null;

  return (
    <div className="space-y-2">
      {conBalon ? (
        <BotonesBalon
          reserva={reserva}
          ocupada={ocupada}
          onMarcar={(marca) => enviar(reserva.id, `reservations/${reserva.id}/ball`, marca)}
        />
      ) : null}
      {sePuedeCancelar ? (
        <BotonCancelar
          ocupada={ocupada}
          onCancelar={() => enviar(reserva.id, `reservations/${reserva.id}/cancel`)}
        />
      ) : null}
    </div>
  );
}
