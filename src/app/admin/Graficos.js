'use client';

import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

const OSCURO = '#0f5c3a';
const VERDE = '#6cb81f';
const REJILLA = '#dbe6dd';

const eje = { stroke: '#4d6557', fontSize: 12, tickLine: false };
const globo = {
  contentStyle: { background: '#ffffff', border: '1px solid #c9d8ce', borderRadius: 12 },
  cursor: { fill: 'rgba(15,92,58,0.08)' },
};

function Grafico({ titulo, children, className = '' }) {
  return (
    <figure className={`tarjeta p-4 ${className}`}>
      <figcaption className="etiqueta mb-3">{titulo}</figcaption>
      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          {children}
        </ResponsiveContainer>
      </div>
    </figure>
  );
}

const marco = { top: 4, right: 8, bottom: 0, left: -28 };

export default function Graficos({ datos }) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Grafico titulo="Reservas por cancha">
        <BarChart data={datos.porCancha} margin={marco}>
          <CartesianGrid stroke={REJILLA} vertical={false} />
          <XAxis dataKey="nombre" {...eje} />
          <YAxis allowDecimals={false} {...eje} />
          <Tooltip {...globo} />
          <Bar dataKey="total" name="Reservas" fill={OSCURO} radius={[8, 8, 0, 0]} />
        </BarChart>
      </Grafico>

      <Grafico titulo="Reservas por hora">
        <BarChart data={datos.porHora} margin={marco}>
          <CartesianGrid stroke={REJILLA} vertical={false} />
          <XAxis dataKey="hora" {...eje} />
          <YAxis allowDecimals={false} {...eje} />
          <Tooltip {...globo} />
          <Bar dataKey="total" name="Reservas" fill={VERDE} radius={[8, 8, 0, 0]} />
        </BarChart>
      </Grafico>

      <Grafico titulo="Reservas por día" className="lg:col-span-2">
        <LineChart data={datos.porDia} margin={marco}>
          <CartesianGrid stroke={REJILLA} vertical={false} />
          <XAxis dataKey="fecha" {...eje} />
          <YAxis allowDecimals={false} {...eje} />
          <Tooltip {...globo} />
          <Line dataKey="total" name="Reservas" stroke={OSCURO} strokeWidth={3} />
        </LineChart>
      </Grafico>
    </div>
  );
}
