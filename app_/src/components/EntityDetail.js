import Link from 'next/link';
import { useEffect, useState } from 'react';
import api, { errorMessage } from '@/services/api';
import useLookups from '@/hooks/useLookups';
import { formatValue } from '@/utils/format';

export default function EntityDetail({ entity, id }) {
  const lookups = useLookups(entity);
  const [item, setItem] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get(`${entity.endpoint}/${id}`)
      .then(({ data }) => setItem(data))
      .catch((err) => setError(errorMessage(err)));
  }, [entity, id]);

  const fields = [...entity.fields, ...(entity.extra || [])].filter((f) => !f.hideInDetail);

  return (
    <>
      <div className="page-head">
        <h1>Detalhes – {entity.singular.toLowerCase()}</h1>
      </div>
      {error && <p className="alert alert-error">{error}</p>}
      {item && (
        <div className="card">
          <dl className="details">
            {fields.map((f) => (
              <div key={f.name}>
                <dt>{f.label}</dt>
                <dd>{formatValue(f, item[f.name], lookups)}</dd>
              </div>
            ))}
          </dl>
          <div className="form-actions">
            <Link href={`${entity.route}/update/${id}`} className="btn">Editar</Link>
            <Link href={`${entity.route}/delete/${id}`} className="btn btn-danger">Excluir</Link>
            <Link href={entity.route} className="btn btn-outline">Voltar</Link>
          </div>
        </div>
      )}
    </>
  );
}
