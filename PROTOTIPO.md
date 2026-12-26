# Protótipo — Projeto 2

**Autor:** Kayky Cajui

## O produto

Um sistema para **controlar os clientes de uma locadora de veículos** que permite **cadastrar, listar e remover clientes** com nome, CPF e e-mail.

## Telas do fluxo principal

1. **Clientes**: lista de clientes (nome, CPF e e-mail) com o total no título.
2. **Novo cliente**: formulário com erro logo abaixo de cada campo e aviso de resultado ao lado do botão.
3. **Remover cliente**: confirmação que diz o nome do cliente, e aviso de resultado junto da lista.

## Os três problemas do Projeto 1 que este projeto resolve

| # | Problema (do REL_HEURISTICA.md) | Heurística | Gravidade | Como resolvo |
|---|---|---|---|---|
| 2 | Erros de validação aparecem longe do campo, um de cada vez | 9 — Ajudar a reconhecer, diagnosticar e corrigir erros | 3 | **Já aplicado no código** (`Campo.jsx` e `FormCliente.jsx`): todos os erros aparecem de uma vez, cada um logo abaixo do campo, com `aria-describedby`, e o foco vai ao primeiro campo errado |
| 1 | O aviso de sucesso/erro aparece no topo da página, longe de onde a pessoa agiu | 1 — Visibilidade do estado do sistema | 3 | **Já aplicado no código** (`App.jsx`): há um `<Aviso />` dentro do cartão do formulário e outro no cartão da lista, perto do botão apertado |
| 5 | As listas não têm busca nem filtro | 7 — Flexibilidade e eficiência de uso | 2 | **Planejado**: campo de busca por nome ou CPF acima da tabela (próximo passo do projeto) |

## Wireframe e componentes

![Wireframe no papel](docs/s7/wireframe.jpg)

- Componentes: `App`, `Cabecalho`, `Aviso`, `FormCliente` (usa `Campo`), `ListaClientes` (usa `ItemCliente`).
- Estado e onde ele mora: a lista `clientes` e o `aviso` moram em `App`, o pai comum do formulário e da lista. O texto de cada campo (`nome`, `cpf`, `email`) e os `erros` moram em `FormCliente`.

## Link do Figma
(https://www.figma.com/make/vz8caOQUn6wP9PjA2XEux8/Hover-Reveal-Card?t=KMWW6V7EHG8KBBtb-1)

## Teste com uma pessoa

- Quem testou: colega de outro curso, que não conhecia o projeto nem tinha visto o código.
- Tarefa: cadastrar um cliente e depois remover outro, sem nenhuma explicação.
- Onde travou 1: ao preencher o CPF, ficou em dúvida se podia digitar com pontos e traço ou só os números, e errou o tamanho na primeira tentativa. O erro "O CPF precisa ter 11 dígitos." apareceu junto do campo e ela corrigiu sozinha, mas só depois de errar.
  → Vou formatar o CPF automaticamente enquanto a pessoa digita (000.000.000-00) e deixar o exemplo dentro do campo, para ela não precisar adivinhar.
