import AdminLayout from '@/components/AdminLayout';
import EntityForm from '@/components/EntityForm';
import { entities } from '@/config/entities';

export default function Page() {
  return (
    <AdminLayout>
      <EntityForm entity={entities.availability} />
    </AdminLayout>
  );
}
