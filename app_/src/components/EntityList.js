import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import api, { errorMessage } from '@/services/api';
import useLookups from '@/hooks/useLookups';
import { formatValue } from '@/utils/format';

export default function EntityList({ entity }) {
  const lookups = useLookups(entity);
  const [items, setItems] = useState([]);
  const [filters, setFilters] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(
    async (f) => {
      setLoading(true);
      setError('');
      try {
        const params = Object.fromEntries(Object.entries(f).filter(([, v]) => v !== ''));
        const { data } = await api.get(entity.endpoint, { params });
        setItems(data);
      } catch (err) {
        setError(errorMessage(err));
      } finally {
        setLoading(false);
      }
    },
    [entity]
  );

  useEffect(() => {
    setFilters({});
    load({});
  }, [load]);

  const fieldDefs = [...entity.fields, ...(entity.extra || [])];
  const columns = entity.columns.map((c) => fieldDefs.find((f) => f.name === c));

  function renderFilter(f) {
    const value = filters[f.name] ?? '';
    const onChange = (e) => setFilters({ ...filters, [f.name]: e.target.value });
    if (f.type === 'select' || f.type === 'ref') {
      const options = f.type === 'ref' ? lookups[f.ref]?.options || [] : f.options;
      return (
        <select value={value} onChange={onChange}>
          <option value="">Todos</option>
          {options.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      );
    }
    return <input type={f.type === 'date' ? 'date' : 'text'} value={value} onChange={onChange} />;
  }

  return (
    <>
      <div className="page-head">
        <h1>{entity.title}</h1>
        <Link href={`${entity.route}/create`} className="btn">+ Novo(a) {entity.singular.toLowerCase()}</Link>
      </div>

      <form
        className="filters card"
        onSubmit={(e) => {
          e.preventDefault();
          load(filters);
        }}
      >
        {entity.filters.map((f) => (
          <label key={f.name}>
            {f.label}
            {renderFilter(f)}
          </label>
        ))}
        <div className="filters-actions">
          <button className="btn" type="submit">Filtrar</button>
          <button
            className="btn btn-outline"
            type="button"
            onClick={() => {
              setFilters({});
              load({});
            }}
          >
            Limpar
          </button>
        </div>
      </form>

      {error && <p className="alert alert-error">{error}</p>}

      <div className="card table-wrap">
        <table>
          <thead>
            <tr>
              {columns.map((c) => (
                <th key={c.name}>{c.label}</th>
              ))}
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr><td colSpan={columns.length + 1}>Carregando...</td></tr>
            )}
            {!loading && items.length === 0 && (
              <tr><td colSpan={columns.length + 1}>Nenhum registro encontrado.</td></tr>
            )}
            {!loading &&
              items.map((item) => (
                <tr key={item.id}>
                  {columns.map((c) => (
                    <td key={c.name}>{formatValue(c, item[c.name], lookups)}</td>
                  ))}
                  <td className="actions">
                    <Link href={`${entity.route}/read/${item.id}`}>Detalhes</Link>
                    <Link href={`${entity.route}/update/${item.id}`}>Editar</Link>
                    <Link href={`${entity.route}/delete/${item.id}`} className="danger">Excluir</Link>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
