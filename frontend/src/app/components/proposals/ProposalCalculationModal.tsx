import {
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Button,
  Typography,
  CircularProgress,
  Alert,
  Grid,
  Paper,
  Divider,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useGetProposalCalculationsQuery } from '../../store/api';
import type { ProposalCalculationResult } from '../../types/proposal';

interface ProposalCalculationModalProps {
  proposalId: string | null;
  onClose: () => void;
  open: boolean;
}

export default function ProposalCalculationModal({
  proposalId,
  onClose,
  open,
}: ProposalCalculationModalProps) {
  const { data, isLoading, isError, error } = useGetProposalCalculationsQuery(
    proposalId ?? '',
    { skip: !proposalId || !open },
  );

  const renderCostItems = () => {
    if (!data) return null;
    return (
      <Box mt={1}>
        {data.costItemsSummary.map((item, idx) => (
          <Paper key={`${item.descricao}-${idx}`} variant="outlined" sx={{ p: 1, mb: 1 }}>
            <Grid container spacing={1}>
              <Grid item xs={6}><Typography variant="body2" fontWeight={600}>{item.descricao}</Typography></Grid>
              <Grid item xs={2}><Typography variant="body2">Qtd: {item.quantidade}</Typography></Grid>
              <Grid item xs={2}><Typography variant="body2">Custo: R$ {item.custoReal.toFixed(2)}</Typography></Grid>
              <Grid item xs={2}><Typography variant="body2">Subtotal: R$ {item.subtotalCusto.toFixed(2)}</Typography></Grid>
            </Grid>
          </Paper>
        ))}
      </Box>
    );
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        Cálculo da Proposta
        <IconButton onClick={onClose} size="small"><CloseIcon /></IconButton>
      </DialogTitle>

      <DialogContent dividers sx={{ maxHeight: '70vh', overflowY: 'auto' }}>
        {!proposalId && (
          <Alert severity="info">Selecione uma proposta para ver os cálculos.</Alert>
        )}

        {isLoading && (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
            <CircularProgress />
          </Box>
        )}

        {isError && (
          <Alert severity="error">
            Erro ao buscar cálculo da proposta. { (error as any)?.data?.message || '' }
          </Alert>
        )}

        {data && (
          <Box>
            <Typography variant="h6" gutterBottom>
              Proposta {data.proposalId} ({data.empresa})
            </Typography>

            <Grid container spacing={2} mb={2}>
              <Grid item xs={6}><Typography variant="body2">Duração (meses): {data.tempoContratoMeses}</Typography></Grid>
              <Grid item xs={6}><Typography variant="body2">Tipo Contrato: {data.tipoContrato}</Typography></Grid>
            </Grid>

            <Paper variant="outlined" sx={{ p: 2, mb: 2 }}>
              <Typography variant="subtitle1" fontWeight={600}>Parâmetros</Typography>
              <Typography variant="body2">Fee: {data.parameters.fee}%</Typography>
              <Typography variant="body2">Reserva Trabalhista: {data.parameters.reservaTrabalhista}%</Typography>
              <Typography variant="body2">ISS: {data.parameters.iss}%</Typography>
              <Typography variant="body2">DDL dias: {data.parameters.ddlDias}</Typography>
              <Typography variant="body2">Taxa financeira mensal: {data.parameters.taxaFinanceiraMensal}%</Typography>
              <Typography variant="body2">Versão: {data.parameters.versao}</Typography>
            </Paper>

            <Paper variant="outlined" sx={{ p: 2, mb: 2 }}>
              <Typography variant="subtitle1" fontWeight={600}>Resumo Mão de Obra</Typography>
              <Typography variant="body2">Total custo mão de obra: R$ {data.laborSummary.totalCustoMaoObra.toFixed(2)}</Typography>
              <Typography variant="body2">Alocações mensais: {data.laborSummary.monthlyAllocsCount}</Typography>
            </Paper>

            <Paper variant="outlined" sx={{ p: 2, mb: 2 }}>
              <Typography variant="subtitle1" fontWeight={600}>Itens de Custo</Typography>
              {renderCostItems()}
            </Paper>

            <Paper variant="outlined" sx={{ p: 2, mb: 2 }}>
              <Typography variant="subtitle1" fontWeight={600}>Detalhes do Cálculo</Typography>
              <Divider sx={{ mb: 1 }} />
              <Typography variant="body2">Custo Real Total: R$ {data.calculoDetalhes.totalCustoRealItens.toFixed(2)}</Typography>
              <Typography variant="body2">Custo com Reserva: R$ {data.calculoDetalhes.custoComReserva.toFixed(2)}</Typography>
              <Typography variant="body2">Valor Base Proposta: R$ {data.calculoDetalhes.valorBaseProposta.toFixed(2)}</Typography>
              <Typography variant="body2">Valor com ISS: R$ {data.calculoDetalhes.valorComISS.toFixed(2)}</Typography>
              <Typography variant="body2">Ajuste Financeiro: R$ {data.calculoDetalhes.ajusteFinanceiro.toFixed(2)}</Typography>
              <Typography variant="body2" fontWeight={700}>Valor Final: R$ {data.calculoDetalhes.valorFinalProposta.toFixed(2)}</Typography>
            </Paper>
          </Box>
        )}
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose} variant="contained">Fechar</Button>
      </DialogActions>
    </Dialog>
  );
}