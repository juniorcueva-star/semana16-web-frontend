// Achica la foto en el celular antes de enviarla: pesa menos y sube rápido.
const MAXIMO_LADO = 1200;
const MAXIMO_TEXTO = 900_000; // unos 650 KB de imagen

export async function prepararFoto(archivo) {
  let imagen;
  try {
    imagen = await createImageBitmap(archivo);
  } catch {
    throw new Error('No pude leer esa imagen. Toma una foto nueva');
  }

  const escala = Math.min(1, MAXIMO_LADO / Math.max(imagen.width, imagen.height));
  const lienzo = document.createElement('canvas');
  lienzo.width = Math.round(imagen.width * escala);
  lienzo.height = Math.round(imagen.height * escala);
  lienzo.getContext('2d').drawImage(imagen, 0, 0, lienzo.width, lienzo.height);
  imagen.close();

  for (const calidad of [0.85, 0.7, 0.5, 0.3]) {
    const dataUrl = lienzo.toDataURL('image/jpeg', calidad);
    if (dataUrl.length <= MAXIMO_TEXTO) return dataUrl;
  }
  throw new Error('La foto es demasiado pesada. Toma otra');
}
