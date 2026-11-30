import { useEffect, useState } from 'react';
import api from '@/services/api';
import { entities } from '@/config/entities';

// Carrega as listas das entidades referenciadas (ex.: empresas, espaços, usuários)
// para exibir nomes no lugar de IDs e preencher <select>.
export default function useLookups(entity) {
  const [lookups, setLookups] = useState({});

  useEffect(() => {
    const refs = [
      ...new Set(
        [...entity.fields, ...(entity.filters || [])].filter((f) => f.type === 'ref').map((f) => f.ref)
      ),
    ];
    if (refs.length === 0) return;

    Promise.all(
      refs.map(async (r) => {
        const cfg = entities[r];
        const { data } = await api.get(cfg.endpoint);
        const options = data.map((d) => ({ value: d.id, label: cfg.labelOf(d) }));
        return [r, { options, map: Object.fromEntries(options.map((o) => [o.value, o.label])) }];
      })
    )
      .then((entries) => setLookups(Object.fromEntries(entries)))
      .catch(() => {});
  }, [entity]);

  return lookups;
}
