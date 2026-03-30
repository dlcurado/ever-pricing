# Entidades de Cálculo de Propostas - Documentação

## Visão Geral

Este documento descreve as novas entidades `LaborChargeProvision` (Encargos e Provisões Trabalhistas) e `RegionalLaborBenefit` (Benefícios Regionais) que substituem e expandem a modelagem anterior de `LaborParameter`.

---

## 1. LaborChargeProvision (Encargos e Provisões Trabalhistas)

### Propósito
Armazenar percentuais de encargos e provisões que dependem da **empresa** e do **tipo de contrato**.

### Estrutura
```typescript
{
  id: string;                    // UUID
  empresa: string;               // ex: "EVER TRADE"
  tipoContrato: string;          // ex: "TP", "PJ", "CLT"
  nomeEncargo: string;           // ex: "INSS", "FAP/SAT", "SESC", "SENAC", "FGTS", "PIS", etc.
  percentual: number;            // decimal entre 0 e 1 (ex: 0.08 para 8%)
  ativo: boolean;                // default: true
  versao: number;                // default: 1
  createdAt: Date;
  updatedAt: Date;
}
```

### Endpoints

#### POST /labor-charge-provisions
Criar novo encargo/provisão.

**Exemplo de Request:**
```json
{
  "empresa": "EVER TRADE",
  "tipoContrato": "TP",
  "nomeEncargo": "INSS",
  "percentual": 0.08,
  "ativo": true
}
```

#### GET /labor-charge-provisions
Listar todos os encargos.

**Query Parameters:**
- `onlyActive=true` - retorna apenas registros ativos
- `empresa=EVER TRADE` - filtra por empresa
- `tipoContrato=TP` - filtra por tipo de contrato

#### GET /labor-charge-provisions/by-empresa-tipo-contrato?empresa=EVER%20TRADE&tipoContrato=TP
Listar encargos para uma empresa e tipo de contrato específicos.

**Exemplo de Response:**
```json
[
  {
    "id": "550e8400-e29b-41d4-a716-446655440001",
    "empresa": "EVER TRADE",
    "tipoContrato": "TP",
    "nomeEncargo": "INSS",
    "percentual": 0.08,
    "ativo": true,
    "versao": 1,
    "createdAt": "2026-03-24T10:00:00.000Z",
    "updatedAt": "2026-03-24T10:00:00.000Z"
  },
  {
    "id": "550e8400-e29b-41d4-a716-446655440002",
    "empresa": "EVER TRADE",
    "tipoContrato": "TP",
    "nomeEncargo": "FGTS",
    "percentual": 0.08,
    "ativo": true,
    "versao": 1,
    "createdAt": "2026-03-24T10:00:00.000Z",
    "updatedAt": "2026-03-24T10:00:00.000Z"
  }
]
```

#### GET /labor-charge-provisions/by-nome-encargo/:nomeEncargo
Listar todos os encargos com um nome específico (todas as empresas/tipos).

#### GET /labor-charge-provisions/total-percentual?empresa=EVER%20TRADE&tipoContrato=TP
Obter a soma de todos os percentuais para uma empresa e tipo de contrato.

**Exemplo de Response:**
```json
{
  "empresa": "EVER TRADE",
  "tipoContrato": "TP",
  "totalPercentual": 0.40
}
```

#### GET /labor-charge-provisions/:id
Obter um encargo específico por ID.

#### PATCH /labor-charge-provisions/:id
Atualizar um encargo. A versão é incrementada automaticamente.

**Exemplo de Request:**
```json
{
  "percentual": 0.085
}
```

#### DELETE /labor-charge-provisions/:id
Deletar permanentemente um encargo.

#### PATCH /labor-charge-provisions/:id/soft-delete
Marcar um encargo como inativo (soft delete).

---

## 2. RegionalLaborBenefit (Benefícios Regionais)

### Propósito
Armazenar valores de benefícios que dependem da **região** e do **tipo de benefício**.

### Estrutura
```typescript
{
  id: string;                    // UUID
  regiao: string;                // ex: "SP Capital", "SP Interior", "RJ Capital"
  nomeBeneficio: string;         // ex: "Peso Salarial", "Vale Refeição", "Vale Alimentação", etc.
  valor: number;                 // ex: 1650 (fixo) ou 0.05 (percentual)
  tipoValor: 'PERCENTUAL' | 'FIXO'; // indica se é percentual ou valor fixo
  ativo: boolean;                // default: true
  versao: number;                // default: 1
  createdAt: Date;
  updatedAt: Date;
}
```

### Endpoints

#### POST /regional-labor-benefits
Criar novo benefício regional.

**Exemplo de Request:**
```json
{
  "regiao": "SP Capital",
  "nomeBeneficio": "Vale Refeição",
  "valor": 25.50,
  "tipoValor": "FIXO",
  "ativo": true
}
```

#### GET /regional-labor-benefits
Listar todos os benefícios.

**Query Parameters:**
- `onlyActive=true` - retorna apenas registros ativos

#### GET /regional-labor-benefits/regioes
Obter lista de todas as regiões disponíveis.

**Exemplo de Response:**
```json
{
  "regioes": [
    "RJ Capital",
    "RJ Interior",
    "SP Capital",
    "SP Interior"
  ]
}
```

#### GET /regional-labor-benefits/by-regiao/:regiao
Listar todos os benefícios para uma região específica.

**Exemplo de Response:**
```json
[
  {
    "id": "550e8400-e29b-41d4-a716-446655440010",
    "regiao": "SP Capital",
    "nomeBeneficio": "Vale Refeição",
    "valor": 25.50,
    "tipoValor": "FIXO",
    "ativo": true,
    "versao": 1,
    "createdAt": "2026-03-24T10:00:00.000Z",
    "updatedAt": "2026-03-24T10:00:00.000Z"
  },
  {
    "id": "550e8400-e29b-41d4-a716-446655440011",
    "regiao": "SP Capital",
    "nomeBeneficio": "PLR",
    "valor": 0.10,
    "tipoValor": "PERCENTUAL",
    "ativo": true,
    "versao": 1,
    "createdAt": "2026-03-24T10:00:00.000Z",
    "updatedAt": "2026-03-24T10:00:00.000Z"
  }
]
```

#### GET /regional-labor-benefits/beneficios-by-regiao/:regiao
Obter lista resumida de benefícios para uma região.

**Exemplo de Response:**
```json
{
  "regiao": "SP Capital",
  "beneficios": [
    {
      "nomeBeneficio": "Vale Refeição",
      "valor": 25.50,
      "tipoValor": "FIXO"
    },
    {
      "nomeBeneficio": "PLR",
      "valor": 0.10,
      "tipoValor": "PERCENTUAL"
    }
  ]
}
```

#### GET /regional-labor-benefits/by-nome-beneficio/:nomeBeneficio
Listar todos os registros de um benefício (todas as regiões).

#### GET /regional-labor-benefits/by-regiao-beneficio?regiao=SP%20Capital&nomeBeneficio=Vale%20Refeição
Obter um benefício específico para uma região.

#### GET /regional-labor-benefits/:id
Obter um benefício específico por ID.

#### PATCH /regional-labor-benefits/:id
Atualizar um benefício. A versão é incrementada automaticamente.

**Exemplo de Request:**
```json
{
  "valor": 26.00
}
```

#### DELETE /regional-labor-benefits/:id
Deletar permanentemente um benefício.

#### PATCH /regional-labor-benefits/:id/soft-delete
Marcar um benefício como inativo (soft delete).

---

## 3. Integração com ProposalCalculatorService

As novas entidades são utilizadas pelo `ProposalCalculatorService` para cálculos mais precisos:

### Usando LaborChargeProvision
```typescript
const encargos = await this.laborChargeProvisionService
  .findByEmpresaAndTipoContrato('EVER TRADE', 'TP');

const totalEncargos = encargos.reduce((sum, e) => sum + Number(e.percentual), 0);
// Aplicar no cálculo: salarioBase * (1 + totalEncargos)
```

### Usando RegionalLaborBenefit
```typescript
const beneficios = await this.regionalLaborBenefitService
  .findByRegiao('SP Capital');

beneficios.forEach(benefit => {
  if (benefit.tipoValor === 'FIXO') {
    custoMensal += Number(benefit.valor);
  } else {
    custoMensal += salarioBase * Number(benefit.valor);
  }
});
```

---

## 4. Notas Importantes

1. **Uniqueness**: Cada combinação de (empresa, tipoContrato, nomeEncargo) é única em LaborChargeProvision.
2. **Uniqueness**: Cada combinação de (regiao, nomeBeneficio) é única em RegionalLaborBenefit.
3. **Soft Delete**: Use `PATCH /:id/soft-delete` para manter histórico sem deletar registros.
4. **Versionamento**: Campos `versao` são incrementados a cada atualização para rastreabilidade.
5. **Índices**: Both entities have indexes on active records e combinations únicas para performance.

---

## 5. Roteiro de Migração da Antiga Entidade LaborParameter

A entidade `LaborParameter` é **deprecated**. Plano de migração:

1. **Fase 1**: Criar novas entidades (FEITO)
2. **Fase 2**: Popular com dados da planilha Excel
3. **Fase 3**: Atualizar ProposalCalculatorService para usar novas entidades
4. **Fase 4**: Remover importações e referências a LaborParametersModule quando tudo estiver migrando
5. **Fase 5**: Deletar pasta `labor-parameters` inteira
