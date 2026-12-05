// Mismas reglas que el backend: aquí solo ayudan al usuario antes de enviar.
const NOMBRE = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ][A-Za-zÁÉÍÓÚÜÑáéíóúüñ' -]*$/;

export const limpiarNombre = (texto) =>
  texto.normalize('NFC').replaceAll('’', "'").trim().replace(/\s+/g, ' ');

export function errorNombre(valor) {
  const texto = limpiarNombre(valor);
  if (texto.length < 2 || texto.length > 50) return 'Debe tener entre 2 y 50 caracteres';
  if (!NOMBRE.test(texto)) return 'Solo letras, espacios, apóstrofe y guion';
  return null;
}

export const errorDni = (valor) =>
  /^\d{8}$/.test(valor) ? null : 'El DNI debe tener exactamente 8 dígitos';

export const errorEmail = (valor) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(valor.trim()) ? null : 'Escribe un correo válido';

export function errorPassword(valor) {
  if (valor.length < 8) return 'Mínimo 8 caracteres';
  if (!/\p{L}/u.test(valor) || !/\d/.test(valor)) return 'Debe tener letras y números';
  return null;
}

// { campo: mensaje } solo con los campos que fallan.
export const soloErrores = (revision) =>
  Object.fromEntries(Object.entries(revision).filter(([, mensaje]) => mensaje));
