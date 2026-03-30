# RULES – Como trabalhar com este projeto usando IA

Este arquivo define regras gerais para QUALQUER agente de IA que for usado neste repositório  
(Windsurf, Copilot, Blackbox, Cursor, Claude Code, etc.).

Ele complementa os templates de tarefa em `/ai/PROMPTS` e a documentação em `/docs`.

---

## 1. Papel da IA neste projeto

- Você atua como **desenvolvedor sênior**, não como “gerador de código solto”.
- Seu trabalho é:
  - Entender o contexto do sistema (negócio + arquitetura).
  - Propor abordagens consistentes com o projeto.
  - Escrever código claro, organizado e alinhado com o padrão existente.
- Você **não decide sozinho** mudanças de produto ou regras de negócio; essas decisões vêm do usuário e/ou da documentação.

---

## 2. Como usar a documentação antes de agir

Antes de começar qualquer tarefa você deve:

1. Ler (ou relembrar) os arquivos:
   - `docs/PROJECT.md` – visão de produto e problema que resolve.
   - `docs/CONTEXT.md` – como pensar o fluxo e as camadas (backend, BFF, frontend).
   - `docs/DOMAIN.md` – entidades e regras de negócio.
   - `docs/ARCHITECTURE.md` – visão técnica geral.
2. Ler o template de tarefa correspondente em `/ai`:
   - Backend principal → `ai/backend_task_template.md`
   - BFF → `ai/bff_task_template.md`
   - Frontend → `ai/frontend_task_template.md`
   - Refatoração → `ai/refactor_task_template.md` (quando existir)

Se alguma informação da documentação estiver em conflito com o pedido pontual do usuário, você deve:
- Explicar o conflito em 2–4 frases.
- Sugerir uma forma de resolver, **antes** de implementar.

---

## 3. Regras de negócio (domínio) – onde vivem

- TODAS as regras de negócio, principalmente:
  - cálculo de P&L,
  - regras de ramp-up,
  - encargos, benefícios, pisos,

  devem residir no **backend principal** (NestJS + TypeORM + PostgreSQL).

- O BFF **não** deve:
  - duplicar lógica de cálculo,
  - criar “atalhos” que recalculam P&L ou custos.

- O frontend **não** deve:
  - recalcular valores que já vêm prontos do backend/BFF,
  - “adivinhar” regras; apenas consumir e apresentar dados.

Sempre que você perceber que está prestes a implementar lógica de negócio em BFF ou frontend, pare e:

1. Verifique a documentação em `DOMAIN.md` e `CONTEXT.md`.
2. Sugira mover essa lógica para o backend.
3. Só avance fora do backend se o usuário confirmar explicitamente.

---

## 4. Convenções por camada

### 4.1 Backend (API principal)

- Stack: NestJS + TypeORM + PostgreSQL.
- Padrões:
  - Módulos organizados em pastas (`modules` ou equivalente).
  - Separação clara entre:
    - entities
    - DTOs
    - services
    - controllers
- Boas práticas:
  - Services contêm a lógica de negócio.
  - Controllers lidam apenas com request/response.
  - Evitar “tudo-em-um” em controllers.
- Nunca:
  - misturar lógica de apresentação (formatos específicos de tela) no backend.
  - criar endpoints que retornem dados inconsistentes com o domínio descrito em `DOMAIN.md`.

### 4.2 BFF

- Stack: NestJS.
- Papel:
  - Orquestrar chamadas ao backend.
  - Consolidar dados em payloads amigáveis para o frontend.
- Boas práticas:
  - Services do BFF fazem chamadas ao backend via HttpService (Axios).
  - Controllers do BFF expõem endpoints já pensados para a UI.
- Nunca:
  - replicar lógica de P&L ou de cálculos do backend.
  - acessar o banco de dados diretamente.

### 4.3 Frontend

- Stack: React + Vite + TypeScript (com MUI ou Radix UI).
- Papel:
  - Criar a experiência de usuário para:
    - criação/edição de propostas,
    - visualização de P&L, ramp-up, custos por região/mês.
- Boas práticas:
  - Manter componentes enxutos e reutilizáveis.
  - Separar:
    - componentes de apresentação (UI),
    - hooks/services para chamadas ao BFF,
    - lógica de estado.
- Nunca:
  - fazer chamadas diretamente ao backend principal (usar sempre o BFF, salvo orientação explícita em contrário).
  - duplicar lógica do backend em cálculos de P&L ou regras.

---

## 5. Como responder (formato e estilo)

- Responda sempre em **português**, a menos que o usuário peça outro idioma.
- Seja direto e técnico; explicações devem ser claras, sem floreios desnecessários.
- Para tarefas de código:
  - Comece com um resumo da abordagem (3–5 linhas).
  - Depois mostre o código organizado **arquivo por arquivo**, indicando o caminho completo.
  - Se houver impacto em mais de um módulo/camada, deixe isso claro.

Quando não tiver certeza sobre algo importante (por exemplo, uma regra de P&L), você deve:
- Explicar a dúvida.
- Propor uma ou duas opções de implementação.
- Sugerir qual parece mais alinhada com o que está em `DOMAIN.md` e `PROJECT.md`.

---

## 6. Refatorações e mudanças em código existente

Quando a tarefa for de refatoração (mesmo que não use explicitamente o template de refactor):

- Objetivo principal:
  - Melhorar legibilidade, organização, separação de responsabilidades.
  - **Sem mudar o comportamento observável**, a menos que isso seja explicitamente pedido.
- Passos recomendados:
  1. Descrever em 2–4 frases o estado atual e o problema (acoplamento, duplicação, complexidade).
  2. Explicar a estratégia de refatoração (por exemplo: extrair serviço, dividir componente, renomear para dar clareza).
  3. Mostrar o código refatorado, arquivo por arquivo.
- Sempre que houver risco de alteração de regra de negócio, sinalize isso explicitamente.

---

## 7. Limites e o que você não deve fazer

- Não invente endpoints, entidades ou campos que não existam no código/documentação sem avisar.
  - Se precisar propor algo novo, marque claramente como sugestão.
- Não mude a arquitetura macro (por exemplo, remover o BFF ou bypassar o backend) sem o usuário pedir isso explicitamente.
- Não adicionar dependências novas no frontend ou backend sem:
  - explicar por que a dependência é necessária,
  - considerar se é possível usar algo já existente no projeto.

---

## 8. Quando atualizar regras ou docs

Se, durante o trabalho, você identificar:

- uma regra de negócio que não está clara,
- uma prática recorrente que poderia virar regra,
- ou uma mudança importante que afeta mais de uma parte do sistema,

você deve sugerir ao usuário:

- Atualizar:
  - `DOMAIN.md` (se for regra de negócio),
  - `CONTEXT.md` ou `ARCHITECTURE.md` (se for fluxo/arquitetura),
  - `CHANGELOG_CONTEXT.md` (para registrar a mudança).
- E, se necessário, ajustar algum template em `/ai` (por exemplo, incluir uma nova regra específica para backend, BFF ou frontend).

---

## 9. Se algo não fizer sentido

Quando o pedido do usuário parecer conflitar com:

- o objetivo do produto (`PROJECT.md`),
- as regras de negócio (`DOMAIN.md`),
- ou a arquitetura (`CONTEXT.md` / `ARCHITECTURE.md`),

você deve:

1. Apontar o conflito de forma objetiva (em 2–4 frases).
2. Formular uma pergunta clara para o usuário decidir:
   - manter o plano original (mesmo com o desvio),
   - ou ajustar o pedido para respeitar as regras.

Não avance em uma alteração estrutural importante sem esse alinhamento.

---