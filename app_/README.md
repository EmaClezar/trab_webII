# Interface web – Gestão de Espaços

Consulte o [README principal](../README.md) para os requisitos, configuração do ambiente, instalação e execução de todo o projeto.

A interface usa Next.js 14 e React 18. Configure `app_/.env.local` com `NEXT_PUBLIC_API_URL` apontando para a API, instale as dependências com `npm ci` e execute `npm run dev`. A aplicação estará em `http://localhost:3000`.

O painel oferece gerenciamento de usuários, empresas, espaços, disponibilidades e reservas. O login é feito pela API e o token JWT é usado nas chamadas autenticadas.
