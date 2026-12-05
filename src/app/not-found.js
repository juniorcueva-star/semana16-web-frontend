import Link from 'next/link';

export default function NoEncontrada() {
  return (
    <main className="grid min-h-svh place-items-center px-5 text-center">
      <div>
        <p className="etiqueta">Fuera de juego</p>
        <h1 className="mt-3 text-4xl">Esta página no existe</h1>
        <Link href="/" className="boton boton-lima mt-6">
          Volver al inicio
        </Link>
      </div>
    </main>
  );
}
