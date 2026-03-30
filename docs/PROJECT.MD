# Ever Trade Pricing – PROJECT

## 1. Nome e visão do produto

**Ever Trade Pricing** é um sistema web de precificação de propostas comerciais para empresas de serviços que operam com times alocados por região geográfica no Brasil, como a Ever Trade e a Ever Promo.

Ele substitui um processo manual baseado em planilhas Excel complexas por uma solução estruturada, rápida e confiável para montar propostas de P&L (Profit & Loss) com múltiplas variáveis regionais e contratuais, permitindo simulação e comparação de cenários de forma segura e repetível.

---

## 2. Problema que resolve

Empresas que vendem serviços baseados em equipes alocadas (promotores, supervisores de campo, etc.) precisam elaborar propostas comerciais com visão de P&L considerando variáveis altamente dinâmicas e heterogêneas:

- O salário base varia por região e sindicato (CCT).
- Os encargos sociais variam por empresa contratante e tipo de contrato.
- Benefícios como vale-refeição, vale-alimentação, convênio médico, PLR e outros variam por região.
- O headcount (quantidade de pessoas alocadas) costuma crescer progressivamente mês a mês (ramp-up) ao longo do contrato.

Sem o Ever Trade Pricing, o time comercial e financeiro precisa recorrer a planilhas Excel complexas, criando manualmente uma aba para cada combinação de região e período do contrato. Isso gera vários problemas:

- **Lentidão**: qualquer ajuste de cenário (mudança de headcount, de benefício ou de regra) exige refazer ou ajustar diversas abas manualmente.
- **Risco de erro**: a multiplicidade de fórmulas, referências cruzadas e versões de planilha aumenta a chance de erros silenciosos.
- **Baixa comparabilidade**: é difícil comparar rapidamente cenários diferentes de P&L entre regiões, períodos e tipos de contrato.
- **Baixa reprodutibilidade**: conhecimento “fica na planilha” e na cabeça de pessoas específicas, dificultando onboarding e padronização.

O sistema nasce para consolidar essas regras de negócio em um backend único, automatizar os cálculos e oferecer uma interface que permita criar, revisar e comparar propostas com muito mais segurança, transparência e velocidade.

---

## 3. Objetivo do sistema

### 3.1 Objetivo principal

Fornecer uma ferramenta centralizada, confiável e flexível para:

- Montar propostas comerciais completas com visão de P&L por região e por mês.
- Simular e ajustar cenários de headcount, custos e parâmetros financeiros com agilidade.
- Reduzir erros manuais e dependência de planilhas complexas.

### 3.2 Objetivos específicos

- Padronizar o cálculo de custos de mão de obra e benefícios por região e tipo de contrato.
- Facilitar a configuração e reuso de parâmetros financeiros (fee, reserva, ISS, taxa financeira).
- Tornar claro e visual o impacto de mudanças (ramp-up, benefícios, encargos) no P&L mensal e consolidado.
- Permitir que o time comercial opere o sistema com autonomia, sem depender de “especialistas na planilha”.

---

## 4. Escopo funcional atual

### 4.1 Criação e gestão de propostas

Para cada **Proposal**, o sistema permite:

- Definir:
  - Cliente (**Client**).
  - Empresa contratante (Ever Trade ou Ever Promo).
  - Tipo de contrato (TP ou CLT).
  - Duração em meses (tipicamente 12, 24 ou 36 meses, conforme DDL contratual).
- Configurar parâmetros financeiros (**Parameters**):
  - Fee de administração.
  - Reserva trabalhista.
  - ISS.
  - Taxa financeira mensal (para ajuste pelo DDL).

### 4.2 Ramp-up de headcount por região

- Definição de **MonthlyLaborAllocation**:
  - Headcount mês a mês por região.
  - O ramp-up é **flexível**: o usuário pode definir apenas alguns pontos (ex.: mês 1, mês 3, mês 6).
  - O sistema **interpola automaticamente**:
    - Meses intermediários mantêm o último valor definido até que um novo seja especificado.
- Isso permite modelar crescimento progressivo da operação ao longo do contrato sem criar manualmente cada mês.

### 4.3 Cálculo de custos de mão de obra e benefícios

Para cada região, o sistema calcula a composição de custo de cada colaborador, considerando:

- **Piso salarial**:
  - Piso salarial sindical local, obtido via CCT, armazenado em **RegionalLaborBenefit** (ou entidade equivalente).
- **Encargos sobre a folha** (**LaborChargeProvision**), agrupados em três blocos:
  - Bloco 1: incidências sobre a folha (ex.: INSS, FAP/SAT e similares).
  - Bloco 2: provisionamentos de férias e 13º salário.
  - Bloco 3: provisionamentos de rescisão e FGTS.
- **Benefícios regionais** (também modelados via **RegionalLaborBenefit** ou correlatas):
  - Vale-refeição.
  - Vale-alimentação.
  - Plano odontológico.
  - Convênio médico.
  - PLR.
  - Dissídio (provisionamento de reajustes).
- **Itens de custo direto** da proposta (**CostItems**), por exemplo:
  - PCMSO.
  - Seguro de vida.
  - Cesta de natal.
  - Outros itens definidos em catálogo ou configuráveis.

### 4.4 Cálculo de P&L da proposta

Com base nos dados acima, o sistema gera um P&L detalhado que inclui:

- Custo total de mão de obra (por mês, por região e consolidado).
- Custo total de itens diretos (por mês, por região e consolidado).
- Valor base da proposta.
- Valor com ISS.
- Ajuste financeiro pelo prazo de recebimento (DDL) usando a taxa financeira mensal.
- Valor final da proposta.

---

## 5. Fora de escopo (por enquanto)

Para orientar o desenvolvimento e evitar que o sistema “inche” com funcionalidades fora da proposta original:

- **Não** realiza:
  - Emissão de notas fiscais.
  - Faturamento real ou cobrança.
  - Geração de folha de pagamento real (apenas simulação para fins de P&L).
  - Gestão operacional de equipes em campo (alocação real, jornada, rotas, etc.).
- **Não** se propõe a ser um ERP completo ou sistema de RH; foca na **precificação de propostas**.

---

## 6. Público-alvo e usuários

- **Público primário**:
  - Time comercial (pré-venda, executivos de contas).
  - Time financeiro (controladoria, planejamento financeiro).
- **Beneficiários indiretos**:
  - Diretoria, por ter visibilidade mais confiável de margens e riscos.
  - Operações, por receber propostas mais realistas e alinhadas com o custo real de execução.

---

## 7. Indicadores de sucesso

Alguns sinais de que o Ever Trade Pricing está cumprindo seu papel:

- Redução significativa do tempo para montar uma proposta completa (ex.: de horas/dias para minutos).
- Redução da quantidade de versões paralelas de planilhas usadas para precificação.
- Redução de inconsistências e erros detectados tardiamente (ex.: correções de proposta após envio ao cliente).
- Capacidade do time comercial de ajustar cenários de headcount/ramp-up/regiões sem exigir alteração manual de dezenas de células/abas.
- Adoção consistente do sistema como fonte de verdade para precificação, substituindo as planilhas legadas.

---

## 8. Status atual do projeto

- **Backend (API principal)**:
  - Totalmente refatorado e funcional.
  - Todos os endpoints de CRUD e de cálculo operando corretamente.
- **BFF (Backend for Frontend)**:
  - Alinhado com o backend, expondo endpoints consolidados para o frontend.
- **Frontend**:
  - Em fase de adaptação para consumir o BFF.
  - Próxima grande entrega: tela de **detalhe da proposta**, com:
    - Seletor de mês.
    - Colunas por região.
    - Grupos de custos detalhados.
    - Resumo consolidado de P&L (por mês e geral).

---

## 9. Próximos passos de produto (alto nível)

1. **Tela de detalhe da proposta (frontend)**  
   - Visualização mês a mês por região, replicando a lógica das abas TIME CAMPO da planilha original, porém de forma dinâmica e interativa.
   - Grupos de custos claramente separados (mão de obra, benefícios, itens diretos, encargos, etc.).
   - Resumo consolidado de P&L com indicadores-chave.

2. **Melhoria da experiência de simulação de cenários**  
   - Ajustar ramp-up, benefícios e parâmetros financeiros com feedback imediato no P&L.
   - Facilitar duplicação/variação de propostas para comparação.

3. **Evolução da parametrização de regras**  
   - Tornar mais fácil atualizar pisos, encargos e benefícios sem alteração de código (quando fizer sentido para o negócio).

---

## 10. Notas para quem desenvolve (e para IAs)

- Este documento descreve **o que** o sistema é e **que problema resolve**; detalhes de domínio e arquitetura técnica estão em:
  - `CONTEXT.md` – visão geral de camadas e fluxo.
  - `DOMAIN.md` – entidades e conceitos de negócio.
  - `ARCHITECTURE.md` – organização técnica das camadas (backend, BFF, frontend).
- Qualquer mudança estrutural em:
  - forma de calcular P&L,
  - ramp-up,
  - regras de benefícios/encargos,

  deve ser refletida:
  - neste `PROJECT.md` (se afetar objetivo/escopo),
  - no `DOMAIN.md` (se afetar conceito),
  - e registrada em `CHANGELOG_CONTEXT.md`.
