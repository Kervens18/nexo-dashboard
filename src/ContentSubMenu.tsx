import * as React from 'react';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';

export default function ContentSubMenu({ open }: { open: boolean }) {
  if (!open) return null;
  return (
    <List component="div" disablePadding sx={{ pl: 4, bgcolor: '#f5f5f5' }}>
      <ListItem button>
        <ListItemText primary="Files" />
      </ListItem>
      <ListItem button>
        <ListItemText primary="Menus" />
      </ListItem>
      <ListItem button>
        <ListItemText primary="Blog posts" />
      </ListItem>
    </List>
  );
}
