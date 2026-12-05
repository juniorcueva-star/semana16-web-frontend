// Route handler de inicio de sesión: el token se guarda en una cookie httpOnly
// y nunca llega al JavaScript del navegador.
import { entrarCon } from '@/lib/entrar';

export async function POST(request) {
  return entrarCon(request, 'auth/login', 2_000);
}
