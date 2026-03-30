# ARCHITECTURE – Visão técnica

## 1. Backend (API principal)
- Stack: NestJS, TypeORM, PostgreSQL.
- Organização:
  - `src/modules/<module-name>/` com:
    - `entities/`
    - `dto/`
    - `services/`
    - `controllers/`
- Responsabilidades:
  - Toda lógica de negócio e cálculo de P&L.
  - Endpoints CRUD para Client, Proposal, Parameters, LaborChargeProvision, RegionalLaborBenefit, MonthlyLaborAllocation, CostItems.

## 2. BFF
- Stack: NestJS.
- Responsabilidades:
  - Fazer chamadas HTTP ao backend usando HttpService (Axios).
  - Expor endpoints que já tragam:
    - Proposta + headcount + custos + P&L em formato pronto para a tela.

## 3. Frontend
- Stack: React, Vite, TypeScript, MUI ou Radix.
- Features foco:
  - Tela de detalhe de proposta:
    - Seletor de mês.
    - Colunas por região.
    - Grupos de custos detalhados.
    - Resumo consolidado de P&L.

## 4. Infra
- Docker Compose com serviços:
  - `backend`, `bff`, `frontend`, `db`.