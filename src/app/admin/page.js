import Canchas from './Canchas';
import Estadisticas from './Estadisticas';
import NuevoEncargado from './NuevoEncargado';
import ReservasPorCancha from './ReservasPorCancha';
import Banner from '@/components/Banner';
import { FOTOS } from '@/lib/fotos';

export default function PaginaAdmin() {
  return (
    <div className="space-y-10">
      <Banner foto={FOTOS.cancha} etiqueta="Control total" titulo="Administración">
        <p>Reservas de cada cancha, estadísticas, canchas y cuentas de los encargados.</p>
      </Banner>
      <ReservasPorCancha />
      <Estadisticas />
      <Canchas />
      <NuevoEncargado />
    </div>
  );
}
