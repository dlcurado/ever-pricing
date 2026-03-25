import { Box, Container, Typography, Paper, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export default function ProposalCreatePage() {
  const navigate = useNavigate();

  return (
    <Box sx={{ py: 3 }}>
      <Container maxWidth="lg">
        <Paper sx={{ p: 6, textAlign: 'center' }}>
          <Typography variant="h3" fontWeight={600} gutterBottom>
            Nova proposta
          </Typography>
          <Typography variant="h6" color="text.secondary" gutterBottom sx={{ maxWidth: 600, mx: 'auto' }}>
            Tela de criação de proposta (wizard) em construção.
          </Typography>
          <Button 
            variant="contained" 
            size="large"
            onClick={() => navigate('/')}
          >
            Voltar às propostas
          </Button>
        </Paper>
      </Container>
    </Box>
  );
}

