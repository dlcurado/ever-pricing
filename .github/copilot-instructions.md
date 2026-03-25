# Copilot Instructions — Ever Trade Pricing

## O que é esse projeto
Sistema de precificação de propostas comerciais chamado Ever Trade Pricing. 
Permite montar times por estado, calcular encargos, benefícios, fees, impostos 
e gerar uma visão de P&L mês a mês para análise de viabilidade de contratos.

## Stack técnica
- **Backend:** NestJS v11 com TypeScript, TypeORM, PostgreSQL, Redis
- **Frontend:** Next.js com TypeScript e TailwindCSS
- **Infra:** Docker Compose orquestrando todos os serviços
- **ORM:** TypeORM com entidades decoradas, sem query builder raw salvo quando necessário
- **Config:** Todas as variáveis de ambiente via @nestjs/config — nunca hardcode de credenciais

## Estrutura de pastas esperada
ever-trade-pricing/ ├── backend/ # NestJS │ ├── src/ │ │ ├── modules/ # um módulo por domínio │ │ ├── entities/ │ │ ├── config/ │ │ └── main.ts │ └── Dockerfile ├── frontend/ # Next.js │ ├── app/ │ └── Dockerfile ├── scripts/ # Python para extração de planilha └── docker-compose.yml

## Plano de execução em etapas
- **Etapa 1** — Infraestrutura base: Docker Compose com Postgres + Redis, estrutura de pastas, configuração do NestJS e Next.js
- **Etapa 2** — Extração da planilha: Script Python que lê todas as abas e gera JSON estruturado, depois popula o banco
- **Etapa 3** — Motor de cálculo: Lógica de encargos, benefícios por estado, fee, impostos e progressão mensal em código testável
- **Etapa 4** — API e banco: Endpoints para criar propostas, configurar parâmetros, definir times por estado e quantidade
- **Etapa 5** — Frontend admin: Telas de parametrização, montagem de times, progressão mensal customizada
- **Etapa 6** — P&L e DRE: Dashboard com visão mês a mês e viabilidade do contrato
- **Etapa 7** — Visão do cliente: Versão enxuta com isolamento total por cliente via row-level security

## Convenções de código
- Sempre TypeScript estrito — sem `any` salvo justificativa explícita
- Módulos NestJS separados por domínio (ex: `PropostasModule`, `ParametrosModule`)
- DTOs com validação via `class-validator`
- Respostas de API padronizadas com envelope `{ data, meta, error }`
- `synchronize: true` no TypeORM apenas em ambiente de desenvolvimento
- Row-level security obrigatório em tudo que envolve dados de clientes (Etapa 7)
- Migrações TypeORM para qualquer alteração de schema em produção

## Restrições importantes
- Nunca sugerir `synchronize: true` fora de contexto de dev
- Nunca hardcodar senhas, hosts ou chaves — sempre via variável de ambiente
- Sempre verificar compatibilidade de versão antes de sugerir um novo pacote (o projeto usa NestJS v11)
- Sinalizar explicitamente quando uma sugestão pode introduzir breaking change

## Como responder
- Sempre entregar código completo e funcional, não fragmentos soltos
- Quando houver mais de uma abordagem, explicar brevemente o tradeoff antes de escolher uma
- Indicar em qual etapa do plano a sugestão se encaixa
- Se um erro for colado, diagnosticar a causa raiz antes de propor o fix