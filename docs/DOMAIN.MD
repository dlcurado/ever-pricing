# DOMAIN – Conceitos e regras de negócio do Ever Trade Pricing

Este arquivo define a **linguagem do domínio** (entidades, termos e regras de negócio).  
É a referência principal para qualquer alteração em cálculos, P&L, ramp-up e estrutura de proposta.

---

## 1. Entidades de negócio

### 1.1 Client

Representa o **cliente final** para quem a proposta é feita.

- **Exemplos de atributos (conceituais)**:
  - `id`
  - `name`
  - `segment` (opcional)
  - `cnpj` (opcional)
- **Pontos importantes**:
  - Usado para identificar a quem a proposta se destina.
  - Pode ser usado futuramente para histórico de propostas por cliente.

---

### 1.2 Proposal

Representa uma **proposta comercial completa**.

- **Relações principais**:
  - Pertence a um `Client`.
  - Possui um conjunto de `Parameters`.
  - Está ligada a:
    - `MonthlyLaborAllocation` (headcount por mês/região).
    - `CostItems` (itens de custo diretos).
- **Exemplos de atributos (conceituais)**:
  - `id`
  - `clientId`
  - `company` (Ever Trade / Ever Promo)
  - `contractType` (TP / CLT)
  - `durationMonths` (12, 24, 36, conforme DDL)
  - `createdAt`, `updatedAt`
- **Regras de negócio**:
  - A combinação `company` + `contractType` pode influenciar quais encargos e benefícios se aplicam.
  - A duração define o horizonte de meses para:
    - ramp-up de headcount,
    - cálculo de P&L.

---

### 1.3 Parameters

Configura **parâmetros financeiros** da proposta.

- **Associação**:
  - Cada `Proposal` tem um conjunto de `Parameters` (pode ser 1:1 na implementação).
- **Exemplos de atributos (conceituais)**:
  - `proposalId`
  - `adminFee` (fee de administração)
  - `laborReserve` (reserva trabalhista)
  - `issRate` (alíquota de ISS, %)
  - `financialRate` (taxa financeira mensal, %)
- **Função no domínio**:
  - Afetam a forma como o custo se converte em valor de proposta.
  - São aplicados sobre os custos calculados de mão de obra e itens.

---

### 1.4 LaborChargeProvision

Modela os **encargos trabalhistas** por empresa contratante e tipo de contrato.

- **Escopo**:
  - Depende de:
    - `company` (Ever Trade, Ever Promo, etc.)
    - `contractType` (TP ou CLT)
- **Agrupado em três blocos de encargos**:

  - **Bloco 1 – Incidências sobre a folha**:
    - Ex.: INSS, FAP/SAT, outros encargos incidentes sobre o salário base.
  - **Bloco 2 – Provisionamentos de férias e 13º salário**:
    - Percentuais para reservar férias e décimo terceiro.
  - **Bloco 3 – Provisionamentos de rescisão e FGTS**:
    - Percentuais para rescisão, multa de FGTS e correlatos.

- **Exemplos de atributos** (conceituais, podem ser percentuais numéricos):
  - `company`
  - `contractType`
  - `block1Rate`
  - `block2Rate`
  - `block3Rate`
- **Regras de negócio**:
  - Cada combinação `company + contractType` deve ter uma configuração válida de encargos.
  - Alterar esses percentuais altera diretamente os custos de mão de obra e o P&L.

---

### 1.5 RegionalLaborBenefit

Modela os **benefícios e piso salarial por região**.

- **Escopo**:
  - Depende da **região** (estado, cidade ou agrupamento definido pelo negócio).
  - Pode estar associado a um sindicato/CCT específico.
- **Responsável por armazenar**:
  - **Piso salarial sindical (CCT)** da região.
  - **Benefícios** aplicáveis, tais como:
    - Vale-refeição (VR).
    - Vale-alimentação (VA).
    - Plano odontológico.
    - Convênio médico.
    - PLR.
    - Provisão para dissídio (reajustes salariais).
- **Exemplos de atributos**:
  - `regionCode` (ex.: SP, RJ, ou código interno)
  - `unionName` (nome do sindicato / CCT, se aplicável)
  - `baseSalary` (piso salarial)
  - `mealVoucherValue`
  - `foodVoucherValue`
  - `dentalPlanCost`
  - `healthPlanCost`
  - `plrProvision`
  - `dissidioProvision`
- **Regras de negócio**:
  - Para uma determinada região, o piso salarial deve sempre refletir a CCT vigente.
  - Benefícios por região impactam diretamente o custo mensal por colaborador naquela região.

---

### 1.6 MonthlyLaborAllocation

Modela a **alocação de headcount por mês e região** para uma determinada proposta.

- **Associação**:
  - Ligado a uma `Proposal`.
  - Ligado a uma `region` (mesmo conceito usado em `RegionalLaborBenefit`).
  - Ligado a um `monthIndex` ou data relativa (1, 2, ..., `durationMonths`).
- **Exemplos de atributos**:
  - `proposalId`
  - `regionCode`
  - `monthIndex` (1 a N)
  - `headcount` (nº de pessoas alocadas)
- **Regra crucial: interpolação de ramp-up**:
  - O usuário não é obrigado a preencher todos os meses.
  - Ele pode definir apenas alguns pontos de headcount, por exemplo:
    - Mês 1: 10 pessoas.
    - Mês 3: 20 pessoas.
    - Mês 6: 30 pessoas.
  - O sistema assume:
    - Meses intermediários herdam o **último valor conhecido** até que um novo seja especificado:
      - Mês 1: 10
      - Mês 2: 10
      - Mês 3: 20
      - Mês 4: 20
      - Mês 5: 20
      - Mês 6: 30
- **Impacto no domínio**:
  - O número de pessoas por região/mês é base para:
    - cálculo de salários,
    - encargos,
    - benefícios,
    - e, consequentemente, do P&L.

---

### 1.7 CostItems

Modela os **itens de custo direto** associados a uma proposta.

- **Exemplos de itens**:
  - PCMSO.
  - Seguro de vida.
  - Cesta de natal.
  - Outros custos diretos definidos pelo negócio (EPIs, treinamentos, etc.).
- **Escopo**:
  - Pode ser:
    - por proposta inteira (custo total distribuído ao longo dos meses),
    - ou por região/mês (dependendo de como foi modelado no backend).
- **Exemplos de atributos**:
  - `proposalId`
  - (opcional) `regionCode`
  - (opcional) `monthIndex`
  - `itemType` (categoria do custo)
  - `description`
  - `unitCost` ou `totalCost`
- **Regras de negócio**:
  - A forma como esses itens são rateados ao longo dos meses/regiões deve ser consistente e documentada.
  - Esses custos entram no P&L como “custo de itens diretos”, separado dos custos de mão de obra.

---

## 2. Termos e conceitos-chave

### 2.1 P&L (Profit & Loss)

- Representa o **resultado econômico** da proposta ao longo do tempo.
- Inclui:
  - Custos de mão de obra (salários + encargos + benefícios).
  - Custos de itens diretos.
  - Parâmetros financeiros (fee, reserva, ISS, taxa financeira, etc.).
- É calculado:
  - Por mês.
  - Por região.
  - Em forma consolidada (proposta como um todo).

---

### 2.2 DDL (prazo de recebimento)

- Representa o **prazo médio** entre a prestação do serviço e o recebimento do valor.
- Impacta o P&L por meio da **taxa financeira mensal** (`financialRate` em `Parameters`):
  - Quanto maior o DDL, maior o impacto financeiro negativo (custo de capital).
- O cálculo exato da correção financeira é definido e mantido no backend.

---

### 2.3 Ramp-up

- Refere-se ao **crescimento progressivo de headcount** ao longo dos meses de contrato.
- Implementado via `MonthlyLaborAllocation` com interpolação:
  - Usuário define apenas pontos-chave.
  - Sistema preenche automaticamente os meses intermediários com o último valor conhecido.
- Impacta:
  - Custos de mão de obra (mais pessoas ao longo do tempo).
  - Benefícios, encargos e todos os custos decorrentes do headcount.

---

### 2.4 Região

- Uma **unidade geográfica** usada para:
  - Definir pisos salariais (CCT).
  - Associar benefícios regionais.
  - Controlar headcount distribuído.
- A modelagem (estado, cidade, macro-região, etc.) é definida pela tabela de `RegionalLaborBenefit`.
- Qualquer regra que dependa de localização (salário, benefício) deve usar o mesmo identificador de região.

---

### 2.5 Tipo de contrato (TP / CLT)

- **TP**:
  - Modalidade de contrato específica (ex.: “Terceiro Profissional”, ou nomenclatura interna).
  - Implica em um conjunto de encargos e regras próprias.
- **CLT**:
  - Contrato regido pela Consolidação das Leis do Trabalho (CLT).
  - Tem encargos e provisões típicas (férias, 13º, FGTS, etc.).
- **Impacto**:
  - O tipo de contrato influencia diretamente qual `LaborChargeProvision` deve ser aplicada.
  - Pode influenciar também quais benefícios são obrigatórios ou opcionais.

---

## 3. Regras de cálculo (alto nível)

> Os detalhes exatos de fórmulas podem estar no código do backend; aqui ficam os **princípios** que devem ser respeitados.

### 3.1 Cálculo de custo de mão de obra (por colaborador, por região, por mês)

Para cada colaborador em uma determinada região e mês, o custo de mão de obra é composto por:

1. **Salário base**:
   - Definido pelo piso salarial da CCT via `RegionalLaborBenefit.baseSalary`.

2. **Encargos trabalhistas** (LaborChargeProvision):
   - Aplicados sobre o salário (e eventualmente outros componentes, conforme regra técnica).
   - Agrupados em:
     - Bloco 1: incidências sobre a folha.
     - Bloco 2: provisões de férias e 13º.
     - Bloco 3: provisões de rescisão e FGTS.

3. **Benefícios** (RegionalLaborBenefit):
   - VR, VA, plano odontológico, convênio médico, PLR, provisão de dissídio, etc.
   - Podem ser valores fixos ou proporcionais, conforme modelagem.

**Resultado**:  
Custo de mão de obra por colaborador =  
Salário base + (encargos) + (benefícios).

Multiplicado pelo **headcount** daquele mês/região (via `MonthlyLaborAllocation`) →  
Custo de mão de obra total daquela região/mês.

---

### 3.2 Cálculo de custo de itens diretos

- Para cada `CostItem` associado à proposta (e eventualmente à região/mês), o sistema:
  - Calcula o custo daquele item conforme a natureza do item:
    - valor total distribuído pelos meses,
    - valor mensal fixo,
    - ou outro critério definido.
- O conjunto de itens forma o **custo total de itens diretos** da proposta.

---

### 3.3 Composição do P&L (por mês, por região)

Para cada mês e região, o P&L considera:

1. **Custos totais de mão de obra** (ver 3.1).
2. **Custos de itens diretos** (ver 3.2).
3. **Aplicação de parâmetros financeiros** (Parameters):
   - Fee de administração.
   - Reserva trabalhista.
   - ISS.
   - Ajuste financeiro pela taxa (`financialRate`) e DDL.

O backend é responsável por:

- **Centralizar** a fórmula de P&L.
- Garantir que qualquer tela ou endpoint use a mesma lógica de cálculo.

---

## 4. Regras críticas que não podem ser violadas

Estas são regras que qualquer desenvolvedor ou IA deve respeitar:

1. **Backend como fonte da verdade do cálculo**:
   - Nenhuma lógica de P&L deve ser reimplementada em BFF ou frontend.

2. **Consistência de ramp-up**:
   - A interpolação de `MonthlyLaborAllocation` deve sempre:
     - Considerar o último valor definido para meses intermediários.
     - Respeitar o intervalo da proposta (`durationMonths`).

3. **Consistência regional**:
   - Toda vez que um cálculo envolver região:
     - Deve usar o mesmo identificador de região usado em `RegionalLaborBenefit`.

4. **Vinculação correta de parâmetros**:
   - Uma `Proposal` deve sempre ter parâmetros (`Parameters`) coerentes com:
     - empresa (`company`),
     - tipo de contrato (`contractType`),
     - e duração (`durationMonths`).

5. **Registro de mudanças significativas**:
   - Qualquer alteração em:
     - forma de calcular encargos,
     - forma de calcular benefícios,
     - lógica de P&L,
   - deve ser documentada neste `DOMAIN.md` (se for regra de negócio) e registrada em `CHANGELOG_CONTEXT.md`.

---

## 5. Como usar este arquivo

- Antes de alterar qualquer lógica que envolva:
  - salários,
  - encargos,
  - benefícios,
  - P&L,
  - ramp-up,

  consulte este `DOMAIN.md` para verificar se:
  - A regra já existe (e então deve ser respeitada).
  - A regra precisa ser atualizada (em caso de mudança real de negócio).

- Quando uma nova entidade de negócio for criada (ex.: um novo tipo de custo relevante para P&L):
  - Ela deve ser descrita aqui com:
    - propósito,
    - atributos-chave (conceituais),
    - e impacto nas regras de cálculo.

---