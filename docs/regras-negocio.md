# Regras de Negócio

## Livros

### RN01
O título do livro é obrigatório.

### RN02
O autor do livro é obrigatório.

### RN03
O ISBN do livro é obrigatório.

### RN04
Não será permitido cadastrar dois livros com o mesmo ISBN.

### RN05
O sistema não permitirá a exclusão de um livro que possua um empréstimo ativo.

### RN06
O ano de publicação não poderá ser maior que o ano atual.

## RN07 
A categoria do livro é obrigatória

---

## Leitor

### RN08
O nome do leitor é obrigatório.

### RN09
O e-mail é obrigatório.

### RN10
Não será permitido cadastrar dois leitores com o mesmo e-mail.

### RN11
O e-mail deverá possuir um formato válido.

### RN12
O Telefone do leitor é obrigatório.

### RN13
O telefone deverá possuir um formato válido.

### RN14
 O CPF do leitor é obrigatório.

### RN15
  Não será permitido cadastrar dois leitores com o mesmo CPF.

### RN16
 O CPF deverá possuir um formato válido.

---

## Empréstimos

### RN17
O livro deve existir para que o empréstimo seja realizado.

### RN18
O leitor deve existir para que o empréstimo seja realizado.

### RN19
O livro deve estar disponível para empréstimo.

### RN20
Ao realizar um empréstimo, a API deverá calcular automaticamente a data prevista de devolução considerando o prazo de 15 dias corridos.

### RN21
Ao registrar uma devolução, o livro deverá voltar ao status de disponível.

## RN22
O prazo máximo de empréstimo de um livro será de 15 dias corridos.

### RN23

A data prevista de devolução será gerada automaticamente pela API com base na data do empréstimo, considerando o prazo de 15 dias corridos.

### RN24
Não será permitido realizar um empréstimo para um livro que já esteja emprestado.

## RN25
Um leitor poderá possuir mais de um empréstimo ativo, desde que sejam livros diferentes.