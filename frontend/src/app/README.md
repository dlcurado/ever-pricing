# Sistema de Gestão de Propostas Comerciais

## 📋 Visão Geral

Sistema de gestão de propostas comerciais desenvolvido com React 18, TypeScript, Material-UI v5/v7 e DataGrid Pro.

## 🏗️ Arquitetura

### Tecnologias Utilizadas

- **Framework**: React 18 + TypeScript
- **Build**: Vite 5.4.2
- **UI**: Material-UI v7 (@mui/material, @mui/x-data-grid-pro)
- **State Management**: Redux Toolkit Query (RTK Query)
- **CSS**: TailwindCSS
- **Charts**: Recharts
- **Icons**: Material Icons

### Estrutura de Pastas

```
src/app/
├── components/          # Componentes React
│   ├── ProposalDataGrid.tsx      # DataGrid principal com expansão
│   ├── ProposalFilters.tsx       # Filtros e busca
│   ├── AdvancedFilters.tsx       # Painel de filtros avançados
│   ├── BulkActions.tsx           # Ações em massa
│   └── SummaryStats.tsx          # Totalizadores
├── data/                # Dados mockados
│   └── mockProposals.ts
├── store/               # Redux Toolkit
│   ├── api.ts          # RTK Query endpoints
│   ├── store.ts        # Store configuration
│   └── hooks.ts        # Typed hooks
├── types/               # TypeScript types
│   └── proposal.ts
├── theme.ts            # Material-UI theme
├── App.tsx             # App principal (com dados mock)
└── AppWithRTK.tsx      # App com RTK Query (para backend)
```

## 🚀 Como Usar

### Modo Development (Mock Data)

O arquivo `App.tsx` atual usa dados mockados e funciona standalone:

```tsx
import App from './app/App';
```

### Modo Production (Com Backend)

Para conectar ao backend via RTK Query:

1. **Configure o Provider** no seu `main.tsx`:

```tsx
import { Provider } from 'react-redux';
import { store } from './app/store/store';
import App from './app/AppWithRTK'; // Usar versão com RTK

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);
```

2. **Configure o Proxy** no `vite.config.ts`:

```typescript
export default defineConfig({
  server: {
    proxy: {
      '/bff': {
        target: 'http://localhost:3000', // Seu backend
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/bff/, ''),
      },
    },
  },
});
```

3. **Ajuste os Endpoints** em `src/app/store/api.ts` conforme sua API:

```typescript
baseQuery: fetchBaseQuery({ 
  baseUrl: '/bff',
  prepareHeaders: (headers) => {
    const token = localStorage.getItem('token');
    if (token) {
      headers.set('authorization', `Bearer ${token}`);
    }
    return headers;
  },
}),
```

## 📡 API Endpoints

Os seguintes endpoints estão configurados no RTK Query:

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/proposals` | Listar todas propostas |
| GET | `/proposals/:id` | Buscar proposta por ID |
| POST | `/proposals` | Criar nova proposta |
| PUT | `/proposals/:id` | Atualizar proposta |
| PATCH | `/proposals/:id/status` | Atualizar status |
| DELETE | `/proposals/:id` | Deletar proposta |
| POST | `/proposals/:id/duplicate` | Duplicar proposta |
| POST | `/proposals/export` | Exportar propostas (XLSX) |

## 🎨 Customização

### Tema Material-UI

O tema está definido em `src/app/theme.ts`. Você pode customizar:

```typescript
export const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2', // Sua cor primária
    },
    // ... outras cores
  },
  typography: {
    fontFamily: ['...'],
  },
});
```

### DataGrid Columns

Customize as colunas em `src/app/components/ProposalDataGrid.tsx`:

```typescript
const columns: GridColDef[] = [
  {
    field: 'code',
    headerName: 'Código',
    width: 200,
    renderCell: (params) => { /* ... */ },
  },
  // ... outras colunas
];
```

## 🔧 Funcionalidades

### ✅ Implementadas

- [x] Listagem de propostas com DataGrid Pro
- [x] Filtros rápidos (Status, Tipo)
- [x] Filtros avançados (Data, Origem, Margem, Desconto, Código)
- [x] Busca por texto (Cliente, Código, Executivo)
- [x] Seleção múltipla com checkboxes
- [x] Ações em massa (Exportar, Duplicar, Alterar Status)
- [x] Expansão de linhas com detalhes (Financeiro, Condições, Observações)
- [x] Gráficos de investimento por período
- [x] Tooltips informativos
- [x] Badges de status coloridos
- [x] Indicadores de margem com cores
- [x] Totalizadores (Investimento, Margem Média, Status)
- [x] Paginação nativa do DataGrid
- [x] Integração com RTK Query (preparada)

### 🎯 Próximos Passos

- [ ] Modal para criar/editar proposta
- [ ] Diálogo de confirmação para ações destrutivas
- [ ] Salvar e carregar "visões" de filtros
- [ ] Exportação de PDF
- [ ] Histórico de versões
- [ ] Comentários e aprovações
- [ ] Notificações em tempo real
- [ ] Logs de auditoria

## 📝 Types

### Proposal Type

```typescript
export interface Proposal {
  id: string;
  code: string;
  client: string;
  clientOrigin: string;
  currentProvider: string;
  type: 'BID' | 'direct';
  bidDate?: string;
  sendDate?: string;
  executive: string;
  paymentTerm: number;
  commercialDiscount: number;
  discountBreakdown: {
    projectSupport: number;
    terminationSubsidy: number;
    taxes: number;
  };
  investment12m: number;
  investment24m: number;
  grossMargin12m: number;
  ebitda12m: number;
  previousVersionImpact?: {
    priceChange: number;
    marginChange: number;
  };
  status: ProposalStatus;
  lastUpdate: string;
  financialSummary: { /* ... */ };
  conditions: { /* ... */ };
  observations: string;
}
```

## 🔐 Permissões

Conforme as guidelines, considere três perfis:

1. **Super Admin**: Cria, edita, deleta, altera parâmetros
2. **Revisor**: Visualiza tudo, comenta, não altera parâmetros
3. **Cliente**: Visualização simplificada, sem dados internos

## 🐛 Troubleshooting

### DataGrid Pro License

Se você ver um erro de licença do DataGrid Pro:

```bash
# DataGrid Pro requer licença comercial
# Para desenvolvimento, você pode usar a versão Community:
npm install @mui/x-data-grid
```

### Proxy não funciona

Certifique-se de configurar o proxy tanto no `vite.config.ts` (dev) quanto no `nginx.conf` (production).

## 📚 Documentação

- [Material-UI](https://mui.com/)
- [DataGrid Pro](https://mui.com/x/react-data-grid/)
- [Redux Toolkit](https://redux-toolkit.js.org/)
- [RTK Query](https://redux-toolkit.js.org/rtk-query/overview)
- [Recharts](https://recharts.org/)
