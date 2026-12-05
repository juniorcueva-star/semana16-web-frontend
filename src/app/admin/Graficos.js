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

const LIMA = '#c6f36b';
const VERDE = '#4ee08a';

const eje = { stroke: '#bcd0c1', fontSize: 12, tickLine: false };
const globo = {
  contentStyle: { background: '#08231a', border: '1px solid #2c5944', borderRadius: 12 },
  cursor: { fill: 'rgba(214,179,106,0.08)' },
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
          <CartesianGrid stroke="#2c5944" vertical={false} />
          <XAxis dataKey="nombre" {...eje} />
          <YAxis allowDecimals={false} {...eje} />
          <Tooltip {...globo} />
          <Bar dataKey="total" name="Reservas" fill={LIMA} radius={[8, 8, 0, 0]} />
        </BarChart>
      </Grafico>

      <Grafico titulo="Reservas por hora">
        <BarChart data={datos.porHora} margin={marco}>
          <CartesianGrid stroke="#2c5944" vertical={false} />
          <XAxis dataKey="hora" {...eje} />
          <YAxis allowDecimals={false} {...eje} />
          <Tooltip {...globo} />
          <Bar dataKey="total" name="Reservas" fill={VERDE} radius={[8, 8, 0, 0]} />
        </BarChart>
      </Grafico>

      <Grafico titulo="Reservas por día" className="lg:col-span-2">
        <LineChart data={datos.porDia} margin={marco}>
          <CartesianGrid stroke="#2c5944" vertical={false} />
          <XAxis dataKey="fecha" {...eje} />
          <YAxis allowDecimals={false} {...eje} />
          <Tooltip {...globo} />
          <Line dataKey="total" name="Reservas" stroke={LIMA} strokeWidth={2} />
        </LineChart>
      </Grafico>
    </div>
  );
}
