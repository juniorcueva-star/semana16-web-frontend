import { useEffect, useMemo, useState } from 'react';
import { CanvasTexture, SRGBColorSpace } from 'three';

const ANCHO = 512;
const ALTO = 180;

const fuente = (variable) =>
  getComputedStyle(document.documentElement).getPropertyValue(variable).trim() || 'sans-serif';

function dibujar({ titulo, detalle, color, destacada }) {
  const lienzo = document.createElement('canvas');
  lienzo.width = ANCHO;
  lienzo.height = ALTO;
  const ctx = lienzo.getContext('2d');
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  if (detalle) {
    ctx.beginPath();
    ctx.roundRect(8, 8, ANCHO - 16, ALTO - 16, 82);
    ctx.fillStyle = 'rgba(7, 13, 10, 0.88)';
    ctx.fill();
    ctx.lineWidth = destacada ? 8 : 3;
    ctx.strokeStyle = destacada ? '#c6f36b' : '#2c5944';
    ctx.stroke();

    ctx.fillStyle = '#f5f2e8';
    ctx.font = `800 74px ${fuente('--fuente-titulo')}`;
    ctx.fillText(titulo.toUpperCase(), ANCHO / 2, 70, ANCHO - 60);
    ctx.fillStyle = color;
    ctx.font = `600 34px ${fuente('--fuente-texto')}`;
    ctx.fillText(detalle.toUpperCase(), ANCHO / 2, 128, ANCHO - 60);
  } else {
    ctx.fillStyle = '#f5f2e8';
    ctx.font = `600 42px ${fuente('--fuente-texto')}`;
    ctx.fillText(titulo.toUpperCase(), ANCHO / 2, ALTO / 2, ANCHO - 20);
  }

  const textura = new CanvasTexture(lienzo);
  textura.colorSpace = SRGBColorSpace;
  textura.anisotropy = 4;
  return textura;
}

// Cartel que siempre mira a la cámara.
export default function Etiqueta3D({ titulo, detalle, color, destacada, position, ancho = 3.7 }) {
  const [fuentesListas, setFuentesListas] = useState(false);

  useEffect(() => {
    document.fonts.ready.then(() => setFuentesListas(true));
  }, []);

  const textura = useMemo(
    () => dibujar({ titulo, detalle, color, destacada }),
    // Se vuelve a dibujar cuando terminan de cargar las tipografías.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [titulo, detalle, color, destacada, fuentesListas],
  );

  useEffect(() => () => textura.dispose(), [textura]);

  return (
    <sprite
      position={position}
      scale={[ancho, (ancho * ALTO) / ANCHO, 1]}
      renderOrder={10}
      raycast={() => null}
    >
      <spriteMaterial map={textura} transparent depthTest={false} toneMapped={false} />
    </sprite>
  );
}
