import { Box, Paper, Typography, Grid } from '@mui/material';

interface SummaryStatsProps {
  totalInvestment12m: number;
  averageMargin: number;
  statusCounts: {
    in_approval: number;
    approved: number;
    lost: number;
  };
}

export function SummaryStats({ totalInvestment12m, averageMargin, statusCounts }: SummaryStatsProps) {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <Paper elevation={1} sx={{ p: 3, bgcolor: 'grey.50' }}>
      <Grid container spacing={4}>
        {/* Total Investimento */}
        <Grid item xs={12} md={4}>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            Soma Investimento 12M (visão filtrada)
          </Typography>
          <Typography variant="h4" fontWeight={600}>
            {formatCurrency(totalInvestment12m)}
          </Typography>
        </Grid>

        {/* Média Margem */}
        <Grid item xs={12} md={4}>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            Média Margem Bruta 12M
          </Typography>
          <Typography variant="h4" fontWeight={600} color="primary">
            {averageMargin.toFixed(1)}%
          </Typography>
        </Grid>

        {/* Quantidade por Status */}
        <Grid item xs={12} md={4}>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            Quantidade por Status
          </Typography>
          <Box display="flex" flexDirection="column" gap={0.5}>
            <Box display="flex" justifyContent="space-between">
              <Typography variant="body2">Em aprovação:</Typography>
              <Typography variant="body2" fontWeight={600}>
                {statusCounts.in_approval}
              </Typography>
            </Box>
            <Box display="flex" justifyContent="space-between">
              <Typography variant="body2">Aprovadas:</Typography>
              <Typography variant="body2" fontWeight={600}>
                {statusCounts.approved}
              </Typography>
            </Box>
            <Box display="flex" justifyContent="space-between">
              <Typography variant="body2">Perdidas:</Typography>
              <Typography variant="body2" fontWeight={600}>
                {statusCounts.lost}
              </Typography>
            </Box>
          </Box>
        </Grid>
      </Grid>
    </Paper>
  );
}
