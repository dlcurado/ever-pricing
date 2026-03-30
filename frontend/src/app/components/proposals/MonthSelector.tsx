import { FormControl, InputLabel, MenuItem, Select, Slider, Typography } from '@mui/material';

interface MonthSelectorProps {
  selectedMonth: number;
  totalMonths: number;
  onMonthChange: (month: number) => void;
}

export default function MonthSelector({ selectedMonth, totalMonths, onMonthChange }: MonthSelectorProps) {
  return (
    <FormControl fullWidth>
      <InputLabel>Mês</InputLabel>
      <Select
        value={selectedMonth}
        label="Mês"
        onChange={(e) => onMonthChange(Number(e.target.value))}
      >
        {Array.from({ length: totalMonths }, (_, i) => i + 1).map((month) => (
          <MenuItem key={month} value={month}>
            Mês {month}
          </MenuItem>
        ))}
      </Select>
      <Typography variant="caption" sx={{ mt: 1, display: 'block' }}>
        Total de meses do contrato: {totalMonths}
      </Typography>
    </FormControl>
  );
}

