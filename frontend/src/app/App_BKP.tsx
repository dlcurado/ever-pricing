import { useState, useMemo } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  IconButton,
  Paper,
  ThemeProvider,
} from '@mui/material';
import { Add, HelpOutline } from '@mui/icons-material';
import { ProposalFilters } from './components/ProposalFilters';
import { BulkActions } from './components/BulkActions';
import { ProposalDataGrid } from './components/ProposalDataGrid_PRO';
import { SummaryStats } from './components/SummaryStats';
import { mockProposals } from './data/mockProposals';
import { Proposal } from './types/proposal';
import { theme } from './theme';

export default function App() {
  const [proposals] = useState<Proposal[]>(mockProposals);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<any>({});

  // Filtrar propostas
  const filteredProposals = useMemo(() => {
    return proposals.filter((proposal) => {
      // Filtro de busca
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const searchableText = [
          proposal.code,
          proposal.client,
          proposal.executive,
        ].join(' ').toLowerCase();
        
        if (!searchableText.includes(query)) return false;
      }

      // Filtro de status
      if (filters.status && filters.status !== 'all' && proposal.status !== filters.status) {
        return false;
      }

      // Filtro de tipo
      if (filters.type && filters.type !== 'all' && proposal.type !== filters.type) {
        return false;
      }

      return true;
    });
  }, [proposals, searchQuery, filters]);

  // Estatísticas
  const stats = useMemo(() => {
    const totalInvestment12m = filteredProposals.reduce(
      (sum, p) => sum + p.investment12m,
      0
    );
    const averageMargin =
      filteredProposals.reduce((sum, p) => sum + p.grossMargin12m, 0) /
      (filteredProposals.length || 1);
    
    const statusCounts = {
      in_approval: filteredProposals.filter(p => p.status === 'in_approval').length,
      approved: filteredProposals.filter(p => p.status === 'approved').length,
      lost: filteredProposals.filter(p => p.status === 'lost').length,
    };

    return { totalInvestment12m, averageMargin, statusCounts };
  }, [filteredProposals]);

  // Handlers de ações em massa
  const handleExport = () => {
    console.log('Exportar propostas:', selectedIds);
    alert(`Exportando ${selectedIds.length} propostas...`);
  };

  const handleDuplicate = () => {
    console.log('Duplicar propostas:', selectedIds);
    alert(`Duplicando ${selectedIds.length} propostas...`);
  };

  const handleChangeStatus = () => {
    console.log('Alterar status:', selectedIds);
    alert(`Alterando status de ${selectedIds.length} propostas...`);
  };

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ minHeight: '100vh', bgcolor: 'grey.50', py: 3 }}>
        <Container maxWidth={false} sx={{ maxWidth: 1800 }}>
          <Box className="space-y-6">
            {/* Cabeçalho */}
            <Box display="flex" justifyContent="space-between" alignItems="flex-start" flexWrap="wrap" gap={2}>
              <Box>
                <Box display="flex" alignItems="center" gap={1}>
                  <Typography variant="h3" component="h1" fontWeight={600}>
                    Propostas
                  </Typography>
                  <IconButton size="small" title="Ajuda">
                    <HelpOutline />
                  </IconButton>
                </Box>
                <Typography variant="body2" color="text.secondary" mt={0.5}>
                  Visão geral de todas as propostas comerciais
                </Typography>
              </Box>
              
              <Button
                variant="contained"
                startIcon={<Add />}
                size="large"
              >
                Nova proposta
              </Button>
            </Box>

            {/* Filtros */}
            <ProposalFilters
              onSearch={setSearchQuery}
              onFilterChange={setFilters}
            />

            {/* Ações em massa */}
            <BulkActions
              selectedCount={selectedIds.length}
              onExport={handleExport}
              onDuplicate={handleDuplicate}
              onChangeStatus={handleChangeStatus}
            />

            {/* Estatísticas */}
            <SummaryStats
              totalInvestment12m={stats.totalInvestment12m}
              averageMargin={stats.averageMargin}
              statusCounts={stats.statusCounts}
            />

            {/* DataGrid */}
            <Paper elevation={1}>
              <ProposalDataGrid
                proposals={filteredProposals}
                onSelectionChange={setSelectedIds}
              />
            </Paper>
          </Box>
        </Container>
      </Box>
    </ThemeProvider>
  );
}