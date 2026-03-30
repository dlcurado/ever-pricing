# API_BACKEND – Endpoints principais do backend (API principal)

Este arquivo resume os principais endpoints HTTP expostos pelo backend do Ever Trade Pricing.  
Ele serve como visão de alto nível para desenvolvedores e IAs; detalhes completos podem ser vistos na collection do Postman.

> Observação: URLs aqui usam `{baseUrlBackend}` como placeholder.  
> No ambiente local, ajuste conforme a porta configurada no docker-compose / NestJS.

---

## 1. Health Check

- **GET** `{baseUrlBackend}/`
- **Descrição**: verifica se a API está respondendo.
- **Uso típico**: monitoramento, testes rápidos de disponibilidade.

---

## 2. Clients (Clientes)

Grupo responsável pelas operações de CRUD de clientes.

### 2.1 Criar cliente

- **POST** `{baseUrlBackend}/clients`
- **Body (exemplo)**:
  ```json
  {
    "name": "Cliente Exemplo",
    "cnpj": "00.000.000/0000-00"
  }
  ```
- **Descrição**: cria um novo cliente.

### 2.2 Listar todos os clientes

- **GET** `{baseUrlBackend}/clients`
- **Descrição**: retorna a lista de todos os clientes.

### 2.3 Obter cliente por ID

- **GET** `{baseUrlBackend}/clients/{id}`
- **Path params**:
  - `id`: UUID do cliente.
- **Descrição**: retorna os dados de um cliente específico.

### 2.4 Atualizar cliente (PUT)

- **PUT** `{baseUrlBackend}/clients/{id}`
- **Body (exemplo)**:
  ```json
  {
    "name": "Cliente Atualizado"
  }
  ```
- **Descrição**: atualiza completamente os dados do cliente (modelo depende do DTO).

### 2.5 Atualizar cliente parcialmente (PATCH)

- **PATCH** `{baseUrlBackend}/clients/{id}`
- **Body (exemplo)**:
  ```json
  {
    "name": "Cliente Parcial"
  }
  ```
- **Descrição**: atualiza parcialmente os dados de um cliente.

### 2.6 Excluir cliente

- **DELETE** `{baseUrlBackend}/clients/{id}`
- **Descrição**: remove um cliente (detalhes se é soft/hard delete dependem da implementação).

---

## 3. Parameters (Parâmetros financeiros da proposta)

Responsáveis por parâmetros associados à proposta (fee, reserva, ISS, etc., conforme `DOMAIN.md`).

### 3.1 Criar parameters

- **POST** `{baseUrlBackend}/parameters`
- **Body (exemplo simplificado)**:
  ```json
  {
    "proposalId": "proposal-uuid",
    "tipo": "CLT",
    "ativo": true
  }
  ```
- **Descrição**: cria um conjunto de parâmetros financeiros para uma proposta.

### 3.2 Obter parameters ativos por proposta

- **GET** `{baseUrlBackend}/parameters/proposal/{proposalId}/active`
- **Path params**:
  - `proposalId`: UUID da proposta.
- **Descrição**: retorna o conjunto de parâmetros marcado como ativo para a proposta.

### 3.3 Obter todos os parameters de uma proposta

- **GET** `{baseUrlBackend}/parameters/proposal/{proposalId}/all`
- **Descrição**: retorna o histórico completo de parameters associados à proposta.

---

## 4. Regional Labor Benefits (Benefícios e piso por região)

Modela benefícios regionais e piso salarial por região.

### 4.1 Criar benefício regional

- **POST** `{baseUrlBackend}/regional-labor-benefits`
- **Body (exemplo)**:
  ```json
  {
    "regiao": "SUDESTE",
    "nomeBeneficio": "Vale Alimentação",
    "valor": 500.0,
    "tipoValor": "FIXO",
    "ativo": true
  }
  ```
- **Descrição**: cria um novo benefício ou configuração regional.

### 4.2 Listar todos os benefícios regionais

- **GET** `{baseUrlBackend}/regional-labor-benefits`
- **Descrição**: retorna todos os registros de benefícios regionais.

### 4.3 Obter benefícios por região

- **GET** `{baseUrlBackend}/regional-labor-benefits/by-regiao/{regiao}`
- **Path params**:
  - `regiao`: identificador da região (ex.: "SUDESTE").
- **Descrição**: retorna os benefícios cadastrados para uma região específica.

### 4.4 Atualizar benefício regional

- **PATCH** `{baseUrlBackend}/regional-labor-benefits/{id}`
- **Body (exemplo)**:
  ```json
  {
    "valor": 550.0,
    "ativo": false
  }
  ```
- **Descrição**: atualiza campos específicos de um benefício regional.

### 4.5 Soft delete de benefício regional

- **PATCH** `{baseUrlBackend}/regional-labor-benefits/{id}/soft-delete`
- **Descrição**: inativa logicamente um benefício regional (sem removê-lo definitivamente).

---

## 5. Cost Items (Itens de custo direto)

Itens de custo direto ligados à proposta (PCMSO, seguro de vida, etc.).

### 5.1 Criar cost item

- **POST** `{baseUrlBackend}/cost-items`
- **Body (exemplo)**:
  ```json
  {
    "proposalId": "proposal-uuid",
    "name": "Custos Exemplo",
    "valor": 150.0
  }
  ```
- **Descrição**: cria um item de custo direto ligado à proposta.

### 5.2 Listar cost items por proposta

- **GET** `{baseUrlBackend}/cost-items/proposal/{proposalId}`
- **Descrição**: retorna todos os itens de custo associados a uma proposta.

### 5.3 Obter cost item por ID

- **GET** `{baseUrlBackend}/cost-items/{id}`
- **Descrição**: retorna um item de custo específico.

### 5.4 Listar todos os cost items

- **GET** `{baseUrlBackend}/cost-items`
- **Descrição**: retorna todos os itens de custo cadastrados (escopo global).

---

## 6. Proposals (Propostas)

Core da aplicação: criação, consulta e cálculo de propostas.

### 6.1 Criar proposta

- **POST** `{baseUrlBackend}/proposals`
- **Body (exemplo simplificado)**:
  ```json
  {
    "clienteId": "client-uuid",
    "nome": "Proposta 2026"
  }
  ```
- **Descrição**: cria uma proposta associada a um cliente.

### 6.2 Listar todas as propostas

- **GET** `{baseUrlBackend}/proposals`
- **Descrição**: retorna todas as propostas cadastradas.

### 6.3 Obter proposta por ID

- **GET** `{baseUrlBackend}/proposals/{id}`
- **Descrição**: retorna detalhes básicos de uma proposta (estrutura exata depende do backend).

### 6.4 Listar propostas por cliente

- **GET** `{baseUrlBackend}/proposals/client/{clientId}`
- **Descrição**: retorna todas as propostas de um determinado cliente.

### 6.5 Calcular proposta (visão resumida ou parcial)

- **GET** `{baseUrlBackend}/proposals/{id}/calculate`
- **Descrição**:
  - Executa o cálculo de P&L/estrutura da proposta.
  - A diferença entre `/calculate` e `/calculate-full` depende da implementação:
    - `/calculate` pode retornar um resumo.
    - `/calculate-full` pode retornar detalhes mês a mês/região.

### 6.6 Calcular proposta completa

- **GET** `{baseUrlBackend}/proposals/{id}/calculate-full`
- **Descrição**:
  - Executa o **cálculo completo** da proposta.
  - Espera-se que inclua:
    - custos por mês,
    - por região,
    - grupos de custos,
    - e P&L consolidado.

### 6.7 Atualizar proposta

- **PUT** `{baseUrlBackend}/proposals/{id}`
- **Body (exemplo)**:
  ```json
  {
    "nome": "Proposta Atualizada"
  }
  ```
- **Descrição**: atualiza dados da proposta (nome e outros campos, conforme DTO).

### 6.8 Excluir proposta

- **DELETE** `{baseUrlBackend}/proposals/{id}`
- **Descrição**: remove uma proposta (detalhes de soft/hard delete dependem do backend).

---

## 7. Labor Charge Provisions (Encargos trabalhistas)

Encargos por empresa e tipo de contrato.

### 7.1 Criar labor charge provision

- **POST** `{baseUrlBackend}/labor-charge-provisions`
- **Body (exemplo)**:
  ```json
  {
    "empresa": "Empresa ABC",
    "tipoContrato": "CLT",
    "nomeEncargo": "FGTS",
    "percentual": 0.08,
    "ativo": true
  }
  ```
- **Descrição**: cria um registro de encargo trabalhista.

### 7.2 Listar todas as labor charge provisions

- **GET** `{baseUrlBackend}/labor-charge-provisions`
- **Descrição**: retorna todos os encargos cadastrados.

### 7.3 Obter encargos por empresa e tipo de contrato

- **GET** `{baseUrlBackend}/labor-charge-provisions/by-empresa-tipo-contrato?empresa={empresa}&tipoContrato={tipoContrato}`
- **Query params**:
  - `empresa`
  - `tipoContrato` (ex.: CLT)
- **Descrição**: retorna encargos válidos para uma combinação empresa x tipo de contrato.

### 7.4 Atualizar labor charge provision

- **PATCH** `{baseUrlBackend}/labor-charge-provisions/{id}`
- **Body (exemplo)**:
  ```json
  {
    "percentual": 0.09,
    "ativo": false
  }
  ```
- **Descrição**: atualiza um encargo específico.

### 7.5 Soft delete de labor charge provision

- **PATCH** `{baseUrlBackend}/labor-charge-provisions/{id}/soft-delete`
- **Descrição**: inativa logicamente um encargo.

---

## 8. Labor Parameters (Parâmetros genéricos de encargos)

Parâmetros genéricos relacionados a encargos (podem ser usados como base para LaborChargeProvision).

### 8.1 Criar labor parameter

- **POST** `{baseUrlBackend}/labor-parameters`
- **Body (exemplo)**:
  ```json
  {
    "nome": "Encargo X",
    "percentual": 0.1,
    "ativo": true
  }
  ```
- **Descrição**: cria um parâmetro genérico de encargo.

### 8.2 Listar labor parameters

- **GET** `{baseUrlBackend}/labor-parameters`
- **Descrição**: retorna todos os parâmetros.

### 8.3 Obter labor parameter por ID

- **GET** `{baseUrlBackend}/labor-parameters/{id}`

### 8.4 Atualizar labor parameter

- **PATCH** `{baseUrlBackend}/labor-parameters/{id}`
- **Body (exemplo)**:
  ```json
  {
    "percentual": 0.12
  }
  ```

### 8.5 Excluir labor parameter

- **DELETE** `{baseUrlBackend}/labor-parameters/{id}`

---

## 9. Monthly Labor Allocations (Alocação mensal de trabalho)

Hoje a collection mostra um modelo mais genérico (com `hours`), mas conceitualmente isso representa o ramp-up e alocação mensal por proposta.

### 9.1 Criar monthly allocation

- **POST** `{baseUrlBackend}/monthly-labor-allocations`
- **Body (exemplo atual)**:
  ```json
  {
    "proposalId": "proposal-uuid",
    "month": 1,
    "hours": 160
  }
  ```
- **Descrição**: cria um registro de alocação mensal para uma proposta (o modelo pode evoluir para incluir região e headcount).

### 9.2 Listar todas as monthly allocations

- **GET** `{baseUrlBackend}/monthly-labor-allocations`

### 9.3 Listar monthly allocations por proposta

- **GET** `{baseUrlBackend}/monthly-labor-allocations/proposal/{proposalId}`

### 9.4 Obter monthly allocation por proposta e mês

- **GET** `{baseUrlBackend}/monthly-labor-allocations/proposal/{proposalId}/month/{month}`

### 9.5 Atualizar monthly allocation

- **PATCH** `{baseUrlBackend}/monthly-labor-allocations/{id}`

### 9.6 Excluir monthly allocation

- **DELETE** `{baseUrlBackend}/monthly-labor-allocations/{id}`

---

## 10. Observações para desenvolvimento

- A collection do Postman (`Postman_Collection_Backend`) é a referência operacional detalhada (headers, exemplos, etc.).
- Sempre que um endpoint novo for criado ou alterado:
  - Atualizar esta `API_BACKEND.md` se o endpoint for relevante para o domínio.
  - Atualizar a collection do Postman.
  - Registrar alterações importantes em `CHANGELOG_CONTEXT.md`.

---