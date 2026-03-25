import { useState, useMemo } from 'react';
import {
  Box,
  Typography,
  Button,
  IconButton,
  Paper,
  CircularProgress,
  Alert,
} from '@mui/material';
import { Add, HelpOutline } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { ProposalFilters } from '../components/ProposalFilters';
import { BulkActions } from '../components/BulkActions';
import { ProposalDataGrid } from '../components/ProposalDataGrid';
import { SummaryStats } from '../components/SummaryStats';
import ProposalCalculationModal from '../components/proposals/ProposalCalculationModal';
import {
  useGetProposalsQuery,
  useExportProposalsMutation,
  useDuplicateProposalMutation,
  useUpdateProposalStatusMutation,
} from '../store/api';

export default function ProposalsListPage() {
  const navigate = useNavigate();

  // RTK Query: Buscar propostas do backend
  const { data: proposals = [], isLoading, error } = useGetProposalsQuery();

  // Mutations
  const [exportProposals] = useExportProposalsMutation();
  const [duplicateProposal] = useDuplicateProposalMutation();
  const [updateProposalStatus] = useUpdateProposalStatusMutation();

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<any>({});
  const [selectedProposalId, setSelectedProposalId] = useState<string | null>(null);
  const [isCalculationsOpen, setIsCalculationsOpen] = useState(false);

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

  const handleRowClick = (proposalId: string) => {
    setSelectedProposalId(proposalId);
    setIsCalculationsOpen(true);
  };

  const handleCalcModalClose = () => {
    setIsCalculationsOpen(false);
    setSelectedProposalId(null);
  };

  // Handlers de ações em massa
  const handleExport = async () => {
    try {
      const blob = await exportProposals(selectedIds).unwrap();

      // Download do arquivo
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `propostas_${new Date().toISOString().split('T')[0]}.xlsx`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('Erro ao exportar:', error);
      alert('Erro ao exportar propostas');
    }
  };

  const handleDuplicate = async () => {
    try {
      // Duplica apenas a primeira proposta selecionada (ajuste conforme necessário)
      if (selectedIds.length > 0) {
        await duplicateProposal(selectedIds[0]).unwrap();
        alert('Proposta duplicada com sucesso!');
        setSelectedIds([]);
      }
    } catch (error) {
      console.error('Erro ao duplicar:', error);
      alert('Erro ao duplicar proposta');
    }
  };

  const handleChangeStatus = async () => {
    // Implementar diálogo para selecionar novo status
    const newStatus = prompt('Novo status (draft, in_approval, approved, etc.):');
    if (!newStatus) return;

    try {
      await Promise.all(
        selectedIds.map((id) =>
          updateProposalStatus({ id, status: newStatus as any }).unwrap()
        )
      );
      alert('Status atualizado com sucesso!');
      setSelectedIds([]);
    } catch (error) {
      console.error('Erro ao atualizar status:', error);
      alert('Erro ao atualizar status');
    }
  };

  // Estados de loading e erro
  if (isLoading) {
    return (
      <Box
        sx={{
          minHeight: '50vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ p: 3 }}>
        <Alert severity="error">
          Erro ao carregar propostas. Verifique sua conexão com o backend.
        </Alert>
      </Box>
    );
  }

  return (
    <Box sx={{ spaceY: 6 }}>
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
          onClick={() => navigate('/propostas/novo')}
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
          onRowClick={handleRowClick}
        />
      </Paper>

      <ProposalCalculationModal
        proposalId={selectedProposalId}
        open={isCalculationsOpen}
        onClose={handleCalcModalClose}
      />
    </Box>
  );
}