import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Box,
} from '@mui/material';

export interface CalculatedRow {
  category: string;
  description: string;
  regions: Record<string, number>;
  total: number;
}

interface ProposalCalculationTableProps {
  matrix: CalculatedRow[];
}

const formatCurrency = (value: number) => new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
}).format(value);

export default function ProposalCalculationTable({ matrix }: ProposalCalculationTableProps) {
  const categories = Array.from(new Set(matrix.map(row => row.category)));
  const regions = matrix.length > 0 ? Object.keys(matrix[0].regions) : [];

  return (
    <TableContainer component={Paper} sx={{ maxHeight: 600, overflow: 'auto' }}>
      <Table stickyHeader sx={{ whiteSpace: 'nowrap', minWidth: '100%' }}>
        <TableHead>
          <TableRow>
            <TableCell sx={{ 
              position: 'sticky', 
              left: 0, 
              zIndex: 2, 
              backgroundColor: 'grey.100', 
              minWidth: 250, 
              borderRight: '2px solid grey.300' 
            }}>
              Categoria / Descrição
            </TableCell>
            {regions.map(region => (
              <TableCell key={region} align="right" sx={{ minWidth: 120 }}>
                <Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                    {region}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Headcount
                  </Typography>
                </Box>
              </TableCell>
            ))}
            <TableCell align="right" sx={{ minWidth: 150 }}>
              Total
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {categories.map((category, catIndex) => {
            const categoryRows = matrix.filter(r => r.category === category);
            return categoryRows.map((row, rowIndex) => (
              <TableRow key={`${row.category}-${row.description}-${rowIndex}`} hover>
                {rowIndex === 0 && (
                  <TableCell
                    rowSpan={categoryRows.length}
                    sx={{
                      position: 'sticky',
                      left: 0,
                      zIndex: 1,
                      backgroundColor: catIndex % 2 === 0 ? 'grey.50' : 'white',
                      borderRight: '2px solid grey.300',
                      fontWeight: 600,
                      p: 2,
                      verticalAlign: 'top',
                    }}
                  >
                    {category}
                  </TableCell>
                )}
                <TableCell sx={{ position: 'sticky', left: 0, backgroundColor: 'white', borderRight: '1px solid grey.200' }}>
                  {row.description}
                </TableCell>
                {regions.map((region) => (
                  <TableCell key={region} align="right">
                    {formatCurrency(row.regions[region] || 0)}
                  </TableCell>
                ))}
                <TableCell align="right" sx={{ fontWeight: 600 }}>
                  {formatCurrency(row.total)}
                </TableCell>
              </TableRow>
            ));
          })}
          <TableRow sx={{ backgroundColor: 'grey.100' }}>
            <TableCell sx={{ position: 'sticky', left: 0, zIndex: 1, backgroundColor: 'grey.100', borderRight: '2px solid grey.300', fontWeight: 700, fontSize: '1.1rem' }}>
              TOTAL GERAL
            </TableCell>
            <TableCell sx={{ fontWeight: 700 }}>—</TableCell>
            {regions.map((region) => (
              <TableCell key={region} align="right" />
            ))}
            <TableCell align="right" sx={{ fontWeight: 700, fontSize: '1.2rem', color: 'primary.main' }}>
              {formatCurrency(matrix.reduce((sum, row) => sum + row.total, 0))}
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </TableContainer>
  );
}

