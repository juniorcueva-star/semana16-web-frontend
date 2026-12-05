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
        <div key={nombre} className="tarjeta p-4">
          <dt className="text-niebla text-xs">{nombre}</dt>
          <dd className="text-oro mt-1 text-3xl font-light tabular-nums">{valor}</dd>
        </div>
      ))}
    </dl>
  );
}
