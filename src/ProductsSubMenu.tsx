import * as React from 'react';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';

export default function ProductsSubMenu({ open }: { open: boolean }) {
  if (!open) return null;
  return (
    <List component="div" disablePadding sx={{ pl: 4, bgcolor: '#f5f5f5' }}>
      <ListItem button>
        <ListItemText primary="Collections" />
      </ListItem>
      <ListItem button>
        <ListItemText primary="Inventory" />
      </ListItem>
      <ListItem button>
        <ListItemText primary="Purchase orders" />
      </ListItem>
      <ListItem button>
        <ListItemText primary="Transfers" />
      </ListItem>
    </List>
  );
}
