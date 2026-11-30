// Configuração de cada entidade. Os componentes genéricos (lista, formulário,
// detalhes e exclusão) leem este arquivo para montar as telas.

export const DAYS = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
const dayOptions = DAYS.map((label, value) => ({ value, label }));

const roleOptions = [
  { value: 'ADMIN', label: 'Administrador' },
  { value: 'CLIENT', label: 'Cliente' },
  { value: 'RECEPTION', label: 'Recepção' },
];
const typeOptions = [
  { value: 'COWORKING', label: 'Coworking' },
  { value: 'LAB', label: 'Laboratório' },
  { value: 'MEETING_ROOM', label: 'Sala de reunião' },
];
const statusOptions = [
  { value: 'PENDING', label: 'Pendente' },
  { value: 'APPROVED', label: 'Aprovada' },
  { value: 'REJECTED', label: 'Rejeitada' },
  { value: 'CANCELLED', label: 'Cancelada' },
];
const createdAt = { name: 'created_at', label: 'Criado em', type: 'datetime' };

export const entities = {
  users: {
    key: 'users',
    title: 'Usuários',
    singular: 'Usuário',
    endpoint: '/users',
    route: '/admin/users',
    labelOf: (d) => `${d.name} (${d.email})`,
    fields: [
      { name: 'name', label: 'Nome', type: 'text', required: true },
      { name: 'email', label: 'E-mail', type: 'email', required: true },
      { name: 'password', label: 'Senha', type: 'password', hint: 'Na edição, deixe em branco para manter a atual', hideInDetail: true },
      { name: 'role', label: 'Perfil', type: 'select', options: roleOptions, required: true, default: 'CLIENT' },
      { name: 'cpf_cnpj', label: 'CPF/CNPJ', type: 'text' },
      { name: 'company_id', label: 'Empresa', type: 'ref', ref: 'companies' },
    ],
    extra: [createdAt],
    columns: ['name', 'email', 'role', 'company_id'],
    filters: [
      { name: 'name', label: 'Nome', type: 'text' },
      { name: 'role', label: 'Perfil', type: 'select', options: roleOptions },
      { name: 'date', label: 'Criado em', type: 'date' },
    ],
  },

  companies: {
    key: 'companies',
    title: 'Empresas',
    singular: 'Empresa',
    endpoint: '/companies',
    route: '/admin/companies',
    labelOf: (d) => d.corporate_name,
    fields: [
      { name: 'corporate_name', label: 'Razão social', type: 'text', required: true },
      { name: 'trade_name', label: 'Nome fantasia', type: 'text' },
      { name: 'cnpj', label: 'CNPJ', type: 'text', required: true },
      { name: 'phone', label: 'Telefone', type: 'text' },
    ],
    extra: [createdAt],
    columns: ['corporate_name', 'trade_name', 'cnpj', 'phone'],
    filters: [
      { name: 'name', label: 'Razão social', type: 'text' },
      { name: 'date', label: 'Criada em', type: 'date' },
    ],
  },

  spaces: {
    key: 'spaces',
    title: 'Espaços',
    singular: 'Espaço',
    endpoint: '/spaces',
    route: '/admin/spaces',
    labelOf: (d) => d.name,
    fields: [
      { name: 'name', label: 'Nome', type: 'text', required: true },
      { name: 'type', label: 'Tipo', type: 'select', options: typeOptions, required: true, default: 'MEETING_ROOM' },
      { name: 'capacity', label: 'Capacidade', type: 'number', required: true, min: 1 },
      { name: 'description', label: 'Descrição', type: 'textarea' },
      { name: 'is_active', label: 'Ativo', type: 'checkbox', default: true },
    ],
    columns: ['name', 'type', 'capacity', 'is_active'],
    filters: [
      { name: 'name', label: 'Nome', type: 'text' },
      { name: 'type', label: 'Tipo', type: 'select', options: typeOptions },
    ],
  },

  availability: {
    key: 'availability',
    title: 'Disponibilidades',
    singular: 'Disponibilidade',
    endpoint: '/availability',
    route: '/admin/availability',
    labelOf: (d) => `${DAYS[d.day_of_week]} ${d.start_time}-${d.end_time}`,
    fields: [
      { name: 'space_id', label: 'Espaço', type: 'ref', ref: 'spaces', required: true },
      { name: 'day_of_week', label: 'Dia da semana', type: 'select', options: dayOptions, numeric: true, required: true },
      { name: 'start_time', label: 'Início', type: 'time', required: true },
      { name: 'end_time', label: 'Fim', type: 'time', required: true },
      { name: 'is_external_allowed', label: 'Permite público externo', type: 'checkbox', default: false },
    ],
    columns: ['space_id', 'day_of_week', 'start_time', 'end_time', 'is_external_allowed'],
    filters: [
      { name: 'space_id', label: 'Espaço', type: 'ref', ref: 'spaces' },
      { name: 'day_of_week', label: 'Dia da semana', type: 'select', options: dayOptions },
    ],
  },

  bookings: {
    key: 'bookings',
    title: 'Reservas',
    singular: 'Reserva',
    endpoint: '/bookings',
    route: '/admin/bookings',
    labelOf: (d) => `Reserva ${d.id}`,
    fields: [
      { name: 'space_id', label: 'Espaço', type: 'ref', ref: 'spaces', required: true },
      { name: 'user_id', label: 'Usuário', type: 'ref', ref: 'users', required: true },
      { name: 'start_datetime', label: 'Início', type: 'datetime', required: true },
      { name: 'end_datetime', label: 'Fim', type: 'datetime', required: true },
      { name: 'status', label: 'Status', type: 'select', options: statusOptions, default: 'PENDING', required: true },
      { name: 'rejection_reason', label: 'Motivo da rejeição', type: 'textarea', hint: 'Obrigatório quando o status for Rejeitada' },
    ],
    extra: [createdAt],
    columns: ['space_id', 'user_id', 'start_datetime', 'end_datetime', 'status'],
    filters: [
      { name: 'space_id', label: 'Espaço', type: 'ref', ref: 'spaces' },
      { name: 'user_id', label: 'Usuário', type: 'ref', ref: 'users' },
      { name: 'status', label: 'Status', type: 'select', options: statusOptions },
      { name: 'date', label: 'Data de início', type: 'date' },
    ],
  },
};

export const entityList = Object.values(entities);
