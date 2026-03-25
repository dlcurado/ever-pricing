import { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Paper,
  CircularProgress,
  Alert,
} from '@mui/material';
import { Add } from '@mui/icons-material';
import { useGetClientsQuery, useCreateClientMutation, useUpdateClientMutation, useDeleteClientMutation } from '../store/api';
import ClientsDataGrid from '../components/clients/ClientsDataGrid';
import ClientFormDialog from '../components/clients/ClientFormDialog';

export default function ClientsPage() {
  const { data: clients = [], isLoading, error } = useGetClientsQuery();
  const [createClient] = useCreateClientMutation();
  const [updateClient] = useUpdateClientMutation();
  const [deleteClient] = useDeleteClientMutation();

  const [openForm, setOpenForm] = useState(false);
  const [editingClient, setEditingClient] = useState<any>(null);

  const handleCreate = (newClient: any) => {
    createClient(newClient);
    setOpenForm(false);
  };

  const handleEditSubmit = (updatedClient: any) => {
    if (editingClient) {
      updateClient({ id: editingClient.id, ...updatedClient });
      setOpenForm(false);
    }
  };

  const handleEdit = (client: any) => {
    setEditingClient(client);
    setOpenForm(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Confirma exclusão do cliente?')) {
      deleteClient(id);
    }
  };

  const handleCloseForm = () => {
    setOpenForm(false);
    setEditingClient(null);
  };

  if (isLoading) {
    return (
      <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="error">
          Erro ao carregar clientes.
        </Alert>
      </Container>
    );
  }

  return (
    <>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h3" fontWeight={600} gutterBottom>
          Clientes
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Cadastro e manutenção de clientes vinculados às propostas.
        </Typography>
      </Box>

      <Paper sx={{ p: 4, mb: 4 }}>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
          <Typography variant="h5" fontWeight={600}>
            Lista de Clientes ({clients.length})
          </Typography>
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => {
              setEditingClient(null);
              setOpenForm(true);
            }}
          >
            Novo cliente
          </Button>
        </Box>

        <ClientsDataGrid
          clients={clients}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </Paper>

      <ClientFormDialog
        open={openForm}
        client={editingClient}
        onClose={handleCloseForm}
        onSubmit={editingClient ? handleEditSubmit : handleCreate}
      />
    </>
  );
}

