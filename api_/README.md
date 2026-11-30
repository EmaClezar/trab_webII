# API – Gestão de Espaços

Consulte o [README principal](../README.md) para os requisitos, configuração do ambiente, instalação e execução de todo o projeto.

A API usa Node.js, Express e Mongoose com MongoDB. Para desenvolvimento, configure `api_/.env`, instale as dependências com `npm ci` e execute `npm run dev`. A documentação Swagger estará em `http://localhost:3001/api-docs`.

As rotas ficam sob `/api`: `/auth/login`, `/users`, `/companies`, `/spaces`, `/availability` e `/bookings`. As rotas de dados exigem token JWT por padrão; `REQUIRE_AUTH=false` é destinado somente a testes locais.
