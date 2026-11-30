import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import NavAdmin from './NavAdmin';

// Protege as páginas /admin: sem token, volta para o login.
export default function AdminLayout({ children }) {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem('token')) router.replace('/login');
    else setReady(true);
  }, [router]);

  if (!ready) return null;

  return (
    <>
      <NavAdmin />
      <main className="container">{children}</main>
    </>
  );
}
