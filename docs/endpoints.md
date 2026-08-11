# Endpoints - Biblioteca Digital API

## Livros

### Cadastrar Livro

**Método:** POST

**Endpoint:**

```http
/livros
```

**Descrição:**

Realiza o cadastro de um novo livro.

---

### Consultar Livros

**Método:** GET

**Endpoint:**

```http
/livros
```

**Descrição:**

Retorna a lista de livros cadastrados.

---

### Buscar Livro por ID

**Método:** GET

**Endpoint:**

```http
/livros/{id}
```

**Descrição:**

Retorna os dados de um livro específico.

---

### Atualizar Livro

**Método:** PUT

**Endpoint:**

```http
/livros/{id}
```

**Descrição:**

Atualiza os dados de um livro cadastrado.

---

### Excluir Livro

**Método:** DELETE

**Endpoint:**

```http
/livros/{id}
```

**Descrição:**

Remove um livro do sistema.

---

## Leitores

### Cadastrar Leitor

**Método:** POST

**Endpoint:**

```http
/leitores
```

**Descrição:**

Realiza o cadastro de um novo leitor.

---

### Consultar Leitores

**Método:** GET

**Endpoint:**

```http
/leitores
```

**Descrição:**

Retorna a lista de leitores cadastrados.

---

### Buscar Leitor por ID

**Método:** GET

**Endpoint:**

```http
/leitores/{id}
```

**Descrição:**

Retorna os dados de um leitor específico.

---

### Atualizar Leitor

**Método:** PUT

**Endpoint:**

```http
/leitores/{id}
```

**Descrição:**

Atualiza os dados de um leitor cadastrado.

---

### Excluir Leitor

**Método:** DELETE

**Endpoint:**

```http
/leitores/{id}
```

**Descrição:**

Remove um leitor do sistema.

---

## Empréstimos

### Registrar Empréstimo

**Método:** POST

**Endpoint:**

```http
/emprestimos
```

**Descrição:**

Registra um novo empréstimo vinculando um livro a um leitor.

**Regras aplicadas:**

- O livro deve existir.
- O leitor deve existir.
- O livro deve estar disponível para empréstimo.
- A data prevista de devolução será calculada automaticamente pela API considerando 15 dias corridos.

---

### Consultar Empréstimos

**Método:** GET

**Endpoint:**

```http
/emprestimos
```

**Descrição:**

Retorna a lista de empréstimos cadastrados.

---

### Buscar Empréstimo por ID

**Método:** GET

**Endpoint:**

```http
/emprestimos/{id}
```

**Descrição:**

Retorna os dados de um empréstimo específico.

---

### Registrar Devolução

**Método:** PUT

**Endpoint:**

```http
/emprestimos/{id}/devolucao
```

**Descrição:**

Registra a devolução do livro,atualiza o empréstimo e altera o status do livro para disponível.

---