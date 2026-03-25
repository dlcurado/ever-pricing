import { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  InputAdornment,
  Collapse,
} from '@mui/material';
import {
  Search,
  FilterList,
  BookmarkBorder,
  HelpOutline,
} from '@mui/icons-material';
import { AdvancedFilters } from './AdvancedFilters';

interface ProposalFiltersProps {
  onSearch: (query: string) => void;
  onFilterChange: (filters: any) => void;
}

export function ProposalFilters({ onSearch, onFilterChange }: ProposalFiltersProps) {
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    onSearch(value);
  };

  return (
    <Box className="space-y-4">
      {/* Busca e filtros principais */}
      <Box className="flex flex-col lg:flex-row gap-4">
        {/* Campo de busca */}
        <TextField
          fullWidth
          placeholder="Buscar por cliente, código da proposta, executivo…"
          value={searchQuery}
          onChange={(e) => handleSearchChange(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
          }}
          sx={{ flexGrow: 1 }}
        />

        {/* Filtros rápidos */}
        <Box className="flex flex-wrap gap-2">
          {/* Status */}
          <FormControl sx={{ minWidth: 180 }}>
            <InputLabel>Status</InputLabel>
            <Select
              value={selectedStatus}
              label="Status"
              onChange={(e) => {
                setSelectedStatus(e.target.value);
                onFilterChange({ status: e.target.value });
              }}
            >
              <MenuItem value="all">Todos Status</MenuItem>
              <MenuItem value="draft">Rascunho</MenuItem>
              <MenuItem value="in_approval">Em aprovação</MenuItem>
              <MenuItem value="approved">Aprovada</MenuItem>
              <MenuItem value="sent_to_client">Enviada ao cliente</MenuItem>
              <MenuItem value="rejected">Reprovada</MenuItem>
              <MenuItem value="canceled">Cancelada</MenuItem>
              <MenuItem value="lost">Perdida</MenuItem>
            </Select>
          </FormControl>

          {/* Tipo */}
          <FormControl sx={{ minWidth: 160 }}>
            <InputLabel>Tipo</InputLabel>
            <Select
              value={selectedType}
              label="Tipo"
              onChange={(e) => {
                setSelectedType(e.target.value);
                onFilterChange({ type: e.target.value });
              }}
            >
              <MenuItem value="all">Todos Tipos</MenuItem>
              <MenuItem value="BID">BID</MenuItem>
              <MenuItem value="direct">Proposta direta</MenuItem>
            </Select>
          </FormControl>

          {/* Botão Filtros Avançados */}
          <Button
            variant={showAdvanced ? 'contained' : 'outlined'}
            startIcon={<FilterList />}
            onClick={() => setShowAdvanced(!showAdvanced)}
            sx={{ whiteSpace: 'nowrap' }}
          >
            Filtros avançados
          </Button>

          {/* Botão Salvar visão */}
          <Button
            variant="outlined"
            startIcon={<BookmarkBorder />}
            sx={{ whiteSpace: 'nowrap' }}
          >
            Salvar visão
          </Button>
        </Box>
      </Box>

      {/* Painel de filtros avançados */}
      <Collapse in={showAdvanced}>
        <AdvancedFilters 
          onClose={() => setShowAdvanced(false)} 
          onApply={(filters) => console.log(filters)} 
        />
      </Collapse>
    </Box>
  );
}
