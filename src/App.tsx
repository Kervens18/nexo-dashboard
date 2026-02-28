


import Sidebar from './Sidebar';
import Header from './Header';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import { Routes, Route, useLocation } from 'react-router-dom';
import SettingsPage from './pages/SettingsPage';
import DraftsPage from './pages/DraftsPage';
import ShippingLabelsPage from './pages/ShippingLabelsPage';
import AbandonedCheckoutsPage from './pages/AbandonedCheckoutsPage';
import CreateOrderPage from './pages/CreateOrderPage';


function App() {
  const location = useLocation();
  if (location.pathname === '/settings') {
    return <SettingsPage />;
  }
  return (
    <Box sx={{ display: 'flex' }}>
      <Header />
      <Sidebar />
      <Box component="main" sx={{ flexGrow: 1, bgcolor: '#f4f6f8', p: 3 }}>
        <Toolbar />
        <Routes>
          <Route path="/" element={
            <>
              <h1>Bienvenue sur le Dashboard Nexo Global</h1>
              <p>Sélectionnez une section dans le menu à gauche.</p>
            </>
          } />
          <Route path="/drafts" element={<DraftsPage />} />
          <Route path="/shipping-labels" element={<ShippingLabelsPage />} />
          <Route path="/abandoned-checkouts" element={<AbandonedCheckoutsPage />} />
          <Route path="/create-order" element={<CreateOrderPage />} />
        </Routes>
      </Box>
    </Box>
  );
}

export default App;
