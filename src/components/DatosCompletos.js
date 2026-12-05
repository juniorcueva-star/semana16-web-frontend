import { nombreCiclo } from '@/lib/turnos';

// Ficha del alumno: la ve él mismo y también el personal.
export default function DatosCompletos({ alumno }) {
  const filas = [
    ['Nombres', alumno.nombres],
    ['Apellidos', alumno.apellidos],
    ['DNI', alumno.dni],
    ['Celular', alumno.celular],
    ['Correo institucional', alumno.email],
    ['Carrera', alumno.carrera],
    ['Ciclo', alumno.ciclo ? nombreCiclo(alumno.ciclo) : null],
  ];

  return (
    <dl className="tarjeta divide-linea divide-y px-5">
      {filas.map(([nombre, valor]) => (
        <div key={nombre} className="py-3">
          <dt className="text-niebla text-xs">{nombre}</dt>
          <dd className="mt-0.5 text-lg break-words">{valor ?? 'Sin registrar'}</dd>
        </div>
      ))}
    </dl>
  );
}
