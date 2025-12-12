'use client';

import { useEffect, useState } from 'react';
import { googleSheets, Cliente } from '@/lib/googleSheets';
import { UserPlus, Phone, User } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function ClientesPage() {
  const router = useRouter();

  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState('');

  // ===============================
  // Proteção de rota
  // ===============================
  useEffect(() => {
    if (!localStorage.getItem('user')) {
      router.push('/login');
    }
  }, [router]);

  // ===============================
  // Carregar clientes
  // ===============================
  async function carregar() {
    const data = await googleSheets.listarClientes();
    if (Array.isArray(data)) setClientes(data);
  }

  // ===============================
  // Salvar cliente
  // ===============================
  async function salvar() {
    if (!nome.trim()) {
      setErro('Informe o nome do cliente');
      return;
    }

    setErro('');
    setLoading(true);

    await googleSheets.addCliente({
      id: Date.now().toString(),
      nome: nome.trim(),
      telefone: telefone.trim(),
      data_cadastro: new Date().toISOString(),
    });

    setNome('');
    setTelefone('');
    setLoading(false);
    carregar();
  }

  useEffect(() => {
    carregar();
  }, []);

  // ===============================
  // Formatar data (UI)
  // ===============================
  function formatarData(data: string) {
    if (!data) return '';
    return new Date(data).toLocaleString('pt-BR', {
      dateStyle: 'short',
    });
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto">
        {/* HEADER */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Clientes
          </h1>
          <p className="text-gray-500">
            Cadastro e gerenciamento de clientes
          </p>
        </div>

        {/* FORMULÁRIO */}
        <div className="bg-white rounded-xl shadow p-6 mb-8">
          <h2 className="text-lg font-semibold text-black mb-4 flex items-center gap-2">
            <UserPlus size={20} />
            Novo Cliente
          </h2>

          {erro && (
            <div className="bg-red-100 text-red-700 p-3 rounded mb-4">
              {erro}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <User className="absolute left-3 top-3 text-black" />
              <input
                className="pl-10 border text-black rounded-lg p-3 w-full focus:ring-2 focus:ring-blue-500"
                placeholder="Nome do cliente"
                value={nome}
                onChange={e => setNome(e.target.value)}
              />
            </div>

            <div className="relative">
              <Phone className="absolute left-3 top-3 text-black" />
              <input
                className="pl-10 border rounded-lg p-3 text-black w-full focus:ring-2 focus:ring-blue-500"
                placeholder="Telefone"
                value={telefone}
                onChange={e => setTelefone(e.target.value)}
              />
            </div>

            <button
              onClick={salvar}
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-6 py-3 flex items-center justify-center gap-2 disabled:opacity-60"
            >
              <UserPlus size={18} />
              {loading ? 'Salvando...' : 'Cadastrar'}
            </button>
          </div>
        </div>

        {/* LISTA */}
        <div className="bg-white rounded-xl shadow overflow-hidden text-black">
          <table className="w-full">
            <thead className="bg-gray-50 text-black">
              <tr>
                <th className="p-4 text-left">Nome</th>
                <th className="p-4 text-left">Telefone</th>
                <th className="p-4 text-left">Cadastro</th>
              </tr>
            </thead>
            <tbody>
              {clientes.map(c => (
                <tr
                  key={c.id}
                  onClick={() =>
                    router.push(`/clientes/${c.id}/veiculos`)
                  }
                  className="border-t hover:bg-blue-50 cursor-pointer transition"
                >
                  <td className="p-4 font-medium">{c.nome}</td>
                  <td className="p-4">{c.telefone}</td>
                  <td className="p-4 text-black">
                    {formatarData(c.data_cadastro)}
                  </td>
                </tr>
              ))}

              {clientes.length === 0 && (
                <tr>
                  <td
                    colSpan={3}
                    className="p-6 text-center text-black"
                  >
                    Nenhum cliente cadastrado
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
