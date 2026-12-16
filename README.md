
# Cadastro de Produtos

Aplicação web para consulta, cadastro e edição de produtos, desenvolvida como parte de um teste técnico.

## Tecnologias

- Python
- FastAPI
- SQLAlchemy
- PostgreSQL
- React
- TypeScript
- Vite
- CSS
- Pytest

## Pré-requisitos

- Python 3.14
- Node.js 24
- PostgreSQL
- Git

## Banco de dados

Na raiz do projeto, execute o script `banco.sql`:

```bash
psql -U postgres -h localhost -d postgres -v ON_ERROR_STOP=1 -f banco.sql
```

O script cria o banco `cadastro_produtos` e a tabela `produtos`, incluindo as restrições e os valores padrão dos campos.

## Back-end

Acesse a pasta da API:

```bash
cd api
```

Crie o ambiente virtual:

```bash
python -m venv .venv
```

Ative o ambiente virtual.

Windows (Git Bash):

```bash
source .venv/Scripts/activate
```

Linux ou macOS:

```bash
source .venv/bin/activate
```

Instale as dependências:

```bash
python -m pip install -r requirements.txt
```

Crie o arquivo `.env` a partir do `.env.example`:

```bash
cp .env.example .env
```

Configure as variáveis de conexão de acordo com seu ambiente:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=sua_senha
DB_NAME=cadastro_produtos
```

Execute a API:

```bash
python -m uvicorn main:app --reload
```

A API estará disponível em:

- http://localhost:8000

Documentação interativa:

- http://localhost:8000/docs

## Front-end

Em outro terminal, a partir da raiz do projeto:

```bash
cd web
npm ci
npm run dev
```

A aplicação estará disponível em:

- http://localhost:5173

A URL da API está centralizada no arquivo `web/src/api.ts`.

## Endpoints

| Método | Rota | Descrição |
| --- | --- | --- |
| GET | /produtos | Lista os produtos |
| GET | /produtos?q=nome | Busca produtos pelo nome |
| POST | /produtos | Cadastra um produto |
| PUT | /produtos/{id} | Atualiza um produto |

Exemplo de corpo para cadastro e edição:

```json
{
  "nome": "Polpa de Morango",
  "preco": "12.90",
  "ativo": true
}
```

O nome é obrigatório e o preço deve ser maior que zero. A edição de um produto inexistente retorna HTTP 404.

O ID e a data de cadastro são gerados automaticamente pelo banco de dados.

## Testes

Na pasta `api`, com o ambiente virtual ativo e o banco de dados configurado, execute:

```bash
python -m pytest -v
```

Os testes verificam a listagem de produtos e a rejeição de dados inválidos no cadastro, sem alterar os registros existentes.

Para verificar o front-end:

```bash
cd web
npm run lint
npm run build
```

## Autor

Cleiton Oliveira
