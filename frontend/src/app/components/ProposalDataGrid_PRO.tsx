import { useState } from 'react';
import {
  DataGridPro,
  GridColDef,
  GridRenderCellParams,
  GridRowParams,
  GridToolbar,
  useGridApiRef,
} from '@mui/x-data-grid-pro';
import {
  Box,
  Chip,
  IconButton,
  Tooltip,
  Typography,
  Tabs,
  Tab,
  Paper,
  Grid,
} from '@mui/material';
import {
  Visibility,
  FileCopy,
  Download,
  MoreVert,
  Info,
  TrendingDown,
  TrendingUp,
} from '@mui/icons-material';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer } from 'recharts';
import { Proposal } from '../types/proposal';

interface ProposalDataGridProps {
  proposals: Proposal[];
  onSelectionChange: (ids: string[]) => void;
}

const statusConfig = {
  draft: { label: 'Rascunho', color: 'default' as const },
  in_approval: { label: 'Em aprovação', color: 'warning' as const },
  approved: { label: 'Aprovada', color: 'success' as const },
  sent_to_client: { label: 'Enviada ao cliente', color: 'info' as const },
  rejected: { label: 'Reprovada', color: 'error' as const },
  canceled: { label: 'Cancelada', color: 'default' as const },
  lost: { label: 'Perdida', color: 'error' as const },
};

export function ProposalDataGrid({ proposals, onSelectionChange }: ProposalDataGridProps) {
  const apiRef = useGridApiRef();

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatCurrencyFull = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  const getMarginColor = (margin: number) => {
    if (margin >= 8) return 'success.main';
    if (margin >= 6) return 'warning.main';
    return 'error.main';
  };

  const columns: GridColDef[] = [
    {
      field: 'code',
      headerName: 'Código',
      width: 200,
      renderCell: (params: GridRenderCellParams) => (
        <Typography variant="body2" color="primary" fontWeight={600}>
          {params.value}
        </Typography>
      ),
    },
    {
      field: 'client',
      headerName: 'Cliente',
      width: 200,
      renderCell: (params: GridRenderCellParams) => (
        <Box>
          <Typography variant="body2" fontWeight={600}>
            {params.value}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Origem: {params.row.clientOrigin} | {params.row.currentProvider}
          </Typography>
        </Box>
      ),
    },
    {
      field: 'type',
      headerName: 'Tipo / Concorrência',
      width: 180,
      renderCell: (params: GridRenderCellParams) => (
        <Box>
          <Typography variant="body2" fontWeight={600}>
            {params.value === 'BID' ? 'BID' : 'Sem concorrência'}
          </Typography>
          {params.row.bidDate && (
            <Typography variant="caption" color="text.secondary">
              Edital: {params.row.bidDate}
            </Typography>
          )}
        </Box>
      ),
    },
    {
      field: 'executive',
      headerName: 'Executivo',
      width: 150,
    },
    {
      field: 'paymentTerm',
      headerName: 'Prazo DDL',
      width: 120,
      renderCell: (params: GridRenderCellParams) => `${params.value} dias`,
    },
    {
      field: 'commercialDiscount',
      headerName: 'Desconto Comercial',
      width: 180,
      renderCell: (params: GridRenderCellParams) => (
        <Box display="flex" alignItems="center" gap={0.5}>
          <Typography variant="body2" fontWeight={600}>
            {formatCurrency(params.value)}
          </Typography>
          <Tooltip
            title={
              <Box p={1}>
                <Typography variant="caption" display="block">
                  Suporte ao projeto: {formatCurrencyFull(params.row.discountBreakdown.projectSupport)}
                </Typography>
                <Typography variant="caption" display="block">
                  Subsídio rescisão: {formatCurrencyFull(params.row.discountBreakdown.terminationSubsidy)}
                </Typography>
                <Typography variant="caption" display="block">
                  Encargos/Impostos: {formatCurrencyFull(params.row.discountBreakdown.taxes)}
                </Typography>
              </Box>
            }
          >
            <Info fontSize="small" color="action" />
          </Tooltip>
        </Box>
      ),
    },
    {
      field: 'investment12m',
      headerName: 'Investimento 12M',
      width: 160,
      renderCell: (params: GridRenderCellParams) => (
        <Typography variant="body2" fontWeight={600}>
          {formatCurrency(params.value)}
        </Typography>
      ),
    },
    {
      field: 'investment24m',
      headerName: 'Investimento 24M',
      width: 160,
      renderCell: (params: GridRenderCellParams) => formatCurrency(params.value),
    },
    {
      field: 'grossMargin12m',
      headerName: 'Margem 12M',
      width: 120,
      renderCell: (params: GridRenderCellParams) => (
        <Typography variant="body2" fontWeight={700} color={getMarginColor(params.value)}>
          {params.value}%
        </Typography>
      ),
    },
    {
      field: 'ebitda12m',
      headerName: 'EBITDA 12M',
      width: 120,
      renderCell: (params: GridRenderCellParams) => (
        <Typography variant="body2" fontWeight={700} color={getMarginColor(params.value)}>
          {params.value}%
        </Typography>
      ),
    },
    {
      field: 'previousVersionImpact',
      headerName: 'Impacto',
      width: 160,
      renderCell: (params: GridRenderCellParams) => {
        const impact = params.value;
        if (!impact) return <Typography variant="caption" color="text.secondary">—</Typography>;
        
        return (
          <Box>
            <Box display="flex" alignItems="center" gap={0.5}>
              <TrendingDown fontSize="small" color="success" />
              <Typography variant="caption" color="success.main">
                Preço: {formatCurrency(Math.abs(impact.priceChange))}
              </Typography>
            </Box>
            <Box display="flex" alignItems="center" gap={0.5}>
              <TrendingDown fontSize="small" color="warning" />
              <Typography variant="caption" color="warning.main">
                Margem: {Math.abs(impact.marginChange)} p.p.
              </Typography>
            </Box>
          </Box>
        );
      },
    },
    {
      field: 'status',
      headerName: 'Status',
      width: 150,
      renderCell: (params: GridRenderCellParams) => (
        <Chip
          label={statusConfig[params.value as keyof typeof statusConfig].label}
          color={statusConfig[params.value as keyof typeof statusConfig].color}
          size="small"
        />
      ),
    },
    {
      field: 'lastUpdate',
      headerName: 'Última Atualização',
      width: 160,
    },
    {
      field: 'actions',
      headerName: 'Ações',
      width: 150,
      sortable: false,
      renderCell: (params: GridRenderCellParams) => (
        <Box display="flex" gap={0.5}>
          <Tooltip title="Ver">
            <IconButton size="small">
              <Visibility fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Duplicar">
            <IconButton size="small">
              <FileCopy fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Exportar">
            <IconButton size="small">
              <Download fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Mais ações">
            <IconButton size="small">
              <MoreVert fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>
      ),
    },
  ];

  return (
    <Box sx={{ width: '100%' }}>
      <DataGridPro
        apiRef={apiRef}
        rows={proposals}
        columns={columns}
        checkboxSelection
        disableRowSelectionOnClick
        onRowSelectionModelChange={(newSelection) => {
          onSelectionChange(newSelection as string[]);
        }}
        getDetailPanelContent={(params: GridRowParams) => (
          <ProposalDetailPanel proposal={params.row as Proposal} />
        )}
        getDetailPanelHeight={() => 'auto'}
        pageSizeOptions={[20, 50, 100]}
        initialState={{
          pagination: { paginationModel: { pageSize: 20 } },
        }}
        slots={{
          toolbar: GridToolbar,
        }}
        slotProps={{
          toolbar: {
            showQuickFilter: false,
            printOptions: { disableToolbarButton: true },
          },
        }}
        sx={{
          '& .MuiDataGrid-row:hover': {
            cursor: 'pointer',
          },
          '& .MuiDataGrid-cell': {
            py: 1,
          },
        }}
      />
    </Box>
  );
}

// Componente de painel de detalhes expandível
function ProposalDetailPanel({ proposal }: { proposal: Proposal }) {
  const [activeTab, setActiveTab] = useState(0);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  const getMarginColor = (margin: number) => {
    if (margin >= 8) return 'success.main';
    if (margin >= 6) return 'warning.main';
    return 'error.main';
  };

  return (
    <Paper sx={{ m: 2, p: 3 }} elevation={0}>
      <Tabs value={activeTab} onChange={(_, newValue) => setActiveTab(newValue)} sx={{ mb: 3 }}>
        <Tab label="Resumo Financeiro" />
        <Tab label="Condições" />
        <Tab label="Observações" />
      </Tabs>

      {/* Tab: Resumo Financeiro */}
      {activeTab === 0 && (
        <Box>
          <Grid container spacing={2} mb={3}>
            <Grid item xs={12} sm={6} md={3}>
              <Paper elevation={0} sx={{ p: 2, bgcolor: 'grey.50' }}>
                <Typography variant="caption" color="text.secondary">
                  Receita Bruta 12M
                </Typography>
                <Typography variant="h6" fontWeight={600}>
                  {formatCurrency(proposal.financialSummary.grossRevenue12m)}
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Paper elevation={0} sx={{ p: 2, bgcolor: 'grey.50' }}>
                <Typography variant="caption" color="text.secondary">
                  Receita Bruta 24M
                </Typography>
                <Typography variant="h6" fontWeight={600}>
                  {formatCurrency(proposal.financialSummary.grossRevenue24m)}
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Paper elevation={0} sx={{ p: 2, bgcolor: 'grey.50' }}>
                <Typography variant="caption" color="text.secondary">
                  Custo do Serviço 12M
                </Typography>
                <Typography variant="h6" fontWeight={600}>
                  {formatCurrency(proposal.financialSummary.serviceCost12m)}
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Paper elevation={0} sx={{ p: 2, bgcolor: 'grey.50' }}>
                <Typography variant="caption" color="text.secondary">
                  Margem Bruta (R$)
                </Typography>
                <Typography variant="h6" fontWeight={600}>
                  {formatCurrency(proposal.financialSummary.grossMarginValue)}
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Paper elevation={0} sx={{ p: 2, bgcolor: 'grey.50' }}>
                <Typography variant="caption" color="text.secondary">
                  Margem Bruta (%)
                </Typography>
                <Typography variant="h5" fontWeight={700} color={getMarginColor(proposal.grossMargin12m)}>
                  {proposal.grossMargin12m}%
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Paper elevation={0} sx={{ p: 2, bgcolor: 'grey.50' }}>
                <Typography variant="caption" color="text.secondary">
                  EBITDA (R$)
                </Typography>
                <Typography variant="h5" fontWeight={700}>
                  {formatCurrency(proposal.financialSummary.ebitdaValue)}
                </Typography>
              </Paper>
            </Grid>
          </Grid>

          <Typography variant="subtitle2" fontWeight={600} mb={2}>
            Investimento por Período
          </Typography>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={proposal.financialSummary.investmentByYear}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="year" />
              <YAxis />
              <RechartsTooltip formatter={(value: number) => formatCurrency(value)} />
              <Bar dataKey="value" fill="#1976d2" />
            </BarChart>
          </ResponsiveContainer>
        </Box>
      )}

      {/* Tab: Condições */}
      {activeTab === 1 && (
        <Grid container spacing={3}>
          <Grid item xs={12} sm={6}>
            <Typography variant="caption" color="text.secondary">
              Tipo de Contrato
            </Typography>
            <Typography variant="body1" fontWeight={600}>
              {proposal.conditions.contractType}
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography variant="caption" color="text.secondary">
              Tempo de Contrato
            </Typography>
            <Typography variant="body1" fontWeight={600}>
              {proposal.conditions.contractDuration} meses
            </Typography>
          </Grid>
          <Grid item xs={12}>
            <Typography variant="caption" color="text.secondary">
              Código de Faturamento
            </Typography>
            <Typography variant="body1" fontWeight={600}>
              {proposal.conditions.billingCode}
            </Typography>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography variant="caption" color="text.secondary">
              Prazo de Pagamento
            </Typography>
            <Typography variant="body1" fontWeight={600}>
              {proposal.conditions.paymentTerm} dias
            </Typography>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography variant="caption" color="text.secondary">
              Taxa Financeira
            </Typography>
            <Typography variant="body1" fontWeight={600}>
              {proposal.conditions.financialRate}%
            </Typography>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography variant="caption" color="text.secondary">
              Encargo Financeiro (DDL)
            </Typography>
            <Typography variant="body1" fontWeight={600}>
              {formatCurrency(proposal.conditions.ddlCharge)}
            </Typography>
          </Grid>
        </Grid>
      )}

      {/* Tab: Observações */}
      {activeTab === 2 && (
        <Typography variant="body2" color="text.secondary">
          {proposal.observations || 'Nenhuma observação registrada.'}
        </Typography>
      )}
    </Paper>
  );
}
