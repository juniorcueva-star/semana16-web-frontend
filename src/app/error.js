'use client';

export default function ErrorDePagina({ reset }) {
  return (
    <main className="grid min-h-svh place-items-center px-5 text-center">
      <div>
        <p className="etiqueta">Ups</p>
        <h1 className="mt-3 text-4xl">Algo no salió bien</h1>
        <p className="text-niebla mt-3">Puede que el servidor esté despertando.</p>
        <button type="button" className="boton boton-lima mt-6" onClick={reset}>
          Reintentar
        </button>
      </div>
    </main>
  );
}
