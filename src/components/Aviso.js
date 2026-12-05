export default function Aviso({ tipo = 'error', children, accion }) {
  const colores =
    tipo === 'exito' ? 'border-libre/50 text-libre' : 'border-reservada/50 text-reservada';

  return (
    <div
      role={tipo === 'exito' ? 'status' : 'alert'}
      className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm ${colores}`}
    >
      <span>{children}</span>
      {accion}
    </div>
  );
}
