import Balon from './Balon';

const FRASES = [
  'Grass A',
  'Grass B',
  'Básquet',
  'De 30 minutos a 2 horas',
  'Balón con tu DNI',
  'Horarios en vivo',
];

// Cinta que corre sin parar. La lista va dos veces para que no se note el salto.
export default function Marquesina() {
  return (
    <div className="overflow-x-clip py-2">
      <div className="bg-lima text-noche -rotate-1 overflow-hidden py-3 shadow-xl">
        <div className="animate-marquesina flex w-max">
          {[0, 1].map((copia) => (
            <ul key={copia} aria-hidden={copia === 1} className="flex shrink-0">
              {FRASES.map((frase) => (
                <li key={frase} className="font-titulo flex items-center gap-4 px-4 text-xl uppercase">
                  {frase}
                  <Balon className="size-6" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}
