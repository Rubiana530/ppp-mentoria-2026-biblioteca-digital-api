# Modelo de Dados

## Livro

| Campo | Tipo | Obrigatório | Observação |
|--------|------|-------------|------------|
| id | Integer | Sim | Gerado automaticamente pela API |
| titulo | String | Sim | Máximo de 200 caracteres |
| autor | String | Sim | Máximo de 150 caracteres |
| isbn | String | Sim | Deve ser único |
| anoPublicacao | Integer | Sim | Não pode ser maior que o ano atual |
| categoria | String | Sim | Ex.: Tecnologia, Romance, História |
| disponível| Boolean | Sim | Gerado automaticamente pela API (true = disponível / false = emprestado) |

## Leitor

| Campo | Tipo | Obrigatório | Observação |
|--------|------|-------------|------------|
| id | Integer | Sim | Gerado automaticamente pela API |
| nome | String | Sim | Máximo de 150 caracteres |
| email | String | Sim | Deve possuir formato válido e ser único |
| telefone | String | Sim | Deve possuir formato válido |
| cpf | String | Sim | Deve possuir formato válido e ser único |

## Emprestimo

| Campo | Tipo | Obrigatório | Observação |
|--------|------|-------------|------------|
| id | Integer | Sim | Gerado automaticamente pela API |
| livroId | Integer | Sim | O livro deve existir para que o empréstimo seja realizado |
| leitorId | Integer | Sim | O leitor deve existir para que o empréstimo seja realizado |
| dataEmprestimo | Date | Sim | Data em que o empréstimo foi realizado |
| dataPrevistaDevolucao | Date | Sim | Gerada automaticamente pela API considerando 15 dias corridos |
| dataDevolucao | Date | Não | Preenchida automaticamente pela API no momento da devolução |
| status | String | Sim | Exemplo: ATIVO ou DEVOLVIDO |
