import BotonSalir from './BotonSalir';
import Cabecera, { EnlaceMenu } from './Cabecera';

export default function MenuAlumno() {
  return (
    <Cabecera flotante={false}>
      <EnlaceMenu href="/mi-cancha">Reservar</EnlaceMenu>
      <EnlaceMenu href="/mi-cancha/historial">Mi historial</EnlaceMenu>
      <EnlaceMenu href="/mi-cancha/datos">Mis datos</EnlaceMenu>
      <BotonSalir />
    </Cabecera>
  );
}
