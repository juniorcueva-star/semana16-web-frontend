import MisDatos from './MisDatos';

export const metadata = { title: 'Mis datos' };

export default function PaginaMisDatos() {
  return (
    <>
      <h1 className="mb-5 text-4xl">Mis datos</h1>
      <MisDatos />
    </>
  );
}
