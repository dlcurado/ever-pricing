import { Avatar, Box, Chip, Grid, Paper, Typography } from '@mui/material';
import type { Proposal, ProposalStatus } from '../../types/proposal';

interface ProposalHeaderProps {
  proposal: Proposal;
}

const statusColors: Record<ProposalStatus, 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error'> = {
  draft: 'default',
  in_approval: 'warning',
  approved: 'success',
  sent_to_client: 'primary',
  rejected: 'error',
  canceled: 'error',
  lost: 'error',
};

export default function ProposalHeader({ proposal }: ProposalHeaderProps) {
  return (
    <Paper sx={{ p: 4, mb: 2 }}>
      <Grid container spacing={3} alignItems="center">
        <Grid item xs={12} md={6}>
          <Typography variant="h4" component="h1" sx={{ mb: 1 }}>
            {proposal.empresa} - {proposal.revisao}
          </Typography>
          <Typography variant="h6" color="text.secondary">
            {proposal.client.razaoSocial}
          </Typography>
        </Grid>
        <Grid item xs={12} md={6} textAlign="right">
          <Chip
            label={proposal.status}
            color={statusColors[proposal.status as ProposalStatus]}
            size="medium"
            sx={{ fontSize: '1rem', fontWeight: 600 }}
          />
          <Typography variant="body1" sx={{ mt: 1 }}>
            Duração: {proposal.tempoContratoMeses} meses
            <br />
            Tipo: {proposal.tipoContrato}
          </Typography>
        </Grid>
      </Grid>
    </Paper>
  );
}

