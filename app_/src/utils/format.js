export function formatValue(field, value, lookups = {}) {
  if (value === undefined || value === null || value === '') return '—';
  switch (field.type) {
    case 'ref':
      return lookups[field.ref]?.map[value] ?? value;
    case 'select':
      return field.options.find((o) => String(o.value) === String(value))?.label ?? value;
    case 'checkbox':
      return value ? 'Sim' : 'Não';
    case 'datetime':
      return new Date(value).toLocaleString('pt-BR');
    default:
      return String(value);
  }
}

// ISO -> valor do <input type="datetime-local"> (horário local)
export function toInputDateTime(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
}
