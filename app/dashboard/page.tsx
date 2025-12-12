'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const data = localStorage.getItem('user');
    if (!data) {
      router.push('/login');
    } else {
      setUser(JSON.parse(data));
    }
  }, []);

  if (!user) return null;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">
        Dashboard Lavajato
      </h1>

      <p className="mt-2">
        Usuário logado: <b>{user.usuario}</b>
      </p>

      <p>
        Perfil: <b>{user.role}</b>
      </p>
    </div>
  );
}
