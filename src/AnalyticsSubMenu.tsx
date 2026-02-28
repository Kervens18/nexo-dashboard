import * as React from 'react';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';

export default function AnalyticsSubMenu({ open }: { open: boolean }) {
  if (!open) return null;
  return (
    <List component="div" disablePadding sx={{ pl: 4, bgcolor: '#f5f5f5' }}>
      <ListItem button>
        <ListItemText primary="Reports" />
      </ListItem>
      <ListItem button>
        <ListItemText primary="Live View" />
      </ListItem>
    </List>
  );
}
