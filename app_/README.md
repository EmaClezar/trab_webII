# APP – Gestão de Espaços (Next.js)

## Como rodar
1. A API precisa estar rodando em http://localhost:3001 (veja o README da `api_`).
2. `npm install`
3. (opcional) copie `.env.local.example` para `.env.local` se a API estiver em outro endereço.
4. `npm run dev` → http://localhost:3000
5. Login: `admin@unesc.br` / `senha definida em ADMIN_PASSWORD` (criado com `npm run seed` na API)

## Estrutura
- `src/pages/login.js` – login
- `src/pages/admin/index.js` – painel com menu
- `src/pages/admin/<entidade>/` – `index.js` (lista), `create.js`, `read/[id].js`, `update/[id].js`, `delete/[id].js`
- `src/config/entities.js` – campos, colunas e filtros de cada entidade
- `src/components/` – lista, formulário, detalhes, exclusão, menu e proteção de rota
- `src/services/api.js` – Axios com token JWT
