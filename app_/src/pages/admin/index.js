import Link from 'next/link';
import AdminLayout from '@/components/AdminLayout';
import { entityList } from '@/config/entities';

export default function Admin() {
  return (
    <AdminLayout>
      <div className="page-head">
        <h1>Painel Administrativo</h1>
      </div>
      <p className="muted">Escolha um cadastro para gerenciar:</p>
      <div className="grid">
        {entityList.map((e) => (
          <Link key={e.key} href={e.route} className="card menu-card">
            <strong>{e.title}</strong>
            <span>Listar, cadastrar, editar e excluir</span>
          </Link>
        ))}
      </div>
    </AdminLayout>
  );
}
