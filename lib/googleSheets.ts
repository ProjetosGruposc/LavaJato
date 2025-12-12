// =======================================
// GOOGLE SHEETS SERVICE - LAVAJATO
// =======================================

async function gsGet<T>(params: Record<string, string>) {
  const qs = new URLSearchParams(params).toString();
  const res = await fetch(`/api/gs?${qs}`);
  return (await res.json()) as T;
}

async function gsPost<T>(body: any) {
  const res = await fetch(`/api/gs`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  return (await res.json()) as T;
}

// =======================================
// TIPOS
// =======================================
export type Usuario = {
  id: string;
  usuario: string;
  senha: string;
  role: 'ADMIN' | 'OPERADOR';
};

export type Cliente = {
  id: string;
  nome: string;
  telefone: string;
  data_cadastro: string;
};

export type Veiculo = {
  id: string;
  cliente_id: string;
  placa: string;
  modelo: string;
  marca: string;
  cor: string;
};

// =======================================
// SERVICE
// =======================================
export const googleSheets = {
  // HEALTH
  health: () =>
    gsGet<{ success: boolean; message: string }>({ action: 'health' }),

  // USUÁRIOS
  listarUsuarios: () =>
    gsGet<Usuario[]>({ action: 'usuarios' }),

  // CLIENTES
  listarClientes: () =>
    gsGet<Cliente[]>({ action: 'clientes' }),

  addCliente: (cliente: Cliente) =>
    gsPost<{ success: boolean }>({
      action: 'addCliente',
      data: cliente,
    }),

  // VEÍCULOS
  listarVeiculos: () =>
    gsGet<Veiculo[]>({ action: 'veiculos' }),

  addVeiculo: (veiculo: Veiculo) =>
    gsPost<{ success: boolean }>({
      action: 'addVeiculo',
      data: veiculo,
    }),
};
