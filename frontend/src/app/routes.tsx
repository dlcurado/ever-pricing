/**
 * Exemplo de configuração de rotas com React Router DOM v6
 * 
 * Para usar:
 * 1. Ajuste conforme sua estrutura de rotas existente
 * 2. Importe no seu App.tsx ou main.tsx
 */

import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';
import { Box, AppBar, Toolbar, Typography, Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText } from '@mui/material';
import { Description, Settings, Dashboard } from '@mui/icons-material';

// Importar suas páginas
import ProposalsPage from './pages/ProposalsPage';
// import DashboardPage from './pages/DashboardPage';
// import SettingsPage from './pages/SettingsPage';

// Layout principal com AppBar e Drawer
function Layout() {
  const drawerWidth = 240;

  return (
    <Box sx={{ display: 'flex' }}>
      {/* AppBar */}
      <AppBar
        position="fixed"
        sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}
      >
        <Toolbar>
          <Typography variant="h6" noWrap component="div">
            EVER Trade Pricing
          </Typography>
        </Toolbar>
      </AppBar>

      {/* Drawer lateral */}
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box',
          },
        }}
      >
        <Toolbar /> {/* Espaçamento para AppBar */}
        <Box sx={{ overflow: 'auto' }}>
          <List>
            <ListItem disablePadding>
              <ListItemButton component="a" href="/">
                <ListItemIcon>
                  <Dashboard />
                </ListItemIcon>
                <ListItemText primary="Dashboard" />
              </ListItemButton>
            </ListItem>
            
            <ListItem disablePadding>
              <ListItemButton component="a" href="/propostas">
                <ListItemIcon>
                  <Description />
                </ListItemIcon>
                <ListItemText primary="Propostas" />
              </ListItemButton>
            </ListItem>
            
            <ListItem disablePadding>
              <ListItemButton component="a" href="/configuracoes">
                <ListItemIcon>
                  <Settings />
                </ListItemIcon>
                <ListItemText primary="Configurações" />
              </ListItemButton>
            </ListItem>
          </List>
        </Box>
      </Drawer>

      {/* Conteúdo principal */}
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <Toolbar /> {/* Espaçamento para AppBar */}
        <Outlet />
      </Box>
    </Box>
  );
}

// Configuração das rotas
export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <div>Dashboard - Em construção</div>,
      },
      {
        path: 'propostas',
        element: <ProposalsPage />,
      },
      {
        path: 'propostas/:id',
        element: <div>Detalhes da proposta - Em construção</div>,
      },
      {
        path: 'configuracoes',
        element: <div>Configurações - Em construção</div>,
      },
      {
        path: '*',
        element: <div>Página não encontrada</div>,
      },
    ],
  },
]);

// Componente raiz
export function AppWithRouter() {
  return <RouterProvider router={router} />;
}

/**
 * Uso no main.tsx:
 * 
 * import { Provider } from 'react-redux';
 * import { store } from './app/store/store';
 * import { AppWithRouter } from './app/routes';
 * 
 * ReactDOM.createRoot(document.getElementById('root')!).render(
 *   <React.StrictMode>
 *     <Provider store={store}>
 *       <AppWithRouter />
 *     </Provider>
 *   </React.StrictMode>
 * );
 */
