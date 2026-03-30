# API_BFF – Endpoints principais do BFF (Backend For Frontend)

Este arquivo resume os endpoints expostos pelo BFF do Ever Trade Pricing, usados diretamente pelo frontend.  
Ele não substitui a documentação do backend (`API_BACKEND.md`), mas a complementa com uma visão orientada à UI.

> Observação: URLs aqui usam `{baseUrlBff}` como placeholder.  
> No ambiente local, a collection indica `http://localhost:4000` como base.

---

## 1. Health Check

- **GET** `{baseUrlBff}/`
- **Descrição**: verifica se o BFF está respondendo.

---

## 2. Clients (Clientes)

> Hoje o BFF expõe endpoints muito próximos aos do backend.  
> A tendência é que o frontend use estes endpoints em vez de chamar o backend direto.

### 2.1 Criar cliente

- **POST** `{baseUrlBff}/clients`

### 2.2 Listar clientes

- **GET** `{baseUrlBff}/clients`

### 2.3 Obter cliente por ID

- **GET** `{baseUrlBff}/clients/{id}`

### 2.4 Atualizar cliente (PUT)

- **PUT** `{baseUrlBff}/clients/{id}`

### 2.5 Atualizar cliente parcialmente (PATCH)

- **PATCH** `{baseUrlBff}/clients/{id}`

### 2.6 Excluir cliente

- **DELETE** `{baseUrlBff}/clients/{id}`

---

## 3. Parameters (Parâmetros financeiros)

Mesma ideia de espelhamento dos endpoints do backend, mas o BFF pode, no futuro, consolidar isso com outros dados para telas específicas.

### 3.1 Criar parameters

- **POST** `{baseUrlBff}/parameters`

### 3.2 Obter parameters ativos por proposta

- **GET** `{baseUrlBff}/parameters/proposal/{proposalId}/active`

### 3.3 Obter todos os parameters por proposta

- **GET** `{baseUrlBff}/parameters/proposal/{proposalId}/all`

---

## 4. Regional Labor Benefits (Benefícios regionais)

### 4.1 Criar benefício regional

- **POST** `{baseUrlBff}/regional-labor-benefits`

### 4.2 Listar benefícios regionais

- **GET** `{baseUrlBff}/regional-labor-benefits`

### 4.3 Obter benefícios por região

- **GET** `{baseUrlBff}/regional-labor-benefits/by-regiao/{regiao}`

### 4.4 Atualizar benefício regional

- **PATCH** `{baseUrlBff}/regional-labor-benefits/{id}`

### 4.5 Soft delete de benefício regional

- **PATCH** `{baseUrlBff}/regional-labor-benefits/{id}/soft-delete`

---

## 5. Cost Items (Itens de custo direto)

### 5.1 Criar cost item

- **POST** `{baseUrlBff}/cost-items`

### 5.2 Listar cost items por proposta

- **GET** `{baseUrlBff}/cost-items/proposal/{proposalId}`

### 5.3 Obter cost item por ID

- **GET** `{baseUrlBff}/cost-items/{id}`

### 5.4 Listar todos os cost items

- **GET** `{baseUrlBff}/cost-items`

---

## 6. Proposals (Propostas)

Aqui é onde o BFF tende a agregar mais valor para o frontend, principalmente para a **tela de detalhe da proposta**.

Na collection atual, os endpoints espelham os do backend:

### 6.1 Criar proposta

- **POST** `{baseUrlBff}/proposals`

### 6.2 Listar propostas

- **GET** `{baseUrlBff}/proposals`

### 6.3 Obter proposta por ID

- **GET** `{baseUrlBff}/proposals/{id}`

### 6.4 Listar propostas por cliente

- **GET** `{baseUrlBff}/proposals/client/{clientId}`

### 6.5 Calcular proposta (resumo)

- **GET** `{baseUrlBff}/proposals/{id}/calculate`

### 6.6 Calcular proposta completa

- **GET** `{baseUrlBff}/proposals/{id}/calculate-full`

> Recomenda-se que o endpoint usado pela tela de **detalhe da proposta** seja:
> - um endpoint BFF que já:
>   - chame `calculate-full` no backend,
>   - traga a estrutura pronta para montar:
>     - seletor de mês,
>     - tabela de regiões x grupos de custos,
>     - resumos de P&L (mês e consolidado).
>
> Esse endpoint “orientado a tela” pode ter rota específica (por exemplo, `/proposals/{id}/detail`) quando o BFF for evoluído.

### 6.7 Atualizar proposta

- **PUT** `{baseUrlBff}/proposals/{id}`

### 6.8 Excluir proposta

- **DELETE** `{baseUrlBff}/proposals/{id}`

---

## 7. Labor Charge Provisions (Encargos trabalhistas)

### 7.1 Criar labor charge provision

- **POST** `{baseUrlBff}/labor-charge-provisions`

### 7.2 Listar labor charge provisions

- **GET** `{baseUrlBff}/labor-charge-provisions`

### 7.3 Obter encargos por empresa e tipo de contrato

- **GET** `{baseUrlBff}/labor-charge-provisions/by-empresa-tipo-contrato?empresa={empresa}&tipoContrato={tipoContrato}`

### 7.4 Atualizar labor charge provision

- **PATCH** `{baseUrlBff}/labor-charge-provisions/{id}`

### 7.5 Soft delete de labor charge provision

- **PATCH** `{baseUrlBff}/labor-charge-provisions/{id}/soft-delete`

---

## 8. Labor Parameters

### 8.1 Criar labor parameter

- **POST** `{baseUrlBff}/labor-parameters`

### 8.2 Listar labor parameters

- **GET** `{baseUrlBff}/labor-parameters`

### 8.3 Obter labor parameter por ID

- **GET** `{baseUrlBff}/labor-parameters/{id}`

### 8.4 Atualizar labor parameter

- **PATCH** `{baseUrlBff}/labor-parameters/{id}`

### 8.5 Excluir labor parameter

- **DELETE** `{baseUrlBff}/labor-parameters/{id}`

---

## 9. Monthly Labor Allocations

### 9.1 Criar monthly allocation

- **POST** `{baseUrlBff}/monthly-labor-allocations`

### 9.2 Listar monthly allocations

- **GET** `{baseUrlBff}/monthly-labor-allocations`

### 9.3 Listar monthly allocations por proposta

- **GET** `{baseUrlBff}/monthly-labor-allocations/proposal/{proposalId}`

### 9.4 Obter monthly allocation por proposta e mês

- **GET** `{baseUrlBff}/monthly-labor-allocations/proposal/{proposalId}/month/{month}`

### 9.5 Atualizar monthly allocation

- **PATCH** `{baseUrlBff}/monthly-labor-allocations/{id}`

### 9.6 Excluir monthly allocation

- **DELETE** `{baseUrlBff}/monthly-labor-allocations/{id}`

---

## 10. Papel esperado do BFF para o frontend

Mesmo que hoje o BFF esteja muito parecido com o backend, as regras de arquitetura são:

- O **frontend** deve chamar **apenas o BFF**.
- O **BFF** deve:
  - encapsular detalhes de múltiplas chamadas ao backend,
  - entregar respostas já adequadas às necessidades das telas.
- O backend continua sendo a **fonte da verdade das regras de negócio**.

Quando você criar novos endpoints no BFF:

- Pense a partir da **tela**:
  - Que dados a tela precisa em uma única chamada?
  - Como agrupar meses, regiões e grupos de custo?
- Use `API_BACKEND.md` para saber quais endpoints do backend serão orquestrados.

---

## 11. Manutenção deste documento

Sempre que:

- um endpoint do BFF usado pelo frontend for criado ou alterado, ou
- uma rota “orientada a tela” for adicionada (por exemplo, `/proposals/{id}/detail`),

atualize este `API_BFF.md` e a collection do Postman correspondente.

---