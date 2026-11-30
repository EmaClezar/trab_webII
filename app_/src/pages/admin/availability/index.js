import AdminLayout from '@/components/AdminLayout';
import EntityList from '@/components/EntityList';
import { entities } from '@/config/entities';

export default function Page() {
  return (
    <AdminLayout>
      <EntityList entity={entities.availability} />
    </AdminLayout>
  );
}
