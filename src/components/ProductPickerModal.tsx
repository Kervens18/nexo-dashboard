import * as React from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  Button, TextField, Box, Typography, Table, TableHead, TableRow, TableCell, TableBody, Checkbox, Select, MenuItem
} from '@mui/material';

type Variant = {
  id: number;
  name: string;
  available: number;
  price: string;
};
type Product = {
  id: number;
  name: string;
  variants: Variant[];
  image: string;
};

const mockProducts: Product[] = [
  {
    id: 1,
    name: 'Jean slim micro-évasé à boucle, collection 2025 Four Seasons. Jean patchwork taille haute effet push-up pour femme.',
    variants: [
      { id: 11, name: 'BLEU PROFOND / XXL', available: 998, price: '13,82 $ US' },
      { id: 12, name: 'BLEU PROFOND / XL', available: 999, price: '13,82 $ US' },
      { id: 13, name: 'BLEU PROFOND / L', available: 999, price: '13,82 $ US' },
      { id: 14, name: 'Bleu clair / L', available: 999, price: '13,82 $ US' },
      { id: 15, name: 'Bleu clair / M', available: 999, price: '13,82 $ US' },
      { id: 16, name: 'Bleu clair / S', available: 999, price: '13,82 $ US' },
    ],
    image: 'https://dummyimage.com/40x40/cccccc/000000&text=👖',
  },
];

interface ProductPickerModalProps {
  open: boolean;
  onClose: () => void;
  onAdd: (selected: number[]) => void;
}

const ProductPickerModal: React.FC<ProductPickerModalProps> = ({ open, onClose, onAdd }) => {
  const [selected, setSelected] = React.useState<number[]>([]);
  const [searchBy, setSearchBy] = React.useState<string>('Tous');
  const handleToggle = (variantId: number) => {
    setSelected(sel => sel.includes(variantId) ? sel.filter(id => id !== variantId) : [...sel, variantId]);
  };
  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>Produits sélectionnés</DialogTitle>
      <DialogContent>
        <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
          <TextField size="small" placeholder="Produits de recherche" fullWidth />
          <Select
            size="small"
            value={searchBy}
            onChange={e => setSearchBy(e.target.value)}
            sx={{ minWidth: 180 }}
          >
            <MenuItem value="Tous">Tous</MenuItem>
            <MenuItem value="Titre du produit">Titre du produit</MenuItem>
            <MenuItem value="ID du produit">ID du produit</MenuItem>
            <MenuItem value="code-barres">code-barres</MenuItem>
            <MenuItem value="UGS">UGS</MenuItem>
            <MenuItem value="ID de variante">ID de variante</MenuItem>
            <MenuItem value="Titre alternatif">Titre alternatif</MenuItem>
          </Select>
        </Box>
        <Button variant="outlined" size="small" sx={{ mb: 1 }}>Ajouter un filtre +</Button>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Produit</TableCell>
              <TableCell>Disponible</TableCell>
              <TableCell>Prix</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {mockProducts.map(product => (
              <React.Fragment key={product.id}>
                <TableRow>
                  <TableCell colSpan={3}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <img src={product.image} alt="" style={{ width: 40, height: 40, borderRadius: 4 }} />
                      <Typography fontSize={14}>{product.name}</Typography>
                    </Box>
                  </TableCell>
                </TableRow>
                {product.variants.map(variant => (
                  <TableRow key={variant.id}>
                    <TableCell>
                      <Checkbox checked={selected.includes(variant.id)} onChange={() => handleToggle(variant.id)} />
                      {variant.name}
                    </TableCell>
                    <TableCell>{variant.available}</TableCell>
                    <TableCell>{variant.price}</TableCell>
                  </TableRow>
                ))}
              </React.Fragment>
            ))}
          </TableBody>
        </Table>
      </DialogContent>
      <Box sx={{ px: 3, pb: 1, color: '#888', fontSize: 13 }}>
        {selected.length}/500 variantes sélectionnées
      </Box>
      <DialogActions>
        <Button onClick={onClose}>Annuler</Button>
        <Button onClick={() => { onAdd(selected); onClose(); }} variant="contained" disabled={selected.length === 0}>Ajouter</Button>
      </DialogActions>
    </Dialog>
  );
};

export default ProductPickerModal;

