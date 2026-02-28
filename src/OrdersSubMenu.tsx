import * as React from 'react';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import { useNavigate } from 'react-router-dom';

export default function OrdersSubMenu({ open }: { open: boolean }) {
  const navigate = useNavigate();
  if (!open) return null;
  return (
    <List component="div" disablePadding sx={{ pl: 4, bgcolor: '#f5f5f5' }}>
      <ListItem button onClick={() => navigate('/drafts')}>
        <ListItemText primary="Drafts" />
      </ListItem>
      <ListItem button onClick={() => navigate('/shipping-labels')}>
        <ListItemText primary="Shipping labels" />
      </ListItem>
      <ListItem button onClick={() => navigate('/abandoned-checkouts')}>
        <ListItemText primary="Abandoned checkouts" />
      </ListItem>
    </List>
  );
}
