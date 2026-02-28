import * as React from 'react';
import { Box, Typography, Paper, Button, TextField, Divider, Chip, Select, MenuItem, InputLabel, FormControl, IconButton } from '@mui/material';
import EditIcon from '@mui/icons-material/EditOutlined';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useNavigate } from 'react-router-dom';
import ProductPickerModal from '../components/ProductPickerModal';

export default function CreateOrderPage() {
  const navigate = useNavigate();
  const [showProductPicker, setShowProductPicker] = React.useState(false);
  const handleAddProducts = (selected: any[]) => {
    // Ici tu pourras ajouter la logique pour ajouter les produits sélectionnés à la commande
    console.log('Produits sélectionnés:', selected);
  };
  return (
    <Box sx={{ p: 3, bgcolor: '#f6f6f7', minHeight: '100vh' }}>
      <ProductPickerModal open={showProductPicker} onClose={() => setShowProductPicker(false)} onAdd={handleAddProducts} />
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, gap: 1 }}>
        <IconButton onClick={() => navigate(-1)} size="small" sx={{ mr: 1 }}>
          <ArrowBackIcon />
        </IconButton>
        <Typography variant="h6" fontWeight={700} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <span role="img" aria-label="edit">✏️</span> Créer une commande
        </Typography>
      </Box>
      <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
        {/* Colonne principale */}
        <Box sx={{ flex: 2, minWidth: 380, maxWidth: 600, display: 'flex', flexDirection: 'column', gap: 2 }}>
          {/* Produits */}
          <Paper sx={{ p: 2, borderRadius: 3 }}>
            <Typography fontWeight={600} sx={{ mb: 1 }}>Produits</Typography>
            <Box sx={{ display: 'flex', gap: 1, mb: 1 }}>
              <TextField size="small" placeholder="Produits de recherche" fullWidth />
              <Button variant="outlined" onClick={() => setShowProductPicker(true)}>Parcourir</Button>
              <Button variant="outlined">Ajouter un article personnalisé</Button>
            </Box>
          </Paper>
          {/* Paiement */}
          <Paper sx={{ p: 2, borderRadius: 3 }}>
            <Typography fontWeight={600} sx={{ mb: 1 }}>Paiement</Typography>
            <Paper variant="outlined" sx={{ p: 2, mb: 1, bgcolor: '#fafbfc', borderRadius: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography color="text.secondary">Total</Typography>
                <Typography>0,00 $</Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography color="text.secondary">Ajouter une réduction</Typography>
                <Typography color="text.secondary">—</Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography color="text.secondary">Ajouter les frais de livraison</Typography>
                <Typography color="text.secondary">—</Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography color="text.secondary">Impôt estimé <span style={{ fontSize: 16, verticalAlign: 'middle' }}>ⓘ</span></Typography>
                <Typography color="text.secondary">Non calculé</Typography>
              </Box>
              <Divider sx={{ my: 1 }} />
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography fontWeight={600}>Total</Typography>
                <Typography fontWeight={600}>0,00 $</Typography>
              </Box>
            </Paper>
            <Typography color="text.secondary" sx={{ fontSize: 14 }}>
              Ajoutez un produit pour calculer le total et consulter les options de paiement
            </Typography>
          </Paper>
        </Box>
        {/* Colonne droite */}
        <Box sx={{ flex: 1, minWidth: 260, display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Paper sx={{ p: 2, borderRadius: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Typography fontWeight={600}>Notes</Typography>
              <IconButton size="small"><EditIcon fontSize="small" /></IconButton>
            </Box>
            <Typography color="text.secondary" sx={{ fontSize: 14, mt: 1 }}>Aucune note</Typography>
          </Paper>
          <Paper sx={{ p: 2, borderRadius: 3 }}>
            <Typography fontWeight={600}>Customer</Typography>
            <TextField size="small" placeholder="Search or create a customer" fullWidth sx={{ mt: 1 }} />
          </Paper>
          <Paper sx={{ p: 2, borderRadius: 3 }}>
            <Typography fontWeight={600}>Marchés</Typography>
            <Chip label="États-Unis" icon={<span style={{ fontSize: 18, marginRight: 4 }}>🌎</span>} sx={{ mt: 1, mb: 1 }} />
            <FormControl fullWidth size="small">
              <InputLabel>Devise</InputLabel>
              <Select defaultValue="usd" label="Devise">
                <MenuItem value="usd">Dollar américain (USD $)</MenuItem>
              </Select>
            </FormControl>
          </Paper>
          <Paper sx={{ p: 2, borderRadius: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Typography fontWeight={600}>Étiquettes</Typography>
              <IconButton size="small"><EditIcon fontSize="small" /></IconButton>
            </Box>
            <TextField size="small" fullWidth sx={{ mt: 1 }} />
          </Paper>
        </Box>
      </Box>
    </Box>
  );
}
