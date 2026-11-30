# API – Gestão de Espaços

Node + Express + Mongoose + Swagger (UNESC – Desenvolvimento de Aplicações II)

## Como rodar
1. Tenha o MongoDB rodando (local: `mongodb://127.0.0.1:27017`) ou use uma URI do MongoDB Atlas.
2. `npm install`
3. Copie `.env.example` para `.env` e ajuste `MONGO_URI` se precisar.
4. `npm run seed`  → cria o admin (`admin@unesc.br` / `senha definida em ADMIN_PASSWORD`)
5. `npm run dev`   → API em http://localhost:3001 e Swagger em http://localhost:3001/api-docs

> Para testar no Swagger sem token, coloque `REQUIRE_AUTH=false` no `.env`.
> Com `REQUIRE_AUTH=true`: faça `POST /auth/login`, copie o `token` e clique em **Authorize**.

## Rotas (prefixo /api)
| Entidade | Rota | Arquivo | Coleção |
|---|---|---|---|
| Usuários | /users | usersRoutes.js | usuarios |
| Empresas | /companies | companiesRoutes.js | empresas |
| Espaços | /spaces | spacesRoutes.js | espacos |
| Disponibilidades | /availability | spaceAvailabilityRoutes.js | disponibilidades |
| Reservas | /bookings | bookingsRoutes.js | reservas |
| Login | /auth/login | authRoutes.js | – |

Cada uma tem: `GET /`, `GET /:id`, `POST /`, `PUT /:id`, `DELETE /:id`.
Filtros no `GET /`: `?name=` (busca parcial), `?date=YYYY-MM-DD` (quando há data) e filtros exatos
(`role`, `type`, `status`, `space_id`, `user_id`, `day_of_week`...).

## Divisão em equipe
Cada membro assume 1 arquivo em `src/routes/` (+ seu Model em `src/models/`) e a documentação Swagger
(comentário `@swagger` no topo do arquivo).
