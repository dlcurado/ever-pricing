# FRONTEND – Visão técnica e estrutural do frontend

Este arquivo descreve a organização, convenções e responsabilidades da camada frontend do Ever Trade Pricing.  
Deve ser lido por qualquer agente de IA ou desenvolvedor antes de criar, editar ou refatorar código no frontend.

---

## 1. Stack e tecnologias

- **Framework**: React com Vite como bundler.
- **Linguagem**: TypeScript em todo o frontend.
- **Biblioteca de componentes**: MUI (Material UI) ou Radix UI (confirmar qual está em uso no projeto).
- **Chamadas HTTP**: Axios ou Fetch para comunicação com o BFF.
- **Gerenciamento de estado**: a definir conforme evolução (hoje provavelmente estado local via hooks).

---

## 2. Princípios fundamentais

Estes princípios orientam qualquer decisão de implementação no frontend:

1. **O frontend consome, não calcula.**
   - Nenhum cálculo de P&L, encargos, benefícios ou ramp-up deve ser feito no frontend.
   - Todos os valores calculados vêm prontos do BFF.

2. **O frontend fala apenas com o BFF.**
   - Nenhuma chamada direta ao backend principal.
   - Toda comunicação passa pela camada BFF.

3. **Componentes enxutos e com responsabilidade clara.**
   - Separar componentes de apresentação (UI pura) de componentes com lógica de estado ou chamadas de API.

4. **Consistência visual e de UX.**
   - Manter padrão de layout, espaçamento, tipografia e interação em todas as telas.

---

## 3. Estrutura de pastas (referência)

```txt
frontend/
├── src/
│   ├── assets/              # Imagens, ícones, fontes estáticas
│   ├── components/          # Componentes reutilizáveis globais
│   │   ├── ui/              # Componentes puramente visuais (botões, cards, tabelas, etc.)
│   │   └── shared/          # Componentes com lógica compartilhada entre páginas
│   ├── pages/               # Páginas da aplicação (uma pasta por página/feature)
│   │   ├── proposals/
│   │   │   ├── ProposalListPage.tsx
│   │   │   ├── ProposalDetailPage.tsx
│   │   │   └── components/  # Componentes específicos desta página
│   │   └── ...
│   ├── services/            # Camada de chamadas HTTP ao BFF (uma por domínio)
│   │   ├── proposalService.ts
│   │   ├── clientService.ts
│   │   └── ...
│   ├── hooks/               # Custom hooks reutilizáveis
│   │   ├── useProposal.ts
│   │   └── ...
│   ├── types/               # Interfaces e types TypeScript globais
│   │   ├── proposal.types.ts
│   │   ├── client.types.ts
│   │   └── ...
│   ├── utils/               # Funções utilitárias puras (formatação, máscaras, etc.)
│   ├── contexts/            # React Contexts (quando necessário)
│   ├── router/              # Configuração de rotas (React Router ou similar)
│   └── main.tsx             # Ponto de entrada
├── public/
├── index.html
├── vite.config.ts
└── tsconfig.json
```

> Se a estrutura real do projeto divergir desta referência, a estrutura real prevalece.  
> Este arquivo deve ser atualizado para refletir a estrutura real sempre que houver mudança significativa.

---

## 4. Convenções de código

### 4.1 Componentes

- Usar **componentes funcionais** com TypeScript.
- Props sempre tipadas com `interface` ou `type`.
- Nomear componentes com **PascalCase**.
- Arquivos de componente com o mesmo nome do componente:
  - ex.: `ProposalDetailPage.tsx`, `CostGroupTable.tsx`.
- Preferir componentes pequenos e compostos em vez de um componente grande e monolítico.

Exemplo de estrutura básica:

```tsx
interface ProposalCardProps {
  proposalId: string;
  clientName: string;
  durationMonths: number;
}

const ProposalCard = ({ proposalId, clientName, durationMonths }: ProposalCardProps) => {
  return (
    // JSX aqui
  );
};

export default ProposalCard;
```

---

### 4.2 Services (chamadas ao BFF)

- Cada domínio tem seu próprio arquivo em `src/services/`.
- Usar Axios (ou Fetch, conforme o projeto) centralizado com uma instância configurada (base URL, headers, etc.).
- Services são funções assíncronas que retornam dados tipados.
- Não misturar lógica de estado ou de UI dentro dos services.

Exemplo:

```ts
// src/services/proposalService.ts
import api from './api'; // instância do Axios configurada
import { ProposalDetail } from '../types/proposal.types';

export const getProposalDetail = async (proposalId: string): Promise<ProposalDetail> => {
  const { data } = await api.get(`/proposals/${proposalId}/detail`);
  return data;
};
```

---

### 4.3 Custom Hooks

- Responsáveis por:
  - Buscar dados de services.
  - Gerenciar estado local relacionado à feature.
  - Centralizar lógica de carregamento e erro.
- Nomear com prefixo `use`:
  - ex.: `useProposalDetail`, `useMonthlyAllocation`.

Exemplo:

```ts
// src/hooks/useProposalDetail.ts
import { useState, useEffect } from 'react';
import { getProposalDetail } from '../services/proposalService';
import { ProposalDetail } from '../types/proposal.types';

export const useProposalDetail = (proposalId: string) => {
  const [data, setData] = useState<ProposalDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getProposalDetail(proposalId)
      .then(setData)
      .catch(() => setError('Erro ao carregar proposta'))
      .finally(() => setLoading(false));
  }, [proposalId]);

  return { data, loading, error };
};
```

---

### 4.4 Types e interfaces

- Todos os tipos globais ficam em `src/types/`, organizados por domínio.
- Tipos específicos de um único componente podem ficar no próprio arquivo.
- Usar `interface` para objetos/props e `type` para unions e aliases.
- Nomear types com **PascalCase**.

---

### 4.5 Utilitários

- Funções puras de formatação, máscara, conversão, etc. ficam em `src/utils/`.
- Exemplos de candidatos a `utils/`:
  - Formatação de moeda (R$ 1.234,56).
  - Formatação de percentual.
  - Conversão de índice de mês para label (ex.: "Mês 1", "Janeiro/2025", etc.).

---

## 5. Telas principais (estado atual)

### 5.1 Listagem de propostas

- Lista todas as propostas criadas.
- Dados necessários do BFF:
  - ID, nome do cliente, empresa contratante, tipo de contrato, duração, status (se aplicável).
- Ação principal: navegar para o detalhe da proposta.

---

### 5.2 Detalhe da proposta (foco atual de desenvolvimento)

Esta é a tela mais complexa e o principal foco da fase atual.

**Objetivo**: replicar a visão da aba "TIME CAMPO" da planilha original, de forma dinâmica e interativa.

### Layout conceitual da tela

A tela de detalhe da proposta pode ser pensada em três grandes áreas:

1. **Header da proposta**
   - Mostra informações-chave:
     - Cliente.
     - Empresa contratante.
     - Tipo de contrato (TP/CLT).
     - Duração (em meses).
   - Opcionalmente pode incluir ações (editar, duplicar proposta, etc.).

2. **Área principal de análise (mês x região)**

   2.1. Seletor de mês  
   - Componente que permite escolher o mês de referência:
     - Ex.: botões ou tabs: `Mês 1`, `Mês 2`, `Mês 3`, ..., `Mês N`.
   - Ao trocar o mês selecionado, a tabela de regiões e custos é atualizada.

   2.2. Tabela por região com grupos de custos  
   - Linhas representam grupos de custos; colunas representam regiões.
   - Linhas esperadas (podem ser agrupadas visualmente):

     - Headcount (número de pessoas alocadas naquele mês/região).
     - Salário base.
     - Encargos:
       - Bloco 1: incidências sobre a folha.
       - Bloco 2: férias e 13º.
       - Bloco 3: rescisão e FGTS.
     - Benefícios:
       - VR, VA, plano odontológico, convênio médico, PLR, dissídio.
     - Itens diretos:
       - PCMSO, seguro de vida, cesta de natal, outros.
     - Total de custo por região no mês selecionado.

   - Cada célula da tabela exibe o valor do grupo de custo para **[mês selecionado, região X]**.

3. **Resumo de P&L**

   - Área abaixo (ou ao lado, dependendo do layout) com um resumo consolidado:
     - Custo total de mão de obra (no mês selecionado ou no contrato inteiro, conforme contexto).
     - Custo total de itens diretos.
     - Valor base da proposta.
     - Valor com ISS.
     - Ajuste financeiro (DDL).
     - Valor final da proposta.
   - Pode existir um resumo:
     - do mês atual, e/ou
     - consolidado de toda a proposta.


**Comportamento esperado**:

- Seletor de mês:
  - Lista os meses de 1 a `durationMonths`.
  - Ao selecionar um mês, a tabela de regiões e custos atualiza.
- Tabela de regiões x custos:
  - Cada coluna é uma região.
  - Cada linha (ou grupo de linhas) é um bloco de custo.
  - Grupos esperados:
    - Headcount (número de pessoas naquele mês/região).
    - Salário base.
    - Encargos (Bloco 1, 2 e 3 separados ou agrupados).
    - Benefícios (VR, VA, plano, convênio, PLR, dissídio).
    - Itens diretos (PCMSO, seguro, cesta, etc.).
    - Total de custo por região/mês.
- Resumo de P&L:
  - Custo total de mão de obra.
  - Custo total de itens diretos.
  - Valor base da proposta.
  - Valor com ISS.
  - Ajuste financeiro (DDL).
  - Valor final da proposta.

**Dados que o BFF precisa fornecer**:

Para montar esta tela, o BFF deve fornecer (dado um `proposalId`) um payload estruturado contendo:
- Metadados da proposta (cliente, empresa, tipo, duração).
- Lista de meses disponíveis.
- Para cada mês:
  - Lista de regiões.
  - Para cada região:
    - Headcount.
    - Custos por grupo (salário, encargos bloco 1/2/3, benefícios itemizados, itens diretos).
    - Total de custo da região naquele mês.
- Resumo de P&L do mês selecionado.
- Resumo de P&L consolidado (proposta inteira).

---

## 6. Boas práticas de UX para este projeto

- **Valores monetários**: sempre formatados como moeda brasileira (R$ 1.234,56).
- **Percentuais**: com símbolo de % e casas decimais consistentes (ex.: 27,80%).
- **Meses**: exibidos como "Mês 1", "Mês 2", etc. (e opcionalmente com data relativa se disponível).
- **Estados de carregamento**: sempre exibir feedback visual (skeleton, spinner) enquanto dados do BFF carregam.
- **Estados de erro**: exibir mensagem clara e acionável em caso de falha na chamada ao BFF.
- **Tabelas com muitas colunas (regiões)**: considerar scroll horizontal controlado, com coluna de labels (grupos de custo) fixada à esquerda.

---

## 7. O que este arquivo não cobre

- Detalhes de endpoints do BFF → ver `API_BFF.md`.
- Regras de negócio de cálculo → ver `DOMAIN.md`.
- Fluxo geral entre camadas → ver `CONTEXT.md`.

---

## 8. Quando atualizar este arquivo

Atualizar `FRONTEND.md` quando:

- Uma nova página/tela relevante for criada.
- A estrutura de pastas mudar significativamente.
- Uma nova convenção de código for adotada.
- O comportamento esperado de uma tela importante mudar.

Registrar também em `CHANGELOG_CONTEXT.md`.

---