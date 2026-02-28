import * as React from 'react';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';

export default function MarketingSubMenu({ open }: { open: boolean }) {
  if (!open) return null;
  return (
    <List component="div" disablePadding sx={{ pl: 4, bgcolor: '#f5f5f5' }}>
      <ListItem button>
        <ListItemText primary="Campaigns" />
      </ListItem>
      <ListItem button>
        <ListItemText primary="Attribution" />
      </ListItem>
      <ListItem button>
        <ListItemText primary="Automations" />
      </ListItem>
    </List>
  );
}
