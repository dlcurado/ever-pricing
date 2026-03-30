import {
  DataGrid,
  GridToolbar,
  useGridApiRef,
} from '@mui/x-data-grid';
import type { GridColDef, GridRenderCellParams, GridRowParams } from '@mui/x-data-grid';
import {
  Box,
  Chip,
  Typography,
} from '@mui/material';
import type { ProposalStatus } from '../types/proposal';

export interface ProposalSlim {
  empresa: string;
  revisao: string;
  cenario: string;
  tipoContrato: string;
  tempoContratoMeses: number;
  client: {
    id: string;
    razaoSocial?: string;
    executivoComercial?: string;
  };
  id: string;
  status: ProposalStatus;
  createdAt: string;
  updatedAt: string;
}

interface ProposalDataGridProps {
  proposals: ProposalSlim[];
  onRowClick?: (proposalId: string) => void;
  onSelectionChange?: (ids: string[]) => void;
  selectionModel?: string[];
}

const statusConfig: Record<string, { label: string; color: 'default' | 'warning' | 'success' | 'info' | 'error' }> = {
  draft: { label: 'Rascunho', color: 'default' },
  in_approval: { label: 'Em aprovação', color: 'warning' },
  approved: { label: 'Aprovada', color: 'success' },
  sent_to_client: { label: 'Enviada ao cliente', color: 'info' },
  rejected: { label: 'Reprovada', color: 'error' },
  canceled: { label: 'Cancelada', color: 'default' },
  lost: { label: 'Perdida', color: 'error' },
};

export function ProposalDataGrid({
  proposals,
  onRowClick,
  onSelectionChange,
  selectionModel = [],
}: ProposalDataGridProps) {
  const apiRef = useGridApiRef();

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

  const columns: GridColDef[] = [
    {
      field: 'id',
      headerName: 'ID Proposta',
      width: 250,
      renderCell: (params: GridRenderCellParams<ProposalSlim>) => (
        <Typography variant="body2" color="primary" fontWeight={600}>
          {params.value}
        </Typography>
      ),
    },
    {
      field: 'empresa',
      headerName: 'Empresa',
      width: 200,
      renderCell: (params: GridRenderCellParams<ProposalSlim>) => (
        <Typography variant="body2" fontWeight={600}>
          {params.value}
        </Typography>
      ),
    },
    {
      field: 'revisao',
      headerName: 'Revisão',
      width: 120,
      renderCell: (params: GridRenderCellParams<ProposalSlim>) => (
        <Typography variant="body2" fontWeight={400}>
          {params.value}
        </Typography>
      ),
    },
    {
      field: 'cenario',
      headerName: 'Cenário',
      width: 120,
      renderCell: (params: GridRenderCellParams<ProposalSlim>) => (
        <Typography variant="body2" fontWeight={400}>
          {params.value}
        </Typography>
      ),
    },
    {
      field: 'tipoContrato',
      headerName: 'Tipo Contrato',
      width: 140,
      renderCell: (params: GridRenderCellParams<ProposalSlim>) => (
        <Typography variant="body2" fontWeight={400}>
          {params.value}
        </Typography>
      ),
    },
    {
      field: 'tempoContratoMeses',
      headerName: 'Tempo Contrato',
      width: 140,
      renderCell: (params: GridRenderCellParams<ProposalSlim>) => (
        <Typography variant="body2" fontWeight={600}>
          {params.value} meses
        </Typography>
      ),
    },
    {
      field: 'client.razaoSocial',
      headerName: 'Cliente',
      width: 200,
      valueGetter: (value, row) => (row as ProposalSlim).client.razaoSocial,
      renderCell: ({ value }: GridRenderCellParams) => (
        <Typography variant="body2" fontWeight={500} color="text.primary">
          {value as string}
        </Typography>
      ),
    },
    {
      field: 'client.executivoComercial',
      headerName: 'Executivo Comercial',
      width: 200,
      valueGetter: (value, row) => (row as ProposalSlim).client.executivoComercial,
      renderCell: ({ value }: GridRenderCellParams) => (
        <Typography variant="body2" fontWeight={500} color="text.primary">
          {value as string}
        </Typography>
      ),
    },
    {
      field: 'status',
      headerName: 'Status',
      width: 150,
      renderCell: (params: GridRenderCellParams<ProposalSlim>) => {
        const config = statusConfig[params.value as string];
        return config ? (
           <Typography variant="body2" fontWeight={500}>
              <Chip
                label={config.label}
                color={config.color}
                size="small"
                sx={{ fontWeight: 600 }}
              />
          </Typography>
        ) : (
          <Chip label={params.value as string} size="small" />
        );
      },
    },
    {
      field: 'createdAt',
      headerName: 'Criado em',
      width: 140,
      renderCell: (params: GridRenderCellParams<ProposalSlim>) => (
        <Typography variant="body2" color="text.secondary">
          {formatDate(params.value as string)}
        </Typography>
      ),
    },
    {
      field: 'updatedAt',
      headerName: 'Atualizado em',
      width: 140,
      renderCell: (params: GridRenderCellParams<ProposalSlim>) => (
        <Typography variant="body2" color="text.secondary">
          {formatDate(params.value as string)}
        </Typography>
      ),
    },
  ];

  return (
    <Box sx={{ height: 600, width: '100%' }}>
      <DataGrid
        apiRef={apiRef}
        rows={proposals}
        columns={columns}
        getRowId={(row) => row.id}
        checkboxSelection
        disableRowSelectionOnClick
        selectionModel={selectionModel}
        onSelectionModelChange={(newSelectionModel) => {
          if (onSelectionChange) {
            onSelectionChange(newSelectionModel as string[]);
          }
        }}
        slots={{ toolbar: GridToolbar }}
        slotProps={{
          toolbar: {
            showQuickFilter: true,
            printOptions: { disableToolbarButton: true },
            csvOptions: { disableToolbarButton: true },
          },
        }} 
        initialState={{
          pagination: {
            paginationModel: {
              pageSize: 10,
            },
          },
        }}
        pageSizeOptions={[5, 10, 25]}
        onRowClick={(params: GridRowParams) => {
          if (params.id && onRowClick) {
            onRowClick(params.id.toString());
          }
        }}
        sx={{
          '& .MuiDataGrid-cell': {
            py: 1.5,
          },
        }}
      />
    </Box>
  );
}

