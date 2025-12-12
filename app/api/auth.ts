import { googleSheets } from '@/lib/googleSheets';

export async function login(usuario: string, senha: string) {
  const usuarios = await googleSheets.listarUsuarios();

  if (!Array.isArray(usuarios)) return null;

  const user = usuarios.find((u: any) => {
    const usuarioSheet = String(u.usuario ?? '')
      .normalize('NFKC')
      .trim()
      .toLowerCase();

    const senhaSheet = String(u.senha ?? '')
      .normalize('NFKC')
      .replace(/\s/g, '') // remove QUALQUER espaço invisível
      .trim();

    const usuarioInput = usuario
      .normalize('NFKC')
      .trim()
      .toLowerCase();

    const senhaInput = String(senha)
      .normalize('NFKC')
      .replace(/\s/g, '')
      .trim();

    return usuarioSheet === usuarioInput && senhaSheet === senhaInput;
  });

  if (!user) return null;

  return {
    id: user.id,
    usuario: user.usuario,
    role: user.role,
  };
}
