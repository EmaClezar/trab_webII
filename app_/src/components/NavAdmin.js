import Link from 'next/link';
import { useRouter } from 'next/router';
import { entityList } from '@/config/entities';

export default function NavAdmin() {
  const router = useRouter();

  function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    router.replace('/login');
  }

  const isActive = (href) => (href === '/admin' ? router.pathname === '/admin' : router.pathname.startsWith(href));

  return (
    <nav className="nav">
      <span className="nav-brand">Gestão de Espaços</span>
      <div className="nav-links">
        <Link href="/admin" className={isActive('/admin') ? 'active' : ''}>Início</Link>
        {entityList.map((e) => (
          <Link key={e.key} href={e.route} className={isActive(e.route) ? 'active' : ''}>
            {e.title}
          </Link>
        ))}
      </div>
      <button className="btn btn-outline" onClick={logout}>Sair</button>
    </nav>
  );
}
