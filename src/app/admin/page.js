import Canchas from './Canchas';
import Estadisticas from './Estadisticas';
import NuevoEncargado from './NuevoEncargado';
import Banner from '@/components/Banner';
import { FOTOS } from '@/lib/fotos';

export default function PaginaAdmin() {
  return (
    <div className="space-y-10">
      <Banner foto={FOTOS.cancha} etiqueta="Control total" titulo="Administración">
        <p>Estadísticas, canchas y cuentas de los encargados.</p>
      </Banner>
      <Estadisticas />
      <Canchas />
      <NuevoEncargado />
    </div>
  );
}
