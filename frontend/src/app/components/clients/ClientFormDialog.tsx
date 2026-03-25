import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box,
} from '@mui/material';
import type { Client } from '../../types/client';

interface ClientFormDialogProps {
  open: boolean;
  client?: Client | null;
  onClose: () => void;
  onSubmit: (client: Omit<Client, 'id' | 'createdAt' | 'updatedAt'>) => void;
}

export default function ClientFormDialog({ open, client, onClose, onSubmit }: ClientFormDialogProps) {
  const [formData, setFormData] = useState<Omit<Client, 'id' | 'createdAt' | 'updatedAt'>>({
    razaoSocial: '',
    cnpj: '',
    executivoComercial: '',
    email: '',
    telefone: '',
  });

  useEffect(() => {
    if (client && open) {
      // Edit mode
      setFormData({
        razaoSocial: client.razaoSocial,
        cnpj: client.cnpj,
        executivoComercial: client.executivoComercial,
        email: client.email,
        telefone: client.telefone,
      });
    } else if (open) {
      // Create mode
      setFormData({
        razaoSocial: '',
        cnpj: '',
        executivoComercial: '',
        email: '',
        telefone: '',
      });
    }
  }, [client, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <form onSubmit={handleSubmit}>
        <DialogTitle>
          {client ? 'Editar Cliente' : 'Novo Cliente'}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ mt: 2, display: 'flex', flexDirection: 'column', gap: 2 }}>
            <TextField
              label="Razão Social"
              name="razaoSocial"
              value={formData.razaoSocial}
              onChange={handleChange}
              required
              fullWidth
            />
            <TextField
              label="CNPJ"
              name="cnpj"
              value={formData.cnpj}
              onChange={handleChange}
              required
              fullWidth
            />
            <TextField
              label="Executivo Comercial"
              name="executivoComercial"
              value={formData.executivoComercial}
              onChange={handleChange}
              required
              fullWidth
            />
            <TextField
              label="E-mail"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
              fullWidth
            />
            <TextField
              label="Telefone"
              name="telefone"
              value={formData.telefone}
              onChange={handleChange}
              required
              fullWidth
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose} variant="text">
            Cancelar
          </Button>
          <Button type="submit" variant="contained">
            Salvar
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}

