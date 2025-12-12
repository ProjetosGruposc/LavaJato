'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { login } from '@/app/api/auth';

export default function LoginPage() {
  const router = useRouter();
  const [usuario, setUsuario] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    setErro('');
    setLoading(true);

    try {
      console.log('Tentando login:', usuario);

      const user = await login(usuario, senha);

      console.log('Resposta login:', user);

      if (!user) {
        setErro('Usuário ou senha inválidos');
        setLoading(false);
        return;
      }

      localStorage.setItem('user', JSON.stringify(user));

      console.log('Login OK, redirecionando...');
      router.push('/dashboard');

    } catch (err) {
      console.error('Erro no login:', err);
      setErro('Erro inesperado no login');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex h-screen items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded shadow w-80">
        <h1 className="text-xl font-bold mb-4 text-center">
          Lavajato - Login
        </h1>

        {erro && (
          <p className="text-red-500 text-sm mb-2">{erro}</p>
        )}

        <input
          placeholder="Usuário"
          className="w-full border p-2 mb-2"
          value={usuario}
          onChange={e => setUsuario(e.target.value)}
        />

        <input
          placeholder="Senha"
          type="password"
          className="w-full border p-2 mb-4"
          value={senha}
          onChange={e => setSenha(e.target.value)}
        />

        <button
          onClick={handleLogin}
          disabled={loading}
          className="w-full bg-blue-600 text-white p-2 rounded disabled:opacity-50"
        >
          {loading ? 'Entrando...' : 'Entrar'}
        </button>
      </div>
    </div>
  );
}
