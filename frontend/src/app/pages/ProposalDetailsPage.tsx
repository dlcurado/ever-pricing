import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Box, Container, Typography, Paper, Grid, Chip, Button, Breadcrumbs, Link as MuiLink, CircularProgress, Alert } from '@mui/material';
import { useGetProposalCalculationFullQuery } from '../store/api';
import type { ProposalStatus, Proposal, ProposalCalculationFullResult, Client } from '../types/proposal';

const statusConfig: Record<ProposalStatus, { label: string; color: 'default' | 'warning' | 'success' | 'info' | 'error' }> = {
  draft: { label: 'Rascunho', color: 'default' },
  in_approval: { label: 'Em aprovação', color: 'warning' },
  approved: { label: 'Aprovada', color: 'success' },
  sent_to_client: { label: 'Enviada ao cliente', color: 'info' },
  rejected: { label: 'Reprovada', color: 'error' },
  canceled: { label: 'Cancelada', color: 'default' },
  lost: { label: 'Perdida', color: 'error' },
};

const formatDate = (dateString: string) => new Date(dateString).toLocaleDateString('pt-BR');

export default function ProposalDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const {
    data: fullCalculation,
    isLoading: isLoadingCalculation,
    isError: isErrorCalculation,
    error: calculationError,
  } = useGetProposalCalculationFullQuery(id || '', {
    skip: !id,
  });

  const [proposalData, setProposalData] = useState<Proposal | null>(null);
  const [internalData, setInternalData] = useState<ProposalCalculationFullResult | null>(null);

  useEffect(() => {
    if (fullCalculation) {
      setInternalData(fullCalculation);
      setProposalData(fullCalculation.proposal);
    }
  }, [fullCalculation]);

  if (isLoadingCalculation) {
    return (
      <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (isErrorCalculation || !internalData || !proposalData) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="error">
          Proposta não encontrada ou erro ao carregar cálculos.
          {calculationError && ` ${ (calculationError as any).data?.message || '' }`}
        </Alert>
      </Container>
    );
  }

  return (
    <Box sx={{ py: 3 }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Breadcrumbs aria-label="breadcrumb">
            <MuiLink underline="hover" color="inherit" href="/">
              Propostas
            </MuiLink>
            <Typography color="text.primary">Detalhes</Typography>
          </Breadcrumbs>
          <Box display="flex" justifyContent="space-between" alignItems="center" mt={2}>
            <Box>
              <Typography variant="h3" fontWeight={600} gutterBottom>
                Proposta {proposalData.id.slice(-8)}
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Detalhes da proposta comercial
              </Typography>
            </Box>
            <Button variant="contained" onClick={() => alert('Em breve')}>
              Editar proposta
            </Button>
          </Box>
        </Box>

        {/* Dados básicos */}
        <Paper sx={{ p: 4, mb: 4 }}>
          <Typography variant="h5" fontWeight={600} gutterBottom mb={3}>
            Informações básicas
          </Typography>
          <Grid container spacing={4}>
            <Grid item xs={12} sm={6} md={3}>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Empresa
              </Typography>
              <Typography variant="h6" fontWeight={600}>
                {proposalData.empresa || 'N/D'}
              </Typography>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Cliente
              </Typography>
              <Typography variant="h6" fontWeight={600}>
                {proposalData.client.razaoSocial}
              </Typography>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Executivo Comercial
              </Typography>
              <Typography variant="h6">
                {proposalData.client.executivoComercial}
              </Typography>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Revisão
              </Typography>
              <Typography variant="h6">
                {proposalData.revisao}
              </Typography>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Cenário
              </Typography>
              <Typography variant="h6">
                {proposalData.cenario}
              </Typography>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Tipo Contrato
              </Typography>
              <Typography variant="h6">
                {proposalData.tipoContrato}
              </Typography>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Tempo Contrato
              </Typography>
              <Typography variant="h6">
                {proposalData.tempoContratoMeses} meses
              </Typography>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Status
              </Typography>
              <Chip
                label={statusConfig[proposalData.status].label}
                color={statusConfig[proposalData.status].color}
                size="medium"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Criado em
              </Typography>
              <Typography variant="h6">
                {formatDate(proposalData.createdAt)}
              </Typography>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Atualizado em
              </Typography>
              <Typography variant="h6">
                {formatDate(proposalData.updatedAt)}
              </Typography>
            </Grid>
          </Grid>
        </Paper>

        {/* Cálculo completo da proposta */}
        <Paper sx={{ p: 4, mb: 4 }}>
          <Typography variant="h5" fontWeight={600} gutterBottom>
            Cálculo Full da Proposta
          </Typography>

          <Typography variant="subtitle1" fontWeight={600} mt={2} gutterBottom>
            Parâmetros
          </Typography>
          {internalData.parameters.length ? (
            <Grid container spacing={2}>
              {internalData.parameters.map((param, idx) => (
                <Grid item xs={12} sm={6} md={4} key={`${param.ddlDias}-${idx}`}>
                  <Paper variant="outlined" sx={{ p: 2 }}>
                    <Typography variant="body2"><strong>Versão:</strong> {String(param.versao ?? 'N/A')}</Typography>
                    <Typography variant="body2"><strong>Fee:</strong> {param.fee}%</Typography>
                    <Typography variant="body2"><strong>ISS:</strong> {param.iss}%</Typography>
                    <Typography variant="body2"><strong>Reserva:</strong> {param.reservaTrabalhista}%</Typography>
                    <Typography variant="body2"><strong>DDL dias:</strong> {param.ddlDias}</Typography>
                    <Typography variant="body2"><strong>Taxa financeira mensal:</strong> {param.taxaFinanceiraMensal}%</Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          ) : (
            <Typography variant="body2" color="text.secondary">Nenhum parâmetro ativo encontrado.</Typography>
          )}

          <Typography variant="subtitle1" fontWeight={600} mt={3} gutterBottom>
            Alocações Mensais por Região
          </Typography>
          {internalData.monthlyLaborAllocations.length ? (
            <Paper variant="outlined" sx={{ p: 2, mb: 2 }}>
              <Grid container spacing={2}>
                <Grid item xs={3}><Typography fontWeight={600}>Mês</Typography></Grid>
                <Grid item xs={3}><Typography fontWeight={600}>Região</Typography></Grid>
                <Grid item xs={3}><Typography fontWeight={600}>Headcount</Typography></Grid>
              </Grid>
              {internalData.monthlyLaborAllocations.map((alloc) => (
                <Grid container spacing={2} key={alloc.id} sx={{ mt: 1 }}>
                  <Grid item xs={3}><Typography>{alloc.month}</Typography></Grid>
                  <Grid item xs={3}><Typography>{alloc.region}</Typography></Grid>
                  <Grid item xs={3}><Typography>{alloc.headCount}</Typography></Grid>
                </Grid>
              ))}
            </Paper>
          ) : (
            <Typography variant="body2" color="text.secondary">Nenhuma alocação mensal encontrada.</Typography>
          )}

          <Typography variant="subtitle1" fontWeight={600} mt={3} gutterBottom>
            Itens de Custo
          </Typography>
          {internalData.costItems.length ? (
            <Paper variant="outlined" sx={{ p: 2, mb: 2 }}>
              {internalData.costItems.map((item) => (
                <Box key={item.id} mb={1}>
                  <Typography variant="body2"><strong>{item.descricao}</strong> ({item.categoria})</Typography>
                  <Typography variant="body2">Custo Real: {item.custoReal?.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) ?? 'N/A'}</Typography>
                  <Typography variant="body2">Preço Venda: {item.precoVenda?.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) ?? 'N/A'}</Typography>
                </Box>
              ))}
            </Paper>
          ) : (
            <Typography variant="body2" color="text.secondary">Nenhum item de custo encontrado.</Typography>
          )}

          <Typography variant="subtitle1" fontWeight={600} mt={3} gutterBottom>
            Resultado P&L
          </Typography>
          <Paper variant="outlined" sx={{ p: 2 }}>
            {internalData.calculation?.calculoDetalhes ? (
              <> 
                <Typography variant="body2">Total Custo Mão de Obra: {internalData.calculation.calculoDetalhes.totalCustoMaoObra.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</Typography>
                <Typography variant="body2">Total Custo Real Itens: {internalData.calculation.calculoDetalhes.totalCustoRealItens.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</Typography>
                <Typography variant="body2">Custo com Reserva: {internalData.calculation.calculoDetalhes.custoComReserva.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</Typography>
                <Typography variant="body2">Valor Base Proposta: {internalData.calculation.calculoDetalhes.valorBaseProposta.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</Typography>
                <Typography variant="body2">Valor com ISS: {internalData.calculation.calculoDetalhes.valorComISS.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</Typography>
                <Typography variant="body2">Ajuste Financeiro: {internalData.calculation.calculoDetalhes.ajusteFinanceiro.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</Typography>
                <Typography variant="h6" fontWeight={700} mt={1}>Valor Final Proposta: {internalData.calculation.calculoDetalhes.valorFinalProposta.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</Typography>
              </>
            ) : (
              <Typography variant="body2" color="text.secondary">Detalhes de cálculo indisponíveis.</Typography>
            )}
          </Paper>
        </Paper>
      </Container>
    </Box>
  );
}

