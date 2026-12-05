'use client';

import { useState } from 'react';
import Aviso from '@/components/Aviso';
import Campo from '@/components/Campo';
import CarreraCiclo from '@/components/CarreraCiclo';
import { pedir } from '@/lib/api';
import { prepararFoto } from '@/lib/foto';
import {
  correoInstitucional,
  errorCelular,
  errorDni,
  errorNombre,
  errorPassword,
  limpiarNombre,
  soloErrores,
} from '@/lib/validacion';

const PASOS = ['Tus datos', 'Tu carrera', 'Tu foto y clave'];

const VACIO = {
  nombres: '',
  apellidos: '',
  dni: '',
  celular: '',
  carrera: '',
  ciclo: '',
  password: '',
  repetir: '',
  fotoDni: '',
};

// Qué se revisa en cada paso antes de dejar avanzar.
const REVISIONES = [
  (d) => ({
    nombres: errorNombre(d.nombres),
    apellidos: errorNombre(d.apellidos),
    dni: errorDni(d.dni),
    celular: errorCelular(d.celular),
  }),
  (d) => ({
    carrera: d.carrera ? null : 'Elige tu carrera',
    ciclo: d.ciclo ? null : 'Elige tu ciclo',
  }),
  (d) => ({
    fotoDni: d.fotoDni ? null : 'Falta la foto de tu DNI',
    password: errorPassword(d.password),
    repetir: d.repetir === d.password ? null : 'Las dos claves no son iguales',
  }),
];

export default function FormRegistro() {
  const [paso, setPaso] = useState(0);
  const [datos, setDatos] = useState(VACIO);
  const [errores, setErrores] = useState({});
  const [error, setError] = useState(null);
  const [enviando, setEnviando] = useState(false);

  const cambiar = (cambios) => setDatos((previos) => ({ ...previos, ...cambios }));
  const campo = (nombre, soloNumeros = false) => ({
    name: nombre,
    value: datos[nombre],
    error: errores[nombre],
    onChange: (e) =>
      cambiar({ [nombre]: soloNumeros ? e.target.value.replace(/\D/g, '') : e.target.value }),
  });

  const correo = correoInstitucional(datos.nombres, datos.apellidos);

  async function elegirFoto(evento) {
    const archivo = evento.target.files?.[0];
    if (!archivo) return;
    try {
      cambiar({ fotoDni: await prepararFoto(archivo) });
      setErrores((previos) => ({ ...previos, fotoDni: null }));
    } catch (fallo) {
      cambiar({ fotoDni: '' });
      setErrores((previos) => ({ ...previos, fotoDni: fallo.message }));
    }
  }

  async function siguiente(evento) {
    evento.preventDefault();
    const fallos = soloErrores(REVISIONES[paso](datos));
    setErrores(fallos);
    setError(null);
    if (Object.keys(fallos).length > 0) return;
    if (paso < PASOS.length - 1) {
      setPaso(paso + 1);
      return;
    }

    setEnviando(true);
    const { repetir, ...cuenta } = datos;
    try {
      await pedir('auth/register', {
        method: 'POST',
        body: {
          ...cuenta,
          nombres: limpiarNombre(datos.nombres),
          apellidos: limpiarNombre(datos.apellidos),
          ciclo: Number(datos.ciclo),
          email: correo,
        },
      });
      // Navegación completa para que el servidor lea la cookie nueva.
      window.location.assign('/mi-cancha?nuevo=1');
    } catch (fallo) {
      setError(fallo.detalles[0]?.mensaje ?? fallo.message);
      setEnviando(false);
    }
  }

  return (
    <form onSubmit={siguiente} noValidate method="post" className="tarjeta mt-6 space-y-4 p-6">
      <ol className="flex gap-2" aria-label="Pasos">
        {PASOS.map((nombre, i) => (
          <li
            key={nombre}
            aria-current={i === paso ? 'step' : undefined}
            className={`flex-1 border-t-2 pt-2 text-xs ${
              i <= paso ? 'border-lima text-marfil' : 'border-linea text-niebla'
            }`}
          >
            {i + 1}. {nombre}
          </li>
        ))}
      </ol>

      {paso === 0 ? (
        <>
          <Campo etiqueta="Tus nombres" autoComplete="given-name" maxLength={60} {...campo('nombres')} />
          <Campo etiqueta="Tus apellidos" autoComplete="family-name" maxLength={60} {...campo('apellidos')} />
          <Campo etiqueta="Número de DNI (8 números)" inputMode="numeric" maxLength={8} {...campo('dni', true)} />
          <Campo
            etiqueta="Número de celular (9 números)"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            maxLength={9}
            {...campo('celular', true)}
          />
        </>
      ) : null}

      {paso === 1 ? (
        <CarreraCiclo
          carrera={datos.carrera}
          ciclo={datos.ciclo}
          onCambiar={cambiar}
          errores={errores}
        />
      ) : null}

      {paso === 2 ? (
        <>
          <div>
            <span className="text-niebla mb-1 block text-xs tracking-wide">Foto de tu DNI</span>
            <label className="border-lima/50 hover:bg-lima/10 flex min-h-32 cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed p-3 text-center text-sm focus-within:outline-2 focus-within:outline-offset-2">
              {datos.fotoDni ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={datos.fotoDni} alt="Tu DNI" className="max-h-48 rounded-lg" />
              ) : null}
              <span className="text-lima">
                {datos.fotoDni ? 'Cambiar foto' : 'Toca aquí para tomar o subir la foto'}
              </span>
              <input type="file" accept="image/*" className="sr-only" onChange={elegirFoto} />
            </label>
            {errores.fotoDni ? <p className="text-reservada mt-1 text-xs">{errores.fotoDni}</p> : null}
            <p className="text-niebla mt-1 text-xs">Solo la ven los encargados y el administrador.</p>
          </div>

          <div className="border-lima/40 rounded-xl border p-4">
            <p className="text-niebla text-xs">Entrarás con este correo (anótalo):</p>
            <p className="text-lima mt-1 text-lg break-all">{correo}</p>
          </div>

          <Campo etiqueta="Crea tu contraseña (letras y números)" type="password" autoComplete="new-password" {...campo('password')} />
          <Campo etiqueta="Escribe la contraseña otra vez" type="password" autoComplete="new-password" {...campo('repetir')} />
        </>
      ) : null}

      {error ? <Aviso>{error}</Aviso> : null}

      <div className="flex gap-3">
        {paso > 0 ? (
          <button
            type="button"
            className="boton boton-linea flex-1"
            onClick={() => {
              setErrores({});
              setError(null);
              setPaso(paso - 1);
            }}
          >
            Atrás
          </button>
        ) : null}
        <button type="submit" className="boton boton-lima flex-1" disabled={enviando}>
          {paso < PASOS.length - 1 ? 'Siguiente' : enviando ? 'Creando…' : 'Crear cuenta'}
        </button>
      </div>
    </form>
  );
}
