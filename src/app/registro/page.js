import Link from 'next/link';
import FormRegistro from './FormRegistro';
import Cabecera, { EnlaceMenu } from '@/components/Cabecera';

export const metadata = {
  title: 'Crear mi cuenta',
  description: 'Regístrate con tu DNI para reservar una cancha.',
};

export default function PaginaRegistro() {
  return (
    <>
      <Cabecera>
        <EnlaceMenu href="/">Inicio</EnlaceMenu>
        <EnlaceMenu href="/login">Ingresar</EnlaceMenu>
      </Cabecera>
      <main className="mx-auto min-h-svh max-w-lg px-5 pt-24 pb-16">
        <p className="etiqueta">Alumnos</p>
        <h1 className="mt-2 text-4xl">Crea tu cuenta</h1>
        <p className="text-niebla mt-1 text-sm">Son 3 pasos. Ten tu DNI a la mano.</p>
        <FormRegistro />
        <p className="text-niebla mt-6 text-center text-sm">
          ¿Ya tienes cuenta?{' '}
          <Link href="/login" className="text-oro inline-flex min-h-11 items-center underline">
            Ingresa aquí
          </Link>
        </p>
      </main>
    </>
  );
}
