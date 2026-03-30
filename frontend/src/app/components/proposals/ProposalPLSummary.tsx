import { Box, Paper, Typography, Grid } from '@mui/material';
import type { ProposalCalculationResult } from '../../types/proposal';

interface ProposalPLSummaryProps {
  calculation: ProposalCalculationResult;
  selectedMonth: number;
}

export default function ProposalPLSummary({ calculation, selectedMonth }: ProposalPLSummaryProps) {
  const formatCurrency = (value: number) => new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);

  const { calculoDetalhes } = calculation;

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ mb: 3, fontWeight: 700 }}>
        Resumo P&L - Mês {selectedMonth}
      </Typography>
      <Grid container spacing={2}>
        <Grid item xs={6} md={3}>
          <Typography variant="subtitle2" color="text.secondary">
            Custo Mão de Obra
          </Typography>
          <Typography variant="h6" color="primary.main">
            {formatCurrency(calculoDetalhes.totalCustoMaoObra)}
          </Typography>
        </Grid>
        <Grid item xs={6} md={3}>
          <Typography variant="subtitle2" color="text.secondary">
            Itens de Custo
          </Typography>
          <Typography variant="h6" color="secondary.main">
            {formatCurrency(calculoDetalhes.totalCustoRealItens)}
          </Typography>
        </Grid>
        <Grid item xs={6} md={3}>
          <Typography variant="subtitle2" color="text.secondary">
            Valor Base Proposta
          </Typography>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            {formatCurrency(calculoDetalhes.valorBaseProposta)}
          </Typography>
        </Grid>
        <Grid item xs={6} md={3}>
          <Typography variant="subtitle2" color="text.secondary">
            Valor Final
          </Typography>
          <Typography variant="h5" color="success.main" sx={{ fontWeight: 700 }}>
            {formatCurrency(calculoDetalhes.valorFinalProposta)}
          </Typography>
        </Grid>
      </Grid>
    </Paper>
  );
}

