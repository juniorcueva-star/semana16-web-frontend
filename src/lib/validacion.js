// Mismas reglas que el backend: aquí solo ayudan al usuario antes de enviar.
const NOMBRE = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ][A-Za-zÁÉÍÓÚÜÑáéíóúüñ' -]*$/;

export const limpiarNombre = (texto) =>
  texto.normalize('NFC').replaceAll('’', "'").trim().replace(/\s+/g, ' ');

export function errorNombre(valor) {
  const texto = limpiarNombre(valor);
  if (texto.length < 2 || texto.length > 50) return 'Escribe entre 2 y 50 letras';
  if (!NOMBRE.test(texto)) return 'Solo letras, sin números';
  return null;
}

export const errorDni = (valor) => (/^\d{8}$/.test(valor) ? null : 'El DNI tiene 8 números');

export const errorCelular = (valor) =>
  /^9\d{8}$/.test(valor) ? null : 'El celular tiene 9 números y empieza con 9';

export const errorEmail = (valor) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(valor.trim()) ? null : 'Escribe un correo válido';

export function errorPassword(valor) {
  if (valor.length < 8) return 'Mínimo 8 letras o números';
  if (!/\p{L}/u.test(valor) || !/\d/.test(valor)) return 'Usa letras y también números';
  return null;
}

// Correo institucional: primer nombre . primer apellido (igual que en el backend).
const PARTICULAS = new Set(['de', 'del', 'la', 'las', 'los', 'san', 'santa']);

function primero(texto) {
  const palabras = texto
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .split(/\s+/)
    .map((palabra) => palabra.replace(/[^a-z]/g, ''))
    .filter(Boolean);
  const corte = palabras.findIndex((p) => !PARTICULAS.has(p));
  return palabras.slice(0, corte === -1 ? palabras.length : corte + 1).join('');
}

export const correoInstitucional = (nombres, apellidos) =>
  `${primero(nombres)}.${primero(apellidos)}@tecsup.edu.pe`;

// { campo: mensaje } solo con los campos que fallan.
export const soloErrores = (revision) =>
  Object.fromEntries(Object.entries(revision).filter(([, mensaje]) => mensaje));
