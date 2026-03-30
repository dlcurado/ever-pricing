import { Alert, Box, CircularProgress, Container, Paper, Skeleton, Stack, Typography } from '@mui/material';
import { useParams } from 'react-router-dom';
import { useState } from 'react';
import { useGetProposalCalculationFullQuery, useGetLaborChargeProvisionsQuery, useGetRegionalLaborBenefitsQuery } from '../store/api';
import { ProposalCalculatorService } from '../services/proposalCalculatorService';
import ProposalHeader from '../components/proposals/ProposalHeader';
import ProposalCalculationTable from '../components/proposals/ProposalCalculationTable';
import MonthSelector from '../components/proposals/MonthSelector';
import ProposalPLSummary from '../components/proposals/ProposalPLSummary';

export default function ProposalCalculationPage() {
  const { proposalId } = useParams<{ proposalId: string }>();
  const { data: calculationData, isLoading, error } = useGetProposalCalculationFullQuery(proposalId || '', {
    skip: !proposalId,
  });

  const { data: laborChargesData } = useGetLaborChargeProvisionsQuery(
    {
      empresa: calculationData?.proposal.empresa || '',
      tipoContrato: calculationData?.proposal.tipoContrato || '',
    },
    { skip: !calculationData?.proposal }
  );
  const { data: regionalBenefitsData } = useGetRegionalLaborBenefitsQuery();

  const [selectedMonth, setSelectedMonth] = useState(1);

  if (!proposalId) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="error">ID da proposta não fornecido na URL</Alert>
      </Container>
    );
  }

  if (isLoading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Stack spacing={2}>
          {/* Skeleton para Header */}
          <Paper sx={{ p: 3 }}>
            <Skeleton variant="text" width="40%" height={40} sx={{ mb: 2 }} />
            <Skeleton variant="text" width="100%" height={20} sx={{ mb: 2 }} />
            <Stack direction="row" spacing={2}>
              {Array.from({ length: 4 }).map((_, i) => (
                <Box key={i} sx={{ flex: 1 }}>
                  <Skeleton variant="text" width="80%" height={16} sx={{ mb: 1 }} />
                  <Skeleton variant="text" width="100%" height={24} />
                </Box>
              ))}
            </Stack>
          </Paper>

          {/* Skeleton para Month Selector */}
          <Paper sx={{ p: 2 }}>
            <Skeleton variant="text" width="30%" height={24} sx={{ mb: 2 }} />
            <Skeleton variant="rectangular" width="100%" height={60} />
          </Paper>

          {/* Skeleton para Tabela */}
          <Paper sx={{ p: 2 }}>
            <Skeleton variant="rectangular" width="100%" height={300} />
          </Paper>

          {/* Skeleton para P&L */}
          <Paper sx={{ p: 2 }}>
            <Skeleton variant="text" width="30%" height={24} sx={{ mb: 2 }} />
            <Stack direction="row" spacing={2}>
              {Array.from({ length: 3 }).map((_, i) => (
                <Box key={i} sx={{ flex: 1 }}>
                  <Skeleton variant="rectangular" width="100%" height={80} />
                </Box>
              ))}
            </Stack>
          </Paper>
        </Stack>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert
          severity="error"
          action={
            <Box
              component="button"
              onClick={() => window.location.reload()}
              sx={{
                cursor: 'pointer',
                backgroundColor: 'transparent',
                border: 'none',
                color: '#d32f2f',
                fontWeight: 600,
                textDecoration: 'underline',
                '&:hover': { textDecoration: 'none' },
              }}
            >
              Recarregar
            </Box>
          }
        >
          Erro ao carregar proposta. Verifique se o ID está correto e tente novamente.
        </Alert>
      </Container>
    );
  }

  if (!calculationData) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="warning">Nenhuma proposta encontrada</Alert>
      </Container>
    );
  }

  const {
    proposal,
    parameters,
    monthlyLaborAllocations: allocations,
    costItems,
    calculation,
  } = calculationData || {};

  const laborCharges = laborChargesData || [];
  const regionalBenefits = regionalBenefitsData || [];

  if (!proposal) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="warning">Dados de proposta inválidos</Alert>
      </Container>
    );
  }

  const totalMonths = proposal.tempoContratoMeses || 1;
  const isValidMonth = selectedMonth >= 1 && selectedMonth <= totalMonths;

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Stack spacing={3}>
        {/* Header com Informações da Proposta */}
        <ProposalHeader proposal={proposal} />

        {/* Seletor de Mês */}
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
            Período de Análise
          </Typography>
          <MonthSelector
            selectedMonth={selectedMonth}
            totalMonths={totalMonths}
            onMonthChange={setSelectedMonth}
          />
        </Paper>

        {!isValidMonth && (
          <Alert severity="warning">
            Mês selecionado fora do intervalo válido (1 a {totalMonths})
          </Alert>
        )}

        {/* Tabela de Cálculo */}
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
            Detalhamento de Custos - Mês {selectedMonth} de {totalMonths}
          </Typography>
          <ProposalCalculationTable
            matrix={ProposalCalculatorService.buildCalculationMatrix(
              allocations || [],
              laborCharges,
              regionalBenefits,
              costItems || [],
              selectedMonth,
              3000 // TODO: extract baseSalary from parameters/regionalBenefits 'Peso Salarial'
            )}
          /> 
        </Paper>

        {/* P&L Summary */}
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
            Resumo Financeiro do Período
          </Typography>
          <ProposalPLSummary
            calculation={calculation}
            selectedMonth={selectedMonth}
          />
        </Paper>

        {/* Notas */}
        <Paper sx={{ p: 2, backgroundColor: '#f9f9f9', borderLeft: '4px solid #1976d2' }}>
          <Typography variant="body2" sx={{ color: '#666', fontSize: '0.85em' }}>
            <strong>Nota:</strong> Este cálculo utiliza a lógica de{' '}
            <em>carry-forward</em>. Caso um mês não possua alocações específicas, o
            sistema reutiliza a distribuição de headcount do mês anterior para manter
            consistência nos cálculos mensais.
          </Typography>
        </Paper>
      </Stack>
    </Container>
  );
}
