# La Cancha - Frontend

Web para reservar 3 canchas (dos de grass y una de básquet), con plano 3D y control del balón.
Backend: [semana16-web-backend](https://github.com/juniorcueva-star/semana16-web-backend).

**Tecnologías:** Next.js 16 (App Router), React 19, Tailwind CSS 4, three.js con
@react-three/fiber y drei, y Recharts. Tipografías: Big Shoulders (títulos) y Asap (texto).

## Instalación

Requiere Node.js 22.12 o superior y el backend funcionando.

```bash
npm install
cp .env.example .env.local   # PowerShell: Copy-Item .env.example .env.local
npm run dev
```

| Variable | Descripción |
|----------|-------------|
| `API_URL` | URL del backend. Solo la usa el servidor de Next |
| `NEXT_PUBLIC_SITE_URL` | URL pública de la web (sitemap y metadatos) |

## Páginas

| Ruta | Acceso | Contenido |
|------|--------|-----------|
| `/` | público | portada, plano 3D y horarios |
| `/canchas/[id]` | público | horarios de una cancha |
| `/registro` | público | cuenta de alumno en 3 pasos |
| `/login` | público | ingreso de alumnos y personal |
| `/mi-cancha` | alumno | reservar, ver y cancelar su reserva |
| `/mi-cancha/historial` | alumno | todas sus reservas con detalles |
| `/mi-cancha/datos` | alumno | sus datos y la foto de su DNI |
| `/panel` | encargado y admin | reservas de hoy y entrega del balón |
| `/panel/alumno` | encargado y admin | buscar por DNI: datos, foto, balón e historial del alumno |
| `/panel/reservar` | encargado y admin | reservar con el DNI del alumno |
| `/panel/reservas` | encargado y admin | historial de cada cancha, con resumen |
| `/admin` | admin | reservas de cada cancha por fecha, Excel y CSV, estadísticas, canchas y encargados |

El público solo ve horas libres u ocupadas, nunca nombres ni DNI.

## Cómo se comunica con el backend

El navegador llama a `/api/...` de Next, y Next llama al backend. El token se guarda en una cookie
`httpOnly`, así que JavaScript no puede leerlo. Los route handlers solo dejan pasar una lista fija
de rutas y rechazan cambios enviados desde otro sitio. `src/proxy.js` bloquea `/mi-cancha`, `/panel`
y `/admin` sin sesión, y cada sección confirma el rol en el servidor. La foto del DNI se achica en
el navegador antes de enviarse.

## Plano 3D

La distribución sale del plano oficial ([docs/plano.png](docs/plano.png)) y está en
`src/lib/distribucion.js`: para mover una cancha se cambian los números de su caja.

- Verde: libre ahora. Rojo: reservada. Gris: cerrado.
- Al tocar una cancha se eleva y la cámara se acerca. Arrastrando de lado se gira.
- Cada cancha tiene sus detalles (arcos con red, tableros, piso de madera o césped) y alrededor hay
  reja, reflectores, árboles y tribuna.
- Si una cancha está reservada ahora, se ven jugadores. "Ver partido" los muestra en todas como
  demostración.
- La disponibilidad se actualiza cada 30 segundos.
- Si el equipo no soporta 3D, queda la lista de canchas.

La imagen de portada (`public/portada.jpg`) se generó con IA (Flux 3.1 en Picsart).

## Despliegue en Vercel

1. En [Vercel](https://vercel.com): **Add New > Project** e importa este repositorio.
2. Agrega `API_URL` (la URL de Render) y `NEXT_PUBLIC_SITE_URL` (la URL de Vercel).
3. Despliega. Si la URL final cambia, actualiza `NEXT_PUBLIC_SITE_URL` y vuelve a desplegar.
4. En Render, pon esa URL en `FRONTEND_URL`.
