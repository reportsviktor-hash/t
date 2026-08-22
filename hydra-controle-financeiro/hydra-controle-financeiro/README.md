# Hydra — Controle Financeiro (esqueleto visual)

Esqueleto de front-end em Next.js (Node.js) + Tailwind CSS + componentes no
padrão shadcn/ui, para controle financeiro mensal (receitas, despesas fixas
e despesas variáveis).

Este é apenas o **esqueleto visual**: login e cadastro funcionam de forma
simulada com `localStorage` (para já permitir múltiplos usuários com dados
isolados) e não há back-end/banco de dados real ainda. Isso vem na próxima
etapa de integração.

## Como rodar

```bash
npm install
npm run dev
```

Acesse http://localhost:3000 — você será redirecionado para `/login`.
Crie uma conta em "Criar conta" e explore. Ao cadastrar, alguns lançamentos
de exemplo são criados no mês atual para facilitar a visualização das telas.

## Estrutura

- `app/login`, `app/cadastro` — telas de autenticação.
- `app/(dashboard)/visao-geral` — 3 cards (receita, despesas, investir) + saldo.
- `app/(dashboard)/lancamentos` — abas Receita / Despesa Fixa / Despesa
  Variável, cada uma com formulário de cadastro, tabela de registros e
  gráfico de pizza por categoria.
- `lib/finance-context.tsx` — estado global (usuário, mês selecionado,
  lançamentos, % de investimento), hoje persistido em `localStorage` por
  usuário. É o ponto de troca quando entrarmos na integração com uma API real.
- `lib/mock-data.ts` — categorias pré-cadastradas por tipo de lançamento.
- `components/ui` — componentes reutilizáveis no padrão shadcn/ui (button,
  input, select, tabs, table, dialog, slider etc).

## Responsividade

- Em telas `md` (tablets) para cima, o menu lateral fica sempre visível e
  fixo (`sticky`) na altura total da tela, mesmo quando o conteúdo rola.
- Abaixo disso (mobile/tablet estreito), o menu vira uma gaveta lateral
  acionada pelo ícone de hambúrguer no topo, com um fundo escurecido atrás
  e fecha sozinha ao navegar para outra tela.
- Cards, formulário, tabela e gráfico se reorganizam em coluna única no
  mobile e ganham mais colunas conforme a tela cresce (tablet/desktop).
- As abas de lançamentos rolam horizontalmente em telas bem estreitas para
  não quebrar o layout.

## Correções nesta versão

- Corrigido: o menu lateral não preenchia 100% da altura ao rolar a página
  (ficava "cortado" perto do rodapé). Agora ele usa `sticky` e acompanha a
  altura da tela corretamente.
- Corrigido: ao recarregar a página logado, havia um flash rápido para a
  tela de login antes de abrir a Visão Geral (redirecionamento disparava
  antes da sessão salva terminar de carregar).

## Próximos passos (integração)

- Substituir `finance-context.tsx` por chamadas a uma API (Node.js/Express
  ou Next API routes) com banco de dados (ex: Postgres + Prisma).
- Autenticação real (hash de senha, sessão/JWT).
- Repetição automática de receita principal e despesas fixas entre meses.
