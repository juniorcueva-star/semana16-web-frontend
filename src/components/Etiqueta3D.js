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

  const caja = (x, y, ancho, alto, relleno) => {
    ctx.beginPath();
    ctx.roundRect(x, y, ancho, alto, alto / 2);
    ctx.fillStyle = relleno;
    ctx.fill();
  };

  if (detalle) {
    // Cartel blanco con una pastilla del color del estado.
    caja(8, 8, ANCHO - 16, ALTO - 16, '#ffffff');
    ctx.lineWidth = destacada ? 10 : 4;
    ctx.strokeStyle = destacada ? '#c6f36b' : color;
    ctx.stroke();

    ctx.fillStyle = '#0b2a1d';
    ctx.font = `800 76px ${fuente('--fuente-titulo')}`;
    ctx.fillText(titulo.toUpperCase(), ANCHO / 2, 62, ANCHO - 60);
    caja(76, 106, ANCHO - 152, 52, color);
    ctx.fillStyle = '#04140e';
    ctx.font = `700 32px ${fuente('--fuente-texto')}`;
    ctx.fillText(detalle.toUpperCase(), ANCHO / 2, 134, ANCHO - 180);
  } else {
    caja(20, 50, ANCHO - 40, 80, 'rgba(255, 255, 255, 0.92)');
    ctx.fillStyle = '#0b2a1d';
    ctx.font = `700 38px ${fuente('--fuente-texto')}`;
    ctx.fillText(titulo.toUpperCase(), ANCHO / 2, ALTO / 2, ANCHO - 70);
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
