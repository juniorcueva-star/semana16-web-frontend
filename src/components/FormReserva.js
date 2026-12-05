'use client';

import { useEffect, useState } from 'react';
import Aviso from './Aviso';
import Campo from './Campo';
import CarreraCiclo from './CarreraCiclo';
import Dialogo from './Dialogo';
import { pedir } from '@/lib/api';
import { fechaLarga } from '@/lib/fechas';
import { nombreCiclo } from '@/lib/turnos';
import { errorCelular, errorNombre, limpiarNombre, soloErrores } from '@/lib/validacion';

const NUEVO = { nombres: '', apellidos: '', celular: '', carrera: '', ciclo: '' };

// El encargado escribe el DNI y se busca solo al completar los 8 números.
function useAlumno(dni) {
  const [estado, setEstado] = useState({ dni: '', alumno: null, error: null });

  useEffect(() => {
    if (dni.length !== 8) return undefined;
    const control = new AbortController();
    pedir('students/search', { method: 'POST', body: { dni }, signal: control.signal })
      .then(({ alumno }) => setEstado({ dni, alumno, error: null }))
      .catch((e) => !control.signal.aborted && setEstado({ dni, alumno: null, error: e.message }));
    return () => control.abort();
  }, [dni]);

  const listo = dni.length === 8 && estado.dni === dni;
  return { listo, alumno: listo ? estado.alumno : null, error: listo ? estado.error : null };
}

// modo "alumno": reserva para sí mismo. modo "personal": el encargado reserva con el DNI.
export default function FormReserva({ modo, cancha, fecha, inicio, opciones, onCerrar, onGuardada }) {
  const esPersonal = modo === 'personal';
  const [duracion, setDuracion] = useState(null);
  const [dni, setDni] = useState('');
  const [nuevo, setNuevo] = useState(NUEVO);
  const [errores, setErrores] = useState({});
  const [error, setError] = useState(null);
  const [enviando, setEnviando] = useState(false);
  const busqueda = useAlumno(esPersonal ? dni : '');

  const faltanDatos = busqueda.listo && !busqueda.error && !busqueda.alumno?.carrera;
  const elegida = opciones.find((o) => o.minutos === duracion);

  const campo = (nombre, soloNumeros = false) => ({
    value: nuevo[nombre],
    error: errores[nombre],
    onChange: (e) => {
      const valor = soloNumeros ? e.target.value.replace(/\D/g, '') : e.target.value;
      setNuevo((previo) => ({ ...previo, [nombre]: valor }));
    },
  });

  function revisar() {
    return soloErrores({
      duracion: elegida ? null : 'Elige cuánto tiempo',
      dni: !esPersonal || busqueda.listo ? null : 'Escribe los 8 números del DNI',
      ...(faltanDatos && {
        nombres: errorNombre(nuevo.nombres),
        apellidos: errorNombre(nuevo.apellidos),
        celular: errorCelular(nuevo.celular),
        carrera: nuevo.carrera ? null : 'Elige la carrera',
        ciclo: nuevo.ciclo ? null : 'Elige el ciclo',
      }),
    });
  }

  async function enviar(evento) {
    evento.preventDefault();
    const fallos = revisar();
    setErrores(fallos);
    setError(null);
    if (Object.keys(fallos).length > 0) return;

    const turno = { courtId: cancha.id, fecha, inicio, duracion };
    const alumno = faltanDatos
      ? {
          ...nuevo,
          nombres: limpiarNombre(nuevo.nombres),
          apellidos: limpiarNombre(nuevo.apellidos),
          ciclo: Number(nuevo.ciclo),
        }
      : undefined;

    setEnviando(true);
    try {
      await pedir(esPersonal ? 'reservations' : 'me/reservations', {
        method: 'POST',
        body: esPersonal ? { ...turno, dni, alumno } : turno,
      });
      onGuardada(`¡Listo! Reserva en ${cancha.nombre} de ${inicio} a ${elegida.fin}.`);
    } catch (fallo) {
      setError(fallo.detalles[0]?.mensaje ?? fallo.message);
      setEnviando(false);
    }
  }

  return (
    <Dialogo etiqueta="Nueva reserva" onCerrar={onCerrar}>
      <p className="etiqueta">Nueva reserva</p>
      <h2 className="mt-1 text-3xl">{cancha.nombre}</h2>
      <p className="text-niebla mt-1 text-sm first-letter:uppercase">
        {fechaLarga(fecha)} · desde las {inicio}
      </p>

      <form onSubmit={enviar} noValidate className="mt-5 space-y-4">
        <fieldset>
          <legend className="mb-2 text-sm">¿Cuánto tiempo?</legend>
          {opciones.length === 0 ? (
            <Aviso>Esa hora ya no está libre. Cierra y elige otra.</Aviso>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              {opciones.map((o) => (
                <button
                  key={o.minutos}
                  type="button"
                  aria-pressed={duracion === o.minutos}
                  onClick={() => setDuracion(o.minutos)}
                  className={`min-h-16 rounded-xl border px-2 py-2 ${
                    duracion === o.minutos ? 'border-lima bg-lima text-noche' : 'border-linea'
                  }`}
                >
                  <span className="block">{o.texto}</span>
                  <span className="block text-xs opacity-80">hasta las {o.fin}</span>
                </button>
              ))}
            </div>
          )}
          {errores.duracion ? <p className="text-reservada mt-1 text-xs">{errores.duracion}</p> : null}
        </fieldset>

        {esPersonal ? (
          <>
            <Campo
              etiqueta="DNI del alumno"
              inputMode="numeric"
              maxLength={8}
              autoComplete="off"
              value={dni}
              error={errores.dni}
              onChange={(e) => setDni(e.target.value.replace(/\D/g, ''))}
            />
            {busqueda.error ? <Aviso>{busqueda.error}</Aviso> : null}
            {busqueda.alumno?.carrera ? (
              <div className="border-libre/50 rounded-xl border p-3 text-sm">
                <p className="text-libre">
                  {busqueda.alumno.nombres} {busqueda.alumno.apellidos}
                </p>
                <p className="text-niebla">
                  {busqueda.alumno.carrera} · Ciclo {nombreCiclo(busqueda.alumno.ciclo)}
                </p>
              </div>
            ) : null}
            {faltanDatos ? (
              <>
                <p className="text-lima text-sm">Alumno nuevo: completa sus datos.</p>
                <Campo etiqueta="Nombres" maxLength={60} {...campo('nombres')} />
                <Campo etiqueta="Apellidos" maxLength={60} {...campo('apellidos')} />
                <Campo etiqueta="Celular" inputMode="numeric" maxLength={9} {...campo('celular', true)} />
                <CarreraCiclo
                  carrera={nuevo.carrera}
                  ciclo={nuevo.ciclo}
                  errores={errores}
                  onCambiar={(cambios) => setNuevo((previo) => ({ ...previo, ...cambios }))}
                />
              </>
            ) : null}
          </>
        ) : null}

        {error ? <Aviso>{error}</Aviso> : null}

        <div className="flex gap-3">
          <button type="button" className="boton boton-linea flex-1" onClick={onCerrar}>
            Cerrar
          </button>
          <button type="submit" className="boton boton-lima flex-1" disabled={enviando || !opciones.length}>
            {enviando ? 'Guardando…' : 'Reservar'}
          </button>
        </div>
      </form>
    </Dialogo>
  );
}
