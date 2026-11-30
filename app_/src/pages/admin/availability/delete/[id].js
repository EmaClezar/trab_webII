import { useRouter } from 'next/router';
import AdminLayout from '@/components/AdminLayout';
import EntityDelete from '@/components/EntityDelete';
import { entities } from '@/config/entities';

export default function Page() {
  const { id } = useRouter().query;
  return (
    <AdminLayout>
      {id && <EntityDelete entity={entities.availability} id={id} />}
    </AdminLayout>
  );
}
