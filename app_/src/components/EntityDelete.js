import Link from 'next/link';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import api, { errorMessage } from '@/services/api';
import useLookups from '@/hooks/useLookups';
import { formatValue } from '@/utils/format';

export default function EntityDelete({ entity, id }) {
  const router = useRouter();
  const lookups = useLookups(entity);
  const [item, setItem] = useState(null);
  const [error, setError] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    api
      .get(`${entity.endpoint}/${id}`)
      .then(({ data }) => setItem(data))
      .catch((err) => setError(errorMessage(err)));
  }, [entity, id]);

  async function confirmDelete() {
    setDeleting(true);
    try {
      await api.delete(`${entity.endpoint}/${id}`);
      router.push(entity.route);
    } catch (err) {
      setError(errorMessage(err));
      setDeleting(false);
    }
  }

  const fields = entity.fields.filter((f) => !f.hideInDetail).slice(0, 4);

  return (
    <>
      <div className="page-head">
        <h1>Excluir {entity.singular.toLowerCase()}</h1>
      </div>
      {error && <p className="alert alert-error">{error}</p>}
      {item && (
        <div className="card">
          <p className="alert alert-warn">Tem certeza que deseja excluir este registro? Essa ação não pode ser desfeita.</p>
          <dl className="details">
            {fields.map((f) => (
              <div key={f.name}>
                <dt>{f.label}</dt>
                <dd>{formatValue(f, item[f.name], lookups)}</dd>
              </div>
            ))}
          </dl>
          <div className="form-actions">
            <button className="btn btn-danger" onClick={confirmDelete} disabled={deleting}>
              {deleting ? 'Excluindo...' : 'Sim, excluir'}
            </button>
            <Link href={entity.route} className="btn btn-outline">Cancelar</Link>
          </div>
        </div>
      )}
    </>
  );
}
