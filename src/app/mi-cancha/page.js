import MiCancha from './MiCancha';

export default async function PaginaMiCancha({ searchParams }) {
  const { nuevo } = await searchParams;
  return <MiCancha nuevo={Boolean(nuevo)} />;
}
