'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { googleSheets, Cliente, Veiculo } from '@/lib/googleSheets';
import {
  Car,
  ArrowLeft,
  Plus,
  Hash,
  Palette,
  Factory,
} from 'lucide-react';

export default function VeiculosPage() {
  const { clienteId } = useParams();
  const router = useRouter();

  const [cliente, setCliente] = useState<Cliente | null>(null);
  const [veiculos, setVeiculos] = useState<Veiculo[]>([]);
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState('');

  // Form
  const [placa, setPlaca] = useState('');
  const [modelo, setModelo] = useState('');
  const [marca, setMarca] = useState('');
  const [cor, setCor] = useState('');

  // ===============================
  // Proteção de rota
  // ===============================
  useEffect(() => {
    if (!localStorage.getItem('user')) {
      router.push('/login');
    }
  }, [router]);

  // ===============================
  // Carregar cliente + veículos
  // ===============================
  async function carregar() {
    setLoading(true);

    const clientes = await googleSheets.listarClientes();
    const veiculosData = await googleSheets.listarVeiculos();

    if (Array.isArray(clientes)) {
      const c = clientes.find(c => c.id === clienteId);
      if (c) setCliente(c);
    }

    if (Array.isArray(veiculosData)) {
      setVeiculos(
        veiculosData.filter(v => v.cliente_id === clienteId)
      );
    }

    setLoading(false);
  }

  useEffect(() => {
    carregar();
  }, []);

  // ===============================
  // Salvar veículo
  // ===============================
  async function salvar() {
    if (!placa.trim() || !modelo.trim()) {
      setErro('Informe placa e modelo');
      return;
    }

    setErro('');
    setLoading(true);

    await googleSheets.addVeiculo({
      id: Date.now().toString(),
      cliente_id: clienteId as string,
      placa: placa.toUpperCase().trim(),
      modelo: modelo.trim(),
      marca: marca.trim(),
      cor: cor.trim(),
    });

    setPlaca('');
    setModelo('');
    setMarca('');
    setCor('');

    setLoading(false);
    carregar();
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto">
        {/* HEADER */}
        <div className="mb-6 flex items-center gap-4">
          <button
            onClick={() => router.push('/clientes')}
            className="flex items-center gap-2 text-blue-600 hover:underline"
          >
            <ArrowLeft size={18} />
            Voltar
          </button>
        </div>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Veículos
          </h1>
          {cliente && (
            <p className="text-gray-600 mt-1">
              Cliente: <b>{cliente.nome}</b> — {cliente.telefone}
            </p>
          )}
        </div>

        {/* FORM */}
        <div className="bg-white rounded-xl shadow p-6 mb-8">
          <h2 className="text-lg font-semibold text-black mb-4 flex items-center gap-2">
            <Plus size={18} />
            Novo Veículo
          </h2>

          {erro && (
            <div className="bg-red-100 text-red-700 p-3 rounded mb-4">
              {erro}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="relative">
              <Hash className="absolute left-3 top-3 text-black" />
              <input
                className="pl-10 border text-black rounded-lg p-3 w-full"
                placeholder="Placa"
                value={placa}
                onChange={e => setPlaca(e.target.value)}
              />
            </div>

            <div className="relative">
              <Car className="absolute left-3 top-3 text-black" />
              <input
                className="pl-10 border text-black rounded-lg p-3 w-full"
                placeholder="Modelo"
                value={modelo}
                onChange={e => setModelo(e.target.value)}
              />
            </div>

            <div className="relative">
              <Factory className="absolute left-3 top-3 text-black" />
              <input
                className="pl-10 border text-black rounded-lg p-3 w-full"
                placeholder="Marca"
                value={marca}
                onChange={e => setMarca(e.target.value)}
              />
            </div>

            <div className="relative">
              <Palette className="absolute left-3 top-3 text-black" />
              <input
                className="pl-10 border text-black rounded-lg p-3 w-full"
                placeholder="Cor"
                value={cor}
                onChange={e => setCor(e.target.value)}
              />
            </div>

            <button
              onClick={salvar}
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-6 py-3 flex items-center justify-center gap-2 disabled:opacity-60"
            >
              <Plus size={18} />
              Cadastrar
            </button>
          </div>
        </div>

        {/* LISTA */}
        <div className="bg-white rounded-xl shadow overflow-hidden text-black">
          <table className="w-full">
            <thead className="bg-gray-50 text-black">
              <tr>
                <th className="p-4 text-left">Placa</th>
                <th className="p-4 text-left">Modelo</th>
                <th className="p-4 text-left">Marca</th>
                <th className="p-4 text-left">Cor</th>
              </tr>
            </thead>
            <tbody>
              {veiculos.map(v => (
                <tr
                  key={v.id}
                  className="border-t hover:bg-gray-50"
                >
                  <td className="p-4 font-medium">{v.placa}</td>
                  <td className="p-4">{v.modelo}</td>
                  <td className="p-4">{v.marca}</td>
                  <td className="p-4">{v.cor}</td>
                </tr>
              ))}

              {veiculos.length === 0 && (
                <tr>
                  <td
                    colSpan={4}
                    className="p-6 text-center text-black"
                  >
                    Nenhum veículo cadastrado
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
