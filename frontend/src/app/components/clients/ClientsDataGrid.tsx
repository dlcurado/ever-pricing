import {
  DataGrid,
} from '@mui/x-data-grid';

import type {
  GridColDef,
  GridRenderCellParams,
} from '@mui/x-data-grid';

import {
  Box,
  Typography,
  IconButton,
} from '@mui/material';
import {
  Edit,
  Delete,
} from '@mui/icons-material';
import type { Client } from '../../types/client';

interface ClientsDataGridProps {
  clients: Client[];
  onEdit: (client: Client) => void;
  onDelete: (id: string) => void;
}

export default function ClientsDataGrid({ clients, onEdit, onDelete }: ClientsDataGridProps) {
  const formatDate = (dateString: string) => new Date(dateString).toLocaleDateString('pt-BR');

  const columns: GridColDef[] = [
    {
      field: 'razaoSocial',
      headerName: 'Razão Social',
      width: 300,
      renderCell: (params: GridRenderCellParams<Client>) => (
        <Typography variant="body1" fontWeight={500}>
          {params.value}
        </Typography>
      ),
    },
    {
      field: 'cnpj',
      headerName: 'CNPJ',
      width: 150,
    },
    {
      field: 'executivoComercial',
      headerName: 'Executivo Comercial',
      width: 200,
    },
    {
      field: 'email',
      headerName: 'E-mail',
      width: 250,
    },
    {
      field: 'telefone',
      headerName: 'Telefone',
      width: 150,
    },
    {
      field: 'createdAt',
      headerName: 'Criado em',
      width: 140,
      renderCell: (params: GridRenderCellParams<Client>) => (
        <Typography variant="body2" color="text.secondary">
          {formatDate(params.value as string)}
        </Typography>
      ),
    },
    {
      field: 'actions',
      headerName: 'Ações',
      type: 'actions',
      width: 100,
      getActions: (params) => [
        <IconButton key="edit" size="small" onClick={() => onEdit(params.row)}>
          <Edit fontSize="small" />
        </IconButton>,
        <IconButton key="delete" size="small" color="error" onClick={() => onDelete(params.row.id)}>
          <Delete fontSize="small" />
        </IconButton>,
      ],
    },
  ];

  return (
    <Box sx={{ height: 600, width: '100%' }}>
      <DataGrid
        rows={clients}
        columns={columns}
        getRowId={(row) => row.id}
        disableRowSelectionOnClick
        pageSizeOptions={[10, 25]}
        initialState={{
          pagination: {
            paginationModel: { pageSize: 10 },
          },
        }}
        slots={{
          toolbar: undefined, // No toolbar for simplicity
        }}
      />
    </Box>
  );
}

