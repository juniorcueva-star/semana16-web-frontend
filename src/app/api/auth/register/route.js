// Registro de alumnos: igual que el login, el token se guarda en una cookie httpOnly.
import { entrarCon } from '@/lib/entrar';

export async function POST(request) {
  // Es el único envío grande: lleva la foto del DNI.
  return entrarCon(request, 'auth/register', 1_000_000);
}
