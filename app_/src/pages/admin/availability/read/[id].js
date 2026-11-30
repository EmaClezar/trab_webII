import { useRouter } from 'next/router';
import AdminLayout from '@/components/AdminLayout';
import EntityDetail from '@/components/EntityDetail';
import { entities } from '@/config/entities';

export default function Page() {
  const { id } = useRouter().query;
  return (
    <AdminLayout>
      {id && <EntityDetail entity={entities.availability} id={id} />}
    </AdminLayout>
  );
}
