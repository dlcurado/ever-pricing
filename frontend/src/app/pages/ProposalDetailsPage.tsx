import { useParams } from 'react-router-dom';
import { Box, Container, Typography, Paper, Grid, Chip, Button, Breadcrumbs, Link as MuiLink, CircularProgress, Alert } from '@mui/material';
import { useGetProposalByIdQuery } from '../store/api';
import type { ProposalStatus } from '../types/proposal';
import type { ProposalSlim } from '../types/proposal';
import type { Client } from '../types/client';
import type { Proposal } from '../types/proposal';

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
  const { data: proposal, isLoading, error } = useGetProposalByIdQuery(id || '', {
    skip: !id,
  });

  if (isLoading) {
    return (
      <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error || !proposal) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="error">
          Proposta não encontrada ou erro ao carregar.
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
                Proposta {proposal.id.slice(-8)}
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
                {proposal.empresa || 'N/D'}
              </Typography>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Cliente
              </Typography>
              <Typography variant="h6" fontWeight={600}>
                {(proposal.client as Client).razaoSocial}
              </Typography>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Executivo Comercial
              </Typography>
              <Typography variant="h6">
                {proposal.client.executivoComercial}
              </Typography>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Revisão
              </Typography>
              <Typography variant="h6">
                {proposal.revisao}
              </Typography>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Cenário
              </Typography>
              <Typography variant="h6">
                {proposal.cenario}
              </Typography>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Tipo Contrato
              </Typography>
              <Typography variant="h6">
                {proposal.tipoContrato}
              </Typography>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Tempo Contrato
              </Typography>
              <Typography variant="h6">
                {proposal.tempoContratoMeses} meses
              </Typography>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Status
              </Typography>
              <Chip
                label={statusConfig[proposal.status].label}
                color={statusConfig[proposal.status].color}
                size="medium"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Criado em
              </Typography>
              <Typography variant="h6">
                {formatDate(proposal.createdAt)}
              </Typography>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Atualizado em
              </Typography>
              <Typography variant="h6">
                {formatDate(proposal.updatedAt)}
              </Typography>
            </Grid>
          </Grid>
        </Paper>

        {/* Placeholder para wizard */}
        <Paper sx={{ p: 4 }}>
          <Typography variant="h5" fontWeight={600} gutterBottom mb={2}>
            Próximos passos
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Em breve: wizard para edição completa desta proposta (parâmetros, análise P&L e geração de proposta final).
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
}

