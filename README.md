# Gestão de Espaços

Aplicação web para administrar usuários, empresas, espaços físicos, disponibilidades e reservas. O projeto é dividido em uma API REST e uma interface administrativa.

## Tecnologias

- **API:** Node.js, Express, Mongoose, MongoDB, JWT, bcryptjs e Swagger.
- **Interface:** Next.js 14, React 18 e Axios.
- **Documentação da API:** Swagger UI.

## Estrutura

```text
api_/   API REST, modelos MongoDB, autenticação e seed do administrador
app_/   interface web Next.js
```

Cada parte tem seu próprio `package.json` e deve ser instalada e executada no respectivo diretório.

## Requisitos

- Node.js 18.17 ou superior e npm.
- MongoDB local ou uma instância MongoDB Atlas acessível.

## Configuração

### API

No PowerShell:

```powershell
cd api_
Copy-Item .env.example .env
```

Edite `api_/.env` e defina os valores para o seu ambiente:

| Variável | Uso |
|---|---|
| `PORT` | Porta da API (padrão: `3001`). |
| `MONGO_URI` | URI de conexão ao MongoDB. O exemplo usa uma instância local. |
| `JWT_SECRET` | Segredo privado com pelo menos 32 caracteres para assinar tokens JWT. |
| `REQUIRE_AUTH` | Mantenha `true` para exigir autenticação nas rotas de dados. |
| `ADMIN_EMAIL` | E-mail da conta administrativa criada pelo seed. |
| `ADMIN_PASSWORD` | Senha escolhida para essa conta. |

Gere um segredo JWT localmente com:

```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Não compartilhe nem versione `api_/.env`. A API carrega esse arquivo quando iniciada a partir do diretório `api_`.

### Interface

No PowerShell:

```powershell
cd app_
Copy-Item .env.local.example .env.local
```

`NEXT_PUBLIC_API_URL` define o endereço base da API para a interface. O exemplo aponta para `http://localhost:3001/api`.

## Instalação e execução

Abra um terminal para cada serviço.

### 1. Iniciar a API

```powershell
cd api_
npm ci
npm run seed
npm run dev
```

O comando `seed` cria o administrador usando `ADMIN_EMAIL` e `ADMIN_PASSWORD` do arquivo `.env`. Se já existir um usuário com esse e-mail, ele não será recriado. A API fica disponível em `http://localhost:3001`; a documentação interativa fica em `http://localhost:3001/api-docs`.

### 2. Iniciar a interface web

```powershell
cd app_
npm ci
npm run dev
```

A aplicação fica disponível em `http://localhost:3000`. Entre com o e-mail e a senha configurados para o seed.

Para gerar a versão de produção da interface:

```powershell
cd app_
npm run build
npm start
```

## Funcionalidades

- Login com e-mail e senha; a API verifica a senha com bcrypt e retorna um token JWT.
- Painel administrativo com operações de listagem, consulta, criação, edição e exclusão para usuários, empresas, espaços, disponibilidades e reservas.
- Formulários com campos e referências entre entidades, por exemplo, reservas associadas a um espaço e a um usuário.
- Filtros de busca e por campos específicos, incluindo nome, tipo, perfil, status, espaço, usuário, dia da semana e data, conforme a entidade.
- Proteção por token JWT nas rotas de dados; o login permanece público.
- Especificação e exploração das rotas pela interface Swagger.

As rotas da API usam o prefixo `/api`: `/users`, `/companies`, `/spaces`, `/availability` e `/bookings`; a autenticação é feita em `/auth/login`. As rotas CRUD oferecem `GET /`, `GET /:id`, `POST /`, `PUT /:id` e `DELETE /:id`.

Para desenvolvimento local isolado, `REQUIRE_AUTH=false` desativa a verificação de autenticação nas rotas de dados. Não use essa opção em ambientes compartilhados ou de produção.
