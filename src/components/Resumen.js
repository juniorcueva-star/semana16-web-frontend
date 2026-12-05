import { resumir } from '@/lib/reservas';

export default function Resumen({ reservas }) {
  const r = resumir(reservas);
  const datos = [
    ['Reservas', r.reservas],
    ['Horas usadas', r.horas],
    ['Canceladas', r.canceladas],
    ['Balones sin devolver', r.sinDevolver],
  ];

  return (
    <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {datos.map(([nombre, valor]) => (
        <div key={nombre} className="tarjeta-perla animate-entra p-4">
          <dt className="text-musgo text-sm">{nombre}</dt>
          <dd className="mt-1 text-4xl font-semibold tabular-nums">{valor}</dd>
        </div>
      ))}
    </dl>
  );
}
