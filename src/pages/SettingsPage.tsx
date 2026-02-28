import * as React from 'react';

import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import StoreIcon from '@mui/icons-material/Store';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import ReceiptIcon from '@mui/icons-material/Receipt';
import PeopleIcon from '@mui/icons-material/People';
import PaymentIcon from '@mui/icons-material/Payment';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import PersonIcon from '@mui/icons-material/Person';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import GavelIcon from '@mui/icons-material/Gavel';
import PublicIcon from '@mui/icons-material/Public';
import AppsIcon from '@mui/icons-material/Apps';
import LayersIcon from '@mui/icons-material/Layers';
import DomainIcon from '@mui/icons-material/Domain';
import EventIcon from '@mui/icons-material/Event';
import NotificationsIcon from '@mui/icons-material/Notifications';
import DataObjectIcon from '@mui/icons-material/DataObject';
import LanguageIcon from '@mui/icons-material/Language';
import LockIcon from '@mui/icons-material/Lock';
import PolicyIcon from '@mui/icons-material/Policy';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import IconButton from '@mui/material/IconButton';
import { useNavigate } from 'react-router-dom';

const settingsMenu = [
  { text: 'General', icon: <StoreIcon /> },
  { text: 'Plan', icon: <CreditCardIcon /> },
  { text: 'Billing', icon: <ReceiptIcon /> },
  { text: 'Users', icon: <PeopleIcon /> },
  { text: 'Payments', icon: <PaymentIcon /> },
  { text: 'Checkout', icon: <ShoppingCartIcon /> },
  { text: 'Customer accounts', icon: <PersonIcon /> },
  { text: 'Shipping and delivery', icon: <LocalShippingIcon /> },
  { text: 'Taxes and duties', icon: <GavelIcon /> },
  { text: 'Locations', icon: <PublicIcon /> },
  { text: 'Apps', icon: <AppsIcon /> },
  { text: 'Sales channels', icon: <LayersIcon /> },
  { text: 'Domains', icon: <DomainIcon /> },
  { text: 'Customer events', icon: <EventIcon /> },
  { text: 'Notifications', icon: <NotificationsIcon /> },
  { text: 'Metafields and metaobjects', icon: <DataObjectIcon /> },
  { text: 'Languages', icon: <LanguageIcon /> },
  { text: 'Customer privacy', icon: <LockIcon /> },
  { text: 'Policies', icon: <PolicyIcon /> },
];

function SettingsPage() {
  const [selected, setSelected] = React.useState(0);
  const navigate = useNavigate();
  return (
    <Box sx={{ display: 'flex', height: '100%' }}>
      <Box sx={{ width: 300, bgcolor: '#fafbfc', borderRight: '1px solid #eee', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ p: 2, pb: 0 }}>
          <IconButton onClick={() => navigate(-1)}>
            <ArrowBackIcon />
          </IconButton>
        </Box>
        <List>
          {settingsMenu.map((item, idx) => (
            <ListItemButton
              key={item.text}
              selected={selected === idx}
              onClick={() => setSelected(idx)}
              sx={{
                borderRadius: 2,
                my: 0.5,
                color: selected === idx ? 'primary.main' : '#222',
                '& .MuiListItemIcon-root': {
                  color: selected === idx ? 'primary.main' : '#222',
                  minWidth: 36
                },
                '& .MuiListItemText-primary': {
                  fontWeight: selected === idx ? 700 : 400,
                  color: selected === idx ? 'primary.main' : '#222',
                }
              }}
            >
              <ListItemIcon>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          ))}
        </List>
        <Divider sx={{ my: 2 }} />
        <Box sx={{ p: 2, display: 'flex', alignItems: 'center', bgcolor: '#f6f6f7', borderRadius: 2, mx: 2 }}>
          <Box sx={{ bgcolor: '#d1aaff', color: '#fff', borderRadius: '50%', width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 18, mr: 2 }}>
            JJ
          </Box>
          <Box>
            <Typography fontWeight={600} fontSize={14}>Jorgensen Kervens Jarbatt</Typography>
            <Typography fontSize={12} color="text.secondary">jarbattejorgensenkervens@gmail.com</Typography>
          </Box>
        </Box>
      </Box>
      <Box sx={{ flex: 1, p: 4 }}>
        <Typography variant="h5" fontWeight={700} mb={2}>{settingsMenu[selected].text}</Typography>
        <Typography color="text.secondary">Contenu de la section {settingsMenu[selected].text}...</Typography>
      </Box>
    </Box>
  );
}

export default SettingsPage;
