import { Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from '@mui/material';
import { theme } from './theme';
import Layout from './components/Layout';
import ProposalsListPage from './pages/ProposalsListPage';
import ProposalDetailsPage from './pages/ProposalDetailsPage';
import ProposalCreatePage from './pages/ProposalCreatePage';
import ClientsPage from './pages/ClientsPage';
import ProposalCalculationPage from './pages/ProposalCalculationPage';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <Layout>
        <Routes>
          <Route path="/" element={<ProposalsListPage />} />
          <Route path="/propostas/:id" element={<ProposalDetailsPage />} />
          <Route path="/propostas/novo" element={<ProposalCreatePage />} />
          <Route path="/proposals/:proposalId/calculation" element={<ProposalCalculationPage />} />
          
          <Route path="/clientes" element={<ClientsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
          
        </Routes>
      </Layout>
    </ThemeProvider>
  );
}

export default App;

