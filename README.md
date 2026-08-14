# ppp-mentoria-2026-biblioteca-digital-api
# 📚 Biblioteca Digital API

Projeto de portfólio desenvolvido durante a Mentoria 2.0 em Testes de Software.

## 🎯 Objetivo

Desenvolver uma API REST para gerenciamento de uma Biblioteca Digital,
contemplando o cadastro e gerenciamento de livros, leitores, empréstimos
e devoluções.

O projeto tem como objetivo demonstrar conhecimentos em desenvolvimento
e testes de APIs REST, documentação, validação de regras de negócio,
execução de testes e aplicação de boas práticas de QA.

## 🚀 Funcionalidades

### 📖 Livros
- Cadastrar livro
- Listar livros
- Buscar livro por ID
- Atualizar livro
- Excluir livro

### 👤 Leitores
- Cadastrar leitor
- Listar leitores
- Buscar leitor por ID
- Atualizar leitor
- Excluir leitor

### 📚 Empréstimos
- Registrar empréstimo
- Listar empréstimos
- Registrar devolução
- Controlar disponibilidade dos livros

## 📋 Regras de negócio

### Livros
- Título é obrigatório.
- Autor é obrigatório.
- ISBN é obrigatório.
- Não é permitido cadastrar ISBN duplicado.
- O ano de publicação não pode ser maior que o ano atual.
- Categoria é obrigatória.
- O livro deve possuir controle de disponibilidade.

### Leitores
- Nome é obrigatório.
- E-mail é obrigatório e deve possuir formato válido.
- E-mail deve ser único.
- Telefone é obrigatório e deve possuir formato válido.
- CPF é obrigatório.
- CPF deve ser único.

### Empréstimos
- O livro deve existir para que um empréstimo seja realizado.
- O leitor deve existir.
- Um livro que já esteja emprestado não pode ser emprestado novamente.
- O prazo de empréstimo é de 15 dias corridos.
- A data prevista para devolução é calculada automaticamente pela API.
- Após a devolução, o livro deve voltar a ficar disponível.

## 🔗 Principais endpoints

### Livros

| Método | Endpoint | Descrição |
|---|---|---|
| POST | `/livros` | Cadastrar livro |
| GET | `/livros` | Listar livros |
| GET | `/livros/{id}` | Buscar livro por ID |
| PUT | `/livros/{id}` | Atualizar livro |
| DELETE | `/livros/{id}` | Excluir livro |

### Leitores

| Método | Endpoint | Descrição |
|---|---|---|
| POST | `/leitores` | Cadastrar leitor |
| GET | `/leitores` | Listar leitores |
| GET | `/leitores/{id}` | Buscar leitor por ID |
| PUT | `/leitores/{id}` | Atualizar leitor |
| DELETE | `/leitores/{id}` | Excluir leitor |

### Empréstimos

| Método | Endpoint | Descrição |
|---|---|---|
| POST | `/emprestimos` | Registrar empréstimo |
| GET | `/emprestimos` | Listar empréstimos |
| PUT | `/emprestimos/{id}/devolucao` | Registrar devolução |

## 🧪 Testes

Os testes funcionais da API foram executados inicialmente de forma manual
através do Swagger, validando códigos HTTP, dados retornados e regras de negócio.

Os casos de teste estão documentados no **GitHub Wiki**.

### Casos de teste realizados

- CT01 — Cadastrar livro com dados válidos
- CT02 — Listar livros
- CT03 — Buscar livro por ID
- CT04 — Atualizar livro por ID
- CT05 — Excluir livro por ID
- CT06 — Cadastrar leitor com dados válidos
- CT07 — Listar leitores
- CT08 — Buscar leitor por ID
- CT09 — Atualizar leitor
- CT10 — Excluir leitor
- CT11 — Registrar empréstimo
- CT12 — Listar empréstimos
- CT13 — Registrar devolução

Os testes incluem evidências dos resultados obtidos através de capturas
de tela do Swagger.

## 📖 Documentação da API

A API possui documentação através do **Swagger/OpenAPI**, permitindo
visualizar os endpoints, parâmetros, exemplos de requisição e respostas.

## 🛠️ Tecnologias e ferramentas

- JavaScript
- Node.js
- Express
- Swagger / OpenAPI
- Git
- GitHub
- Visual Studio Code

## ▶️ Como executar o projeto

### 1. Clonar o repositório

```bash
git clone https://github.com/Rubiana530/ppp-mentoria-2026-biblioteca-digital-api.git
2. Acessar a pasta do projeto
cd ppp-mentoria-2026-biblioteca-digital-api
3. Instalar as dependências
npm install
4. Executar a API
npm run dev
A API será executada localmente.
👩‍💻 Sobre o projeto
Este projeto faz parte do meu processo de formação e transição para a área
de Qualidade de Software (QA), desenvolvido durante a Mentoria 2.0 em Testes
de Software.
O projeto busca demonstrar, na prática, conhecimentos em testes de API,
validação de regras de negócio, análise de respostas HTTP, documentação,
registro de evidências e aplicação de boas práticas de qualidade.
