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
    <TableContainer sx={{ flex: 1, overflow: 'auto' }}>
      <Table stickyHeader sx={{ whiteSpace: 'nowrap', minWidth: '100%' }}>
        <TableHead>
          <TableRow>
            <TableCell sx={{ position: 'sticky', left: 0, zIndex: 3, backgroundColor: 'grey.200', width: 200, borderRight: '2px solid', borderColor: 'grey.300', fontWeight: 700 }}>
              Categoria
            </TableCell>
            <TableCell sx={{ position: 'sticky', left: 200, zIndex: 3, backgroundColor: 'grey.200', width: 250, borderRight: '1px solid', borderColor: 'grey.200', fontWeight: 700 }}>
              Descrição
            </TableCell>
            {regions.map(region => (
              <TableCell key={region} align="right" sx={{ minWidth: 140, backgroundColor: 'grey.200', fontWeight: 700 }}>
                {region}
              </TableCell>
            ))}
            <TableCell align="right" sx={{ minWidth: 160, backgroundColor: 'grey.200', fontWeight: 700 }}>
              Total
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {
            categories.map((category, catIndex) => {
              const categoryRows = matrix.filter(r => r.category === category);
              return categoryRows.map((row, rowIndex) => (
                <TableRow key={`${category}-${row.description}-${rowIndex}`} hover>
                  {rowIndex === 0 && (
                    <TableCell
                      rowSpan={categoryRows.length}
                      sx={{
                        position: 'sticky',
                        left: 0,
                        zIndex: 1,
                        backgroundColor: catIndex % 2 === 0 ? 'grey.100' : 'grey.50',
                        borderRight: '2px solid',
                        borderColor: 'grey.300',
                        fontWeight: 700,
                        verticalAlign: 'top',
                        minWidth: 160,
                      }}
                    >
                      {category}
                    </TableCell>
                  )}
                  <TableCell
                    sx={{
                      position: 'sticky',
                      left: 160,
                      backgroundColor: 'white',
                      borderRight: '1px solid',
                      borderColor: 'grey.200',
                      minWidth: 280,
                    }}
                  >
                    {row.description}
                  </TableCell>
                  {regions.map((region) => (
                    <TableCell key={region} align="right" sx={{ minWidth: 120 }}>
                      {formatCurrency(row.regions[region] || 0)}
                    </TableCell>
                  ))}
                  <TableCell align="right" sx={{ fontWeight: 600, minWidth: 140 }}>
                    {formatCurrency(row.total)}
                  </TableCell>
                </TableRow>
              ));
            })
          }
          <TableRow sx={{ backgroundColor: 'primary.light' }}>
            <TableCell
              colSpan={2}
              sx={{
                position: 'sticky',
                left: 0,
                zIndex: 1,
                fontWeight: 700,
                fontSize: '1rem',
                backgroundColor: 'primary.light',
              }}
            >
              TOTAL GERAL
            </TableCell>
            {regions.map((region) => (
              <TableCell key={region} align="right" sx={{ fontWeight: 700 }}>
                {formatCurrency(
                  matrix
                    .filter(r => Object.keys(r.regions).includes(region))
                    .reduce((sum, r) => sum + (r.regions[region] || 0), 0)
                )}
              </TableCell>
            ))}
            <TableCell align="right" sx={{ fontWeight: 700, fontSize: '1.1rem', color: 'primary.main' }}>
              {formatCurrency(matrix.reduce((sum, row) => sum + row.total, 0))}
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </TableContainer>
  );
}

