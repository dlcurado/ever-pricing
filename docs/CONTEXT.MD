# CONTEXT – Como pensar o projeto Ever Trade Pricing

Este arquivo orienta **como raciocinar sobre o sistema** e **como encaixar mudanças** entre backend, BFF e frontend.  
É o mapa mental que evita que desenvolvedores (humanos ou IAs) se percam.

---

## 1. Visão geral em camadas

O Ever Trade Pricing é organizado em três camadas principais, todas conteinerizadas via Docker:

1. **Backend (API principal) – NestJS + TypeORM + PostgreSQL**
   - Fonte da **verdade do domínio e das regras de negócio**.
   - Responsável por:
     - Entidades, relacionamentos e persistência.
     - Cálculos de custos, encargos, benefícios e P&L.
     - Exposição de endpoints CRUD e de cálculo.

2. **BFF (Backend For Frontend) – NestJS**
   - Camada de **orquestração e composição de dados**.
   - Responsável por:
     - Consumir endpoints do backend via HTTP.
     - Agrupar e transformar dados em formatos otimizados para o frontend.
     - Minimizar a quantidade de chamadas que o frontend precisa fazer.

3. **Frontend – React + Vite + TypeScript**
   - Camada de **interface e experiência do usuário**.
   - Responsável por:
     - Fluxos de criação, edição e visualização de propostas.
     - Telas de visualização de P&L por mês e região.
     - Interações (troca de mês, filtros, ajustes visuais).

**Princípio central:**  
Toda regra de negócio que afeta o P&L deve estar no **backend**.  
O BFF apenas rearranja/combina os dados, e o frontend apenas apresenta.

---

## 2. Fluxo principal de uso (proposta de ponta a ponta)

### 2.1 Criação de proposta

1. Usuário inicia a criação de uma **Proposal**.
2. Informa:
   - Cliente (Client).
   - Empresa contratante (Ever Trade ou Ever Promo).
   - Tipo de contrato (TP ou CLT).
   - Duração (12, 24 ou 36 meses).
3. Configura os **Parameters** da proposta:
   - Fee de administração.
   - Reserva trabalhista.
   - ISS.
   - Taxa financeira mensal (ajuste pelo DDL).

**Responsabilidade das camadas:**
- Backend:
  - Validar consistência das combinações (tipo de contrato, duração, empresa).
  - Persistir a Proposal e seus Parameters.
- BFF:
  - Expor um endpoint simplificado para criar/editar proposta se necessário.
- Frontend:
  - Formular e enviar o payload de criação/edição ao BFF.

---

### 2.2 Configuração de ramp-up de headcount por região

1. Usuário define **MonthlyLaborAllocation**:
   - Para cada região relevante:
     - Headcount no mês 1, mês 2, mês 3, etc.
   - O usuário pode definir apenas alguns pontos (ex.: mês 1, 3 e 6).
2. O sistema **interpola**:
   - Meses sem definição explícita herdam o último valor anterior definido.
   - Exemplo:
     - Mês 1: 10 pessoas.
     - Mês 3: 20 pessoas.
     - Mês 6: 30 pessoas.
     - Resultado:
       - Mês 1: 10, Mês 2: 10, Mês 3: 20, Mês 4: 20, Mês 5: 20, Mês 6: 30.

**Responsabilidade das camadas:**
- Backend:
  - Implementar a lógica de interpolação do ramp-up.
  - Garantir consistência de dados (meses válidos, regiões válidas, etc.).
- BFF:
  - Podem existir endpoints que já tragam o ramp-up interpolado por região/mês para consumo direto.
- Frontend:
  - Oferecer UI para edição dos pontos de ramp-up e visualização do resultado.

---

### 2.3 Cálculo de custos por região e por mês

Para cada combinação de **proposta + região + mês**, o backend calcula:

- Custos de **mão de obra**:
  - Salário base (piso CCT) por cargo/região.
  - Encargos agrupados (INSS, FAP/SAT, férias, 13º, rescisão, FGTS, etc.).
- Custos de **benefícios**:
  - VR, VA, plano odontológico, convênio médico, PLR, dissídio, etc.
- **Itens de custo direto** (CostItems):
  - PCMSO, seguro de vida, cesta de natal, e outros configurados.

Esses cálculos levam em conta:
- Headcount naquele mês/região (via MonthlyLaborAllocation com interpolação).
- Parâmetros financeiros da proposta (fee, reserva, etc., se aplicarem).

**Responsabilidade das camadas:**
- Backend:
  - Lógica completa de cálculo, centralizada e testável.
  - Funções/serviços claramente isolados para:
    - Cálculo de encargos.
    - Cálculo de benefícios.
    - Composição de custo total por colaborador/região/mês.
- BFF:
  - Fornecer endpoints de “P&L por proposta” já agrupando:
    - Dados por mês.
    - Dados por região.
    - Totais consolidados.
- Frontend:
  - Consumir esses dados para construir as visualizações de tabela/gráficos.

---

### 2.4 Composição do P&L da proposta

A partir dos custos calculados, o backend gera:

- Custo total de mão de obra (por mês, por região e consolidado).
- Custo total de itens diretos.
- Valor base da proposta.
- Valor com ISS.
- Ajuste financeiro pelo DDL via taxa financeira mensal.
- Valor final da proposta (por mês e/ou consolidado conforme a modelagem).

**Responsabilidade das camadas:**
- Backend:
  - Centralizar a fórmula do P&L (idealmente num serviço dedicado).
  - Permitir reuso consistente desta fórmula em diferentes endpoints.
- BFF:
  - Disponibilizar endpoints de:
    - P&L detalhado.
    - Resumo de P&L (para cards de resumo, dashboards, etc.).
- Frontend:
  - Apresentar:
    - Tabelas por mês x região.
    - Cards/resumos (margem, custo total, etc.) conforme necessidade.

---

## 3. Princípios de design e decisão

Esses princípios orientam qualquer mudança no sistema.

### 3.1 Fonte da verdade

- **Backend é a fonte da verdade do domínio.**
  - Qualquer mudança em regra de cálculo ou definição de entidade deve começar aqui.
- BFF nunca deve redefinir lógica de negócio; apenas combinar dados.
- Frontend nunca deve “recalcular” P&L; apenas consumir resultados calculados pelo backend.

### 3.2 Separação clara de responsabilidades

- **Backend:**
  - Entidades, relações, regras de cálculo, validações de negócio.
- **BFF:**
  - Tradução de necessidades da tela para chamadas ao backend.
  - Composição de payloads de retorno orientados à UI.
- **Frontend:**
  - Fluxo de interação e apresentação visual.
  - Gerenciamento de estado da interface (filtros, seleção de mês, etc.).

Quando houver dúvida **onde implementar algo**, a ordem de prioridade é:
1. Backend (se for regra de negócio).
2. BFF (se for orquestração/agrupamento).
3. Frontend (se for puramente visual/UX).

---

### 3.3 Evolução incremental

- Novas funcionalidades devem ser quebradas em **passos pequenos**, por exemplo:
  - 1º: criar endpoint no backend.
  - 2º: expor no BFF de forma consolidada.
  - 3º: consumir no frontend com UI mínima.
- A cada passo:
  - Evitar mudanças desnecessárias em arquivos não relacionados.
  - Manter testes de Postman atualizados (sempre que endpoints mudarem).

---

## 4. Regras gerais para alterações

Sempre que for propor ou implementar uma mudança, seguir esta mentalidade:

### 4.1 Perguntas que devem ser respondidas antes

1. **Essa mudança altera alguma regra de negócio?**
   - Sim → mexer no backend, e atualizar `DOMAIN.md` se for conceito relevante.
2. **Essa mudança é só sobre como o frontend consome dados?**
   - Sim → provavelmente BFF + frontend.
3. **Essa mudança impacta como os dados são mostrados, mas não sua essência?**
   - Sim → normalmente é só frontend (layout, UX, filtros, etc.).

### 4.2 Consistência de P&L

- Qualquer mudança que possa alterar:
  - valores de P&L,
  - composição de custos,
  - fórmula de cálculo,

  deve ser:
  - analisada no backend,
  - documentada em `DOMAIN.md` (regra de negócio),
  - registrada em `CHANGELOG_CONTEXT.md`.

---

## 5. Contexto de UX das telas principais

### 5.1 Tela de listagem de propostas (alto nível)

- Lista de propostas com:
  - Cliente.
  - Empresa contratante.
  - Tipo de contrato.
  - Duração.
  - Alguns indicadores básicos (opcional, conforme evolução).
- Ação principal: abrir a **tela de detalhe da proposta**.

### 5.2 Tela de detalhe da proposta (foco atual)

Esta é a tela crítica no momento:

- Deve permitir:
  - Selecionar o mês (seletor de mês).
  - Visualizar colunas por região.
  - Ver, para o mês selecionado:
    - Grupos de custos (mão de obra, encargos, benefícios, itens diretos).
  - Visualizar resumo de P&L:
    - Custos totais por grupo.
    - Valor base, ISS, ajuste DDL, valor final.

**Implica em:**
- BFF precisa fornecer um endpoint que:
  - Dado um `proposalId`:
    - traga estrutura pronta para montar a tela (regiões, meses, custos por grupo).
- Backend precisa fornecer dados sintéticos suficientes para P&L mensal/regional.

---

## 6. Relação com a planilha original

O sistema tem a planilha como referência **conceitual**, não técnica.

- Abas como **TIME CAMPO** servem de modelo mental:
  - Mês x Região.
  - Headcount.
  - Custos por categoria.
- Objetivo do sistema:
  - Reproduzir a lógica, mas de forma:
    - mais robusta,
    - menos propensa a erro,
    - mais fácil de simular cenários.

Ao migrar regras da planilha para o sistema:
- Sempre validar:
  - Se a lógica foi traduzida corretamente para o backend.
  - Se a tela oferece uma visão equivalente ou melhor.

---

## 7. Como este arquivo deve ser usado por IAs e desenvolvedores

- Antes de qualquer tarefa de desenvolvimento:
  - Ler este `CONTEXT.md` para entender **onde** a mudança provavelmente deve acontecer.
- Em conjunto com:
  - `PROJECT.md` para entender o **objetivo de negócio**.
  - `DOMAIN.md` para entender os **conceitos e entidades**.
  - `ARCHITECTURE.md` para entender **a organização técnica**.

Quando uma mudança for feita que altere o fluxo geral (ex.: nova tela importante, nova forma de visualizar P&L, mudança relevante de interação entre camadas), este arquivo deve ser revisado e ajustado.

---