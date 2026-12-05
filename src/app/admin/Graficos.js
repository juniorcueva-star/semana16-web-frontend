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

const ORO = '#d6b36a';
const VERDE = '#3ecf7c';

const eje = { stroke: '#a9b4a8', fontSize: 12, tickLine: false };
const globo = {
  contentStyle: { background: '#0d1a14', border: '1px solid #2a3d31', borderRadius: 12 },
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
          <CartesianGrid stroke="#2a3d31" vertical={false} />
          <XAxis dataKey="nombre" {...eje} />
          <YAxis allowDecimals={false} {...eje} />
          <Tooltip {...globo} />
          <Bar dataKey="total" name="Reservas" fill={ORO} radius={[8, 8, 0, 0]} />
        </BarChart>
      </Grafico>

      <Grafico titulo="Reservas por hora">
        <BarChart data={datos.porHora} margin={marco}>
          <CartesianGrid stroke="#2a3d31" vertical={false} />
          <XAxis dataKey="hora" {...eje} />
          <YAxis allowDecimals={false} {...eje} />
          <Tooltip {...globo} />
          <Bar dataKey="total" name="Reservas" fill={VERDE} radius={[8, 8, 0, 0]} />
        </BarChart>
      </Grafico>

      <Grafico titulo="Reservas por día" className="lg:col-span-2">
        <LineChart data={datos.porDia} margin={marco}>
          <CartesianGrid stroke="#2a3d31" vertical={false} />
          <XAxis dataKey="fecha" {...eje} />
          <YAxis allowDecimals={false} {...eje} />
          <Tooltip {...globo} />
          <Line dataKey="total" name="Reservas" stroke={ORO} strokeWidth={2} />
        </LineChart>
      </Grafico>
    </div>
  );
}
