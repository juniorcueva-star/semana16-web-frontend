// Texturas dibujadas con canvas: césped, madera, redes, pelotas y brillos.
// Así no se descarga ninguna imagen y las líneas salen nítidas.
import { useEffect, useMemo } from 'react';
import { CanvasTexture, RepeatWrapping, SRGBColorSpace } from 'three';

const PX = 100; // píxeles por unidad del plano
const LINEA = '#ffffff';

function lienzo(ancho, alto) {
  const c = document.createElement('canvas');
  c.width = Math.round(ancho);
  c.height = Math.round(alto);
  return [c, c.getContext('2d')];
}

function textura(canvas, repetir) {
  const t = new CanvasTexture(canvas);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  if (repetir) {
    t.wrapS = t.wrapT = RepeatWrapping;
    t.repeat.set(...repetir);
  }
  return t;
}

// Crea la textura una sola vez y la libera al quitar el componente.
export function useTextura(crear, deps) {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const t = useMemo(crear, deps);
  useEffect(() => () => t.dispose(), [t]);
  return t;
}

// Puntitos para que la superficie no se vea plana (siempre en los mismos lugares).
function granos(ctx, ancho, alto, cuantos, colores) {
  for (let i = 0; i < cuantos; i += 1) {
    ctx.fillStyle = colores[i % colores.length];
    ctx.fillRect((i * 97.13) % ancho, (i * 57.71 + (i % 13) * 31) % alto, 2, 3);
  }
}

const circulo = (ctx, x, y, r, desde = 0, hasta = Math.PI * 2) => {
  ctx.beginPath();
  ctx.arc(x, y, r, desde, hasta);
  ctx.stroke();
};

const punto = (ctx, x, y, r = 6) => {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
};

export function cesped(largo, ancho, apagada) {
  const [c, ctx] = lienzo(largo * PX, ancho * PX);
  const [w, h] = [c.width, c.height];
  const verdes = apagada ? ['#3f7d58', '#356b4b'] : ['#2bb45f', '#189a4c'];
  const franjas = 12;
  for (let i = 0; i < franjas; i += 1) {
    ctx.fillStyle = verdes[i % 2];
    ctx.fillRect((w / franjas) * i, 0, w / franjas + 1, h);
  }
  granos(ctx, w, h, 5200, ['rgba(255,255,255,0.10)', 'rgba(0,0,0,0.12)']);

  const m = 18;
  ctx.strokeStyle = ctx.fillStyle = LINEA;
  ctx.lineWidth = 6;
  ctx.strokeRect(m, m, w - m * 2, h - m * 2);
  ctx.beginPath();
  ctx.moveTo(w / 2, m);
  ctx.lineTo(w / 2, h - m);
  ctx.stroke();
  circulo(ctx, w / 2, h / 2, h * 0.16);
  punto(ctx, w / 2, h / 2);

  // Áreas, punto penal y media luna en los dos lados.
  for (const lado of [0, 1]) {
    const x = lado ? w - m : m;
    const s = lado ? -1 : 1;
    ctx.strokeRect(x, h * 0.22, s * w * 0.16, h * 0.56);
    ctx.strokeRect(x, h * 0.36, s * w * 0.065, h * 0.28);
    punto(ctx, x + s * w * 0.115, h / 2);
    const centro = lado ? Math.PI : 0;
    circulo(ctx, x + s * w * 0.16, h / 2, h * 0.12, centro - 1.25, centro + 1.25);
  }
  // Esquinas
  circulo(ctx, m, m, 22, 0, Math.PI / 2);
  circulo(ctx, w - m, m, 22, Math.PI / 2, Math.PI);
  circulo(ctx, w - m, h - m, 22, Math.PI, Math.PI * 1.5);
  circulo(ctx, m, h - m, 22, Math.PI * 1.5, Math.PI * 2);

  return textura(c);
}

export function maderaBasquet(largo, ancho, apagada) {
  const [c, ctx] = lienzo(largo * PX, ancho * PX);
  const [w, h] = [c.width, c.height];
  const tonos = apagada
    ? ['#a98a68', '#9d7f5f', '#b09270']
    : ['#e4b273', '#d9a463', '#eabd82', '#d3995a'];
  const tabla = 22;
  for (let y = 0, i = 0; y < h; y += tabla, i += 1) {
    for (let x = -((i * 73) % 160); x < w; x += 160) {
      ctx.fillStyle = tonos[(i + Math.floor((x + 200) / 160)) % tonos.length];
      ctx.fillRect(x, y, 159, tabla - 1);
    }
  }

  const m = 18;
  const zona = apagada ? '#3d6355' : '#0f7a5a';
  ctx.strokeStyle = LINEA;
  ctx.lineWidth = 6;
  for (const lado of [0, 1]) {
    const x = lado ? w - m : m;
    const s = lado ? -1 : 1;
    const centro = lado ? Math.PI : 0;
    ctx.fillStyle = zona;
    ctx.fillRect(x, h * 0.33, s * w * 0.2, h * 0.34);
    ctx.strokeRect(x, h * 0.33, s * w * 0.2, h * 0.34);
    circulo(ctx, x + s * w * 0.2, h / 2, h * 0.14, centro - Math.PI / 2, centro + Math.PI / 2);
    // Línea de tres puntos
    circulo(ctx, x + s * w * 0.07, h / 2, h * 0.4, centro - Math.PI / 2, centro + Math.PI / 2);
    for (const y of [h * 0.1, h * 0.9]) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + s * w * 0.07, y);
      ctx.stroke();
    }
  }
  ctx.strokeRect(m, m, w - m * 2, h - m * 2);
  ctx.beginPath();
  ctx.moveTo(w / 2, m);
  ctx.lineTo(w / 2, h - m);
  ctx.stroke();
  ctx.fillStyle = zona;
  punto(ctx, w / 2, h / 2, h * 0.14);
  circulo(ctx, w / 2, h / 2, h * 0.14);

  return textura(c);
}

// Malla con fondo transparente (arcos y rejas).
export function red(repetirX, repetirY, color = 'rgba(255,255,255,0.9)') {
  const [c, ctx] = lienzo(64, 64);
  ctx.strokeStyle = color;
  ctx.lineWidth = 5;
  ctx.strokeRect(0, 0, 64, 64);
  return textura(c, [repetirX, repetirY]);
}

export function pelotaFutbol() {
  const [c, ctx] = lienzo(256, 128);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, 256, 128);
  ctx.fillStyle = '#10231a';
  for (const [x, y] of [[20, 34], [84, 34], [148, 34], [212, 34], [52, 94], [116, 94], [180, 94], [244, 94]]) {
    ctx.beginPath();
    for (let i = 0; i < 5; i += 1) {
      const a = (Math.PI * 2 * i) / 5;
      ctx.lineTo(x + Math.cos(a) * 15, y + Math.sin(a) * 15);
    }
    ctx.fill();
  }
  return textura(c);
}

export function pelotaBasquet() {
  const [c, ctx] = lienzo(256, 128);
  ctx.fillStyle = '#e8762c';
  ctx.fillRect(0, 0, 256, 128);
  ctx.strokeStyle = '#2a140a';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, 64);
  ctx.lineTo(256, 64);
  for (const x of [0, 64, 128, 192, 256]) {
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 128);
  }
  ctx.stroke();
  return textura(c);
}

// Resplandor redondo para las lámparas.
export function brillo() {
  const [c, ctx] = lienzo(128, 128);
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,0.95)');
  g.addColorStop(0.3, 'rgba(255,250,225,0.35)');
  g.addColorStop(1, 'rgba(255,250,225,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  return textura(c);
}
