import { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Slider,
  Button,
  IconButton,
  Grid,
} from '@mui/material';
import { Close } from '@mui/icons-material';

interface AdvancedFiltersProps {
  onClose: () => void;
  onApply: (filters: any) => void;
}

export function AdvancedFilters({ onClose, onApply }: AdvancedFiltersProps) {
  const [filters, setFilters] = useState({
    dateFrom: '',
    dateTo: '',
    origin: 'all',
    minMargin: 5,
    discountPercent: '',
    billingCode: '',
  });

  const handleApply = () => {
    onApply(filters);
    onClose();
  };

  const handleClear = () => {
    setFilters({
      dateFrom: '',
      dateTo: '',
      origin: 'all',
      minMargin: 5,
      discountPercent: '',
      billingCode: '',
    });
  };

  return (
    <Paper elevation={1} sx={{ p: 3, bgcolor: 'grey.50' }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h6" fontWeight={600}>
          Filtros Avançados
        </Typography>
        <IconButton onClick={onClose} size="small">
          <Close />
        </IconButton>
      </Box>

      <Grid container spacing={2}>
        {/* Período - Data Criação */}
        <Grid item xs={12} sm={6} md={4}>
          <TextField
            fullWidth
            type="date"
            label="Data Criação - De"
            value={filters.dateFrom}
            onChange={(e) => setFilters({ ...filters, dateFrom: e.target.value })}
            InputLabelProps={{ shrink: true }}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={4}>
          <TextField
            fullWidth
            type="date"
            label="Data Criação - Até"
            value={filters.dateTo}
            onChange={(e) => setFilters({ ...filters, dateTo: e.target.value })}
            InputLabelProps={{ shrink: true }}
          />
        </Grid>

        {/* Origem */}
        <Grid item xs={12} sm={6} md={4}>
          <FormControl fullWidth>
            <InputLabel>Origem</InputLabel>
            <Select
              value={filters.origin}
              label="Origem"
              onChange={(e) => setFilters({ ...filters, origin: e.target.value })}
            >
              <MenuItem value="all">Todas</MenuItem>
              <MenuItem value="outbound">Outbound</MenuItem>
              <MenuItem value="inbound">Inbound</MenuItem>
              <MenuItem value="indication">Indicação</MenuItem>
            </Select>
          </FormControl>
        </Grid>

        {/* Margem Mínima */}
        <Grid item xs={12} sm={6} md={4}>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            Margem Mínima (%)
          </Typography>
          <Slider
            value={filters.minMargin}
            onChange={(_, value) => setFilters({ ...filters, minMargin: value as number })}
            min={0}
            max={20}
            step={0.5}
            marks
            valueLabelDisplay="on"
          />
        </Grid>

        {/* Percentual de Desconto */}
        <Grid item xs={12} sm={6} md={4}>
          <TextField
            fullWidth
            type="number"
            label="% Desconto Aplicado"
            placeholder="Ex: 5.5"
            value={filters.discountPercent}
            onChange={(e) => setFilters({ ...filters, discountPercent: e.target.value })}
            inputProps={{ step: 0.1 }}
          />
        </Grid>

        {/* Código de Faturamento */}
        <Grid item xs={12} sm={6} md={4}>
          <TextField
            fullWidth
            label="Código de Faturamento"
            placeholder="Ex: 17.05"
            value={filters.billingCode}
            onChange={(e) => setFilters({ ...filters, billingCode: e.target.value })}
          />
        </Grid>
      </Grid>

      {/* Botões de ação */}
      <Box display="flex" justifyContent="flex-end" gap={2} mt={3}>
        <Button onClick={onClose}>
          Cancelar
        </Button>
        <Button variant="outlined" onClick={handleClear}>
          Limpar
        </Button>
        <Button variant="contained" onClick={handleApply}>
          Aplicar Filtros
        </Button>
      </Box>
    </Paper>
  );
}
