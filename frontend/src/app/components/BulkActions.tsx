import { Box, Paper, Typography, Button } from '@mui/material';
import { Download, FileCopy, Edit } from '@mui/icons-material';

interface BulkActionsProps {
  selectedCount: number;
  onExport: () => void;
  onDuplicate: () => void;
  onChangeStatus: () => void;
}

export function BulkActions({ selectedCount, onExport, onDuplicate, onChangeStatus }: BulkActionsProps) {
  if (selectedCount === 0) return null;

  return (
    <Paper 
      elevation={0} 
      sx={{ 
        p: 2, 
        bgcolor: 'primary.50',
        border: 1,
        borderColor: 'primary.200',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 2,
      }}
    >
      <Typography variant="body1" fontWeight={500} color="primary.dark">
        {selectedCount} {selectedCount === 1 ? 'proposta selecionada' : 'propostas selecionadas'}
      </Typography>
      
      <Box display="flex" gap={1} flexWrap="wrap">
        <Button
          variant="outlined"
          startIcon={<Download />}
          onClick={onExport}
          size="small"
        >
          Exportar XLSX
        </Button>
        
        <Button
          variant="outlined"
          startIcon={<FileCopy />}
          onClick={onDuplicate}
          size="small"
        >
          Duplicar
        </Button>
        
        <Button
          variant="outlined"
          startIcon={<Edit />}
          onClick={onChangeStatus}
          size="small"
        >
          Alterar Status
        </Button>
      </Box>
    </Paper>
  );
}
