import Link from 'next/link';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import api, { errorMessage } from '@/services/api';
import useLookups from '@/hooks/useLookups';
import { toInputDateTime } from '@/utils/format';

// Serve para criar (sem id) e editar (com id)
export default function EntityForm({ entity, id }) {
  const router = useRouter();
  const lookups = useLookups(entity);
  const editing = Boolean(id);
  const [values, setValues] = useState(null);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function init() {
      if (!editing) {
        const initial = {};
        entity.fields.forEach((f) => {
          initial[f.name] = f.default !== undefined ? f.default : f.type === 'checkbox' ? false : '';
        });
        setValues(initial);
        return;
      }
      try {
        const { data } = await api.get(`${entity.endpoint}/${id}`);
        const initial = {};
        entity.fields.forEach((f) => {
          const v = data[f.name];
          if (f.type === 'password') initial[f.name] = '';
          else if (f.type === 'checkbox') initial[f.name] = Boolean(v);
          else if (f.type === 'datetime') initial[f.name] = toInputDateTime(v);
          else initial[f.name] = v ?? '';
        });
        setValues(initial);
      } catch (err) {
        setError(errorMessage(err));
      }
    }
    init();
  }, [entity, id, editing]);

  function setField(name, value) {
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSaving(true);

    const payload = {};
    for (const f of entity.fields) {
      let v = values[f.name];
      if (f.type === 'password' && !v) continue; // mantém a senha atual
      if (f.type === 'checkbox') v = Boolean(v);
      else if (f.type === 'number' || f.numeric) v = v === '' ? undefined : Number(v);
      else if (f.type === 'datetime') v = v ? new Date(v).toISOString() : undefined;
      else if (f.type === 'ref' && v === '') v = null;
      payload[f.name] = v;
    }

    try {
      if (editing) await api.put(`${entity.endpoint}/${id}`, payload);
      else await api.post(entity.endpoint, payload);
      router.push(entity.route);
    } catch (err) {
      setError(errorMessage(err));
      setSaving(false);
    }
  }

  function renderInput(f) {
    const value = values[f.name];
    const common = { id: f.name, required: f.type === 'password' ? !editing : f.required };

    if (f.type === 'select' || f.type === 'ref') {
      const options = f.type === 'ref' ? lookups[f.ref]?.options || [] : f.options;
      return (
        <select {...common} value={value} onChange={(e) => setField(f.name, e.target.value)}>
          <option value="">{f.required ? 'Selecione...' : '— Nenhum —'}</option>
          {options.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      );
    }
    if (f.type === 'textarea') {
      return <textarea {...common} rows={3} value={value} onChange={(e) => setField(f.name, e.target.value)} />;
    }
    if (f.type === 'checkbox') {
      return <input id={f.name} type="checkbox" checked={value} onChange={(e) => setField(f.name, e.target.checked)} />;
    }
    const type = f.type === 'datetime' ? 'datetime-local' : f.type;
    return <input {...common} type={type} min={f.min} value={value} onChange={(e) => setField(f.name, e.target.value)} />;
  }

  return (
    <>
      <div className="page-head">
        <h1>{editing ? `Editar ${entity.singular.toLowerCase()}` : `Novo(a) ${entity.singular.toLowerCase()}`}</h1>
      </div>

      {error && <p className="alert alert-error">{error}</p>}

      {values && (
        <form className="card form" onSubmit={handleSubmit}>
          {entity.fields.map((f) => (
            <div key={f.name} className={f.type === 'checkbox' ? 'field field-check' : 'field'}>
              <label htmlFor={f.name}>
                {f.label}
                {f.required && ' *'}
              </label>
              {renderInput(f)}
              {f.hint && <small>{f.hint}</small>}
            </div>
          ))}
          <div className="form-actions">
            <button className="btn" type="submit" disabled={saving}>
              {saving ? 'Salvando...' : 'Salvar'}
            </button>
            <Link href={entity.route} className="btn btn-outline">Cancelar</Link>
          </div>
        </form>
      )}
    </>
  );
}
