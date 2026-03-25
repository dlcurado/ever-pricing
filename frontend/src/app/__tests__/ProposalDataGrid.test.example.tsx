/**
 * Exemplos de testes para os componentes
 * 
 * Para usar, instale:
 * pnpm add -D @testing-library/react @testing-library/jest-dom @testing-library/user-event vitest jsdom
 * 
 * Configure vitest.config.ts:
 * 
 * import { defineConfig } from 'vitest/config';
 * 
 * export default defineConfig({
 *   test: {
 *     globals: true,
 *     environment: 'jsdom',
 *     setupFiles: './src/test/setup.ts',
 *   },
 * });
 */

import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { ThemeProvider } from '@mui/material';
import { ProposalDataGrid } from '../components/ProposalDataGrid_PRO';
import { theme } from '../theme';
import { mockProposals } from '../data/mockProposals';

// Mock store
const mockStore = configureStore({
  reducer: {
    // Add your reducers
  },
});

const renderWithProviders = (component: React.ReactElement) => {
  return render(
    <Provider store={mockStore}>
      <ThemeProvider theme={theme}>
        {component}
      </ThemeProvider>
    </Provider>
  );
};

describe('ProposalDataGrid', () => {
  it('should render the data grid with proposals', () => {
    const onSelectionChange = vi.fn();
    
    renderWithProviders(
      <ProposalDataGrid 
        proposals={mockProposals} 
        onSelectionChange={onSelectionChange}
      />
    );

    // Verifica se o código da primeira proposta está na tela
    expect(screen.getByText('CAMIL_2026_90DDL_V1')).toBeInTheDocument();
    expect(screen.getByText('CAMIL')).toBeInTheDocument();
  });

  it('should call onSelectionChange when checkbox is clicked', async () => {
    const onSelectionChange = vi.fn();
    
    renderWithProviders(
      <ProposalDataGrid 
        proposals={mockProposals} 
        onSelectionChange={onSelectionChange}
      />
    );

    // Clica no checkbox da primeira linha
    const checkboxes = screen.getAllByRole('checkbox');
    fireEvent.click(checkboxes[1]); // [0] é o checkbox "select all"

    expect(onSelectionChange).toHaveBeenCalled();
  });

  it('should display correct status badges', () => {
    renderWithProviders(
      <ProposalDataGrid 
        proposals={mockProposals} 
        onSelectionChange={vi.fn()}
      />
    );

    expect(screen.getByText('Em aprovação')).toBeInTheDocument();
    expect(screen.getByText('Aprovada')).toBeInTheDocument();
  });

  it('should format currency correctly', () => {
    renderWithProviders(
      <ProposalDataGrid 
        proposals={mockProposals} 
        onSelectionChange={vi.fn()}
      />
    );

    // Verifica formatação de moeda brasileira
    expect(screen.getByText(/R\$\s*88\.003\.482/)).toBeInTheDocument();
  });
});

describe('ProposalFilters', () => {
  it('should call onSearch when typing in search field', async () => {
    const { ProposalFilters } = await import('../components/ProposalFilters');
    const onSearch = vi.fn();
    const onFilterChange = vi.fn();

    renderWithProviders(
      <ProposalFilters 
        onSearch={onSearch} 
        onFilterChange={onFilterChange}
      />
    );

    const searchInput = screen.getByPlaceholderText(/Buscar por cliente/);
    fireEvent.change(searchInput, { target: { value: 'CAMIL' } });

    expect(onSearch).toHaveBeenCalledWith('CAMIL');
  });

  it('should call onFilterChange when status is selected', async () => {
    const { ProposalFilters } = await import('../components/ProposalFilters');
    const onSearch = vi.fn();
    const onFilterChange = vi.fn();

    renderWithProviders(
      <ProposalFilters 
        onSearch={onSearch} 
        onFilterChange={onFilterChange}
      />
    );

    // Seleciona um status (implementação depende da estrutura do select)
    // Este é um exemplo genérico
    const statusSelect = screen.getByLabelText(/Status/);
    fireEvent.mouseDown(statusSelect);
    
    const approvedOption = screen.getByText('Aprovada');
    fireEvent.click(approvedOption);

    expect(onFilterChange).toHaveBeenCalledWith({ status: 'approved' });
  });
});

describe('BulkActions', () => {
  it('should not render when no proposals are selected', async () => {
    const { BulkActions } = await import('../components/BulkActions');
    
    const { container } = renderWithProviders(
      <BulkActions 
        selectedCount={0}
        onExport={vi.fn()}
        onDuplicate={vi.fn()}
        onChangeStatus={vi.fn()}
      />
    );

    expect(container).toBeEmptyDOMElement();
  });

  it('should render action buttons when proposals are selected', async () => {
    const { BulkActions } = await import('../components/BulkActions');
    
    renderWithProviders(
      <BulkActions 
        selectedCount={3}
        onExport={vi.fn()}
        onDuplicate={vi.fn()}
        onChangeStatus={vi.fn()}
      />
    );

    expect(screen.getByText('3 propostas selecionadas')).toBeInTheDocument();
    expect(screen.getByText('Exportar XLSX')).toBeInTheDocument();
    expect(screen.getByText('Duplicar')).toBeInTheDocument();
    expect(screen.getByText('Alterar Status')).toBeInTheDocument();
  });

  it('should call onExport when export button is clicked', async () => {
    const { BulkActions } = await import('../components/BulkActions');
    const onExport = vi.fn();
    
    renderWithProviders(
      <BulkActions 
        selectedCount={2}
        onExport={onExport}
        onDuplicate={vi.fn()}
        onChangeStatus={vi.fn()}
      />
    );

    const exportButton = screen.getByText('Exportar XLSX');
    fireEvent.click(exportButton);

    expect(onExport).toHaveBeenCalled();
  });
});

describe('SummaryStats', () => {
  it('should display total investment correctly', async () => {
    const { SummaryStats } = await import('../components/SummaryStats');
    
    renderWithProviders(
      <SummaryStats 
        totalInvestment12m={100000000}
        averageMargin={7.5}
        statusCounts={{
          in_approval: 5,
          approved: 2,
          lost: 1,
        }}
      />
    );

    expect(screen.getByText(/R\$\s*100\.000\.000/)).toBeInTheDocument();
    expect(screen.getByText('7.5%')).toBeInTheDocument();
    expect(screen.getByText('5')).toBeInTheDocument(); // in_approval count
  });
});

/**
 * Testes de Integração com RTK Query
 */
describe('RTK Query Integration', () => {
  it('should fetch proposals from API', async () => {
    // Mock da API
    const { proposalsApi } = await import('../store/api');
    
    // Criar um store de teste com a API
    const testStore = configureStore({
      reducer: {
        [proposalsApi.reducerPath]: proposalsApi.reducer,
      },
      middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(proposalsApi.middleware),
    });

    // Exemplo de teste (precisa ajustar conforme sua implementação)
    // const result = await testStore.dispatch(
    //   proposalsApi.endpoints.getProposals.initiate()
    // );
    
    // expect(result.data).toBeDefined();
  });
});
