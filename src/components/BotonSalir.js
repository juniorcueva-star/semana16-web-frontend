'use client';

export default function BotonSalir() {
  async function salir() {
    await fetch('/api/auth/logout', { method: 'POST' });
    window.location.assign('/');
  }

  return (
    <button
      type="button"
      onClick={salir}
      className="text-niebla hover:text-oro min-h-11 px-2 uppercase sm:px-3"
    >
      Salir
    </button>
  );
}
