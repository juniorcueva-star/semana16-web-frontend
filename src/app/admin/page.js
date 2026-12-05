import Canchas from './Canchas';
import Estadisticas from './Estadisticas';
import NuevoEncargado from './NuevoEncargado';

export default function PaginaAdmin() {
  return (
    <div className="space-y-10">
      <h1 className="text-4xl">Administración</h1>
      <Estadisticas />
      <Canchas />
      <NuevoEncargado />
    </div>
  );
}
