import * as React from 'react';

import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';

import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import Toolbar from '@mui/material/Toolbar';
import Collapse from '@mui/material/Collapse';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import OrdersSubMenu from './OrdersSubMenu';
import ProductsSubMenu from './ProductsSubMenu';
import CustomersSubMenu from './CustomersSubMenu';
import MarketingSubMenu from './MarketingSubMenu';
import ContentSubMenu from './ContentSubMenu';
import AnalyticsSubMenu from './AnalyticsSubMenu';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import PeopleIcon from '@mui/icons-material/People';
import StorefrontIcon from '@mui/icons-material/Storefront';
import HomeIcon from '@mui/icons-material/Home';
import ListItemButton from '@mui/material/ListItemButton';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ChevronDownIcon from '@mui/icons-material/ExpandMore';
import Box from '@mui/material/Box';
const onlineStoreSubMenu = [
  { text: 'Themes' },
  { text: 'Pages' },
  { text: 'Preferences' },
];
import CampaignIcon from '@mui/icons-material/Campaign';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import ArticleIcon from '@mui/icons-material/Article';
import PublicIcon from '@mui/icons-material/Public';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import AnalyticsIcon from '@mui/icons-material/Analytics';
import LanguageIcon from '@mui/icons-material/Language';
import SettingsIcon from '@mui/icons-material/Settings';
import AppsIcon from '@mui/icons-material/Apps';
import { useNavigate } from 'react-router-dom';


const drawerWidth = 240;

const mainMenu = [
  { text: 'Orders', icon: <ShoppingCartIcon /> },
  { text: 'Products', icon: <StorefrontIcon /> },
  { text: 'Customers', icon: <PeopleIcon /> },
  { text: 'Marketing', icon: <CampaignIcon /> },
  { text: 'Discounts', icon: <LocalOfferIcon /> },
  { text: 'Content', icon: <ArticleIcon /> },
  { text: 'Markets', icon: <PublicIcon /> },
  { text: 'Finance', icon: <AccountBalanceIcon /> },
  { text: 'Analytics', icon: <AnalyticsIcon /> },
];

const salesChannels = [
  { text: 'Online Store', icon: <LanguageIcon /> },
  { text: 'Google & YouTube', icon: <PublicIcon /> },
];

const apps = [
  { text: 'Apps', icon: <AppsIcon /> },
];

const settings = [
  { text: 'Settings', icon: <SettingsIcon /> },
];

function Sidebar() {
  const [onlineStoreOpen, setOnlineStoreOpen] = React.useState(false);
  const [onlineStoreSelected, setOnlineStoreSelected] = React.useState(0);
  const [ordersOpen, setOrdersOpen] = React.useState(false);
  const [productsOpen, setProductsOpen] = React.useState(false);
  const [customersOpen, setCustomersOpen] = React.useState(false);
  const [marketingOpen, setMarketingOpen] = React.useState(false);
  const [contentOpen, setContentOpen] = React.useState(false);
  const [analyticsOpen, setAnalyticsOpen] = React.useState(false);
  const navigate = useNavigate();
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: 'border-box' },
      }}
    >
      <Toolbar />
      <List>
        <ListItemButton key="Home">
          <ListItemIcon><HomeIcon /></ListItemIcon>
          <ListItemText primary="Home" />
        </ListItemButton>
      </List>
      <Divider sx={{ my: 1 }} />
      <List>
        <ListItemButton key="Orders" onClick={() => setOrdersOpen((open) => !open)}>
          <ListItemIcon><ShoppingCartIcon /></ListItemIcon>
          <ListItemText primary="Orders" />
          {ordersOpen ? <ExpandLess /> : <ExpandMore />}
        </ListItemButton>
        <Collapse in={ordersOpen} timeout="auto" unmountOnExit>
          <OrdersSubMenu open={ordersOpen} />
        </Collapse>
        <ListItemButton key="Products" onClick={() => setProductsOpen((open) => !open)}>
          <ListItemIcon><StorefrontIcon /></ListItemIcon>
          <ListItemText primary="Products" />
          {productsOpen ? <ExpandLess /> : <ExpandMore />}
        </ListItemButton>
        <Collapse in={productsOpen} timeout="auto" unmountOnExit>
          <ProductsSubMenu open={productsOpen} />
        </Collapse>
        <ListItemButton key="Customers" onClick={() => setCustomersOpen((open) => !open)}>
          <ListItemIcon><PeopleIcon /></ListItemIcon>
          <ListItemText primary="Customers" />
          {customersOpen ? <ExpandLess /> : <ExpandMore />}
        </ListItemButton>
        <Collapse in={customersOpen} timeout="auto" unmountOnExit>
          <CustomersSubMenu open={customersOpen} />
        </Collapse>
        <ListItemButton key="Marketing" onClick={() => setMarketingOpen((open) => !open)}>
          <ListItemIcon><CampaignIcon /></ListItemIcon>
          <ListItemText primary="Marketing" />
          {marketingOpen ? <ExpandLess /> : <ExpandMore />}
        </ListItemButton>
        <Collapse in={marketingOpen} timeout="auto" unmountOnExit>
          <MarketingSubMenu open={marketingOpen} />
        </Collapse>
        <ListItemButton key="Content" onClick={() => setContentOpen((open) => !open)}>
          <ListItemIcon><ArticleIcon /></ListItemIcon>
          <ListItemText primary="Content" />
          {contentOpen ? <ExpandLess /> : <ExpandMore />}
        </ListItemButton>
        <Collapse in={contentOpen} timeout="auto" unmountOnExit>
          <ContentSubMenu open={contentOpen} />
        </Collapse>
        <ListItemButton key="Analytics" onClick={() => setAnalyticsOpen((open) => !open)}>
          <ListItemIcon><AnalyticsIcon /></ListItemIcon>
          <ListItemText primary="Analytics" />
          {analyticsOpen ? <ExpandLess /> : <ExpandMore />}
        </ListItemButton>
        <Collapse in={analyticsOpen} timeout="auto" unmountOnExit>
          <AnalyticsSubMenu open={analyticsOpen} />
        </Collapse>
        {mainMenu.filter(item => item.text !== 'Orders' && item.text !== 'Products' && item.text !== 'Customers' && item.text !== 'Marketing' && item.text !== 'Content' && item.text !== 'Analytics').map((item) => (
          <ListItemButton key={item.text}>
            <ListItemIcon>{item.icon}</ListItemIcon>
            <ListItemText primary={item.text} />
          </ListItemButton>
        ))}
      </List>
      <Divider sx={{ my: 1 }} />
      <List subheader={<span style={{ paddingLeft: 16, fontWeight: 600, fontSize: 13, color: '#888' }}>Sales channels</span>}>
        {/* Online Store with submenu (dans Sales channels) */}
        <ListItemButton key="Online Store" onClick={() => setOnlineStoreOpen((open) => !open)}>
          <ListItemIcon><LanguageIcon /></ListItemIcon>
          <ListItemText primary="Online Store" />
          {onlineStoreOpen ? <ChevronDownIcon fontSize="small" /> : <ChevronRightIcon fontSize="small" />}
        </ListItemButton>
        {onlineStoreOpen && (
          <List disablePadding sx={{ pl: 5, position: 'relative', bgcolor: 'transparent' }}>
            {/* Trait vertical */}
            <Box sx={{ position: 'absolute', left: 16, top: 8, bottom: 8, width: 1, bgcolor: '#d1d5db', zIndex: 0, borderRadius: 1 }} />
            {onlineStoreSubMenu.map((item, idx) => (
              <ListItemButton
                key={item.text}
                selected={onlineStoreSelected === idx}
                onClick={() => setOnlineStoreSelected(idx)}
                sx={{
                  pl: 3,
                  bgcolor: onlineStoreSelected === idx ? '#e3e8ef' : 'transparent',
                  borderRadius: 1,
                  fontWeight: onlineStoreSelected === idx ? 700 : 400,
                  color: onlineStoreSelected === idx ? '#222' : '#555',
                  position: 'relative',
                  zIndex: 1,
                  my: 0.5,
                  minHeight: 36,
                  '&:before': onlineStoreSelected === idx ? {
                    content: '""',
                    position: 'absolute',
                    left: -24,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    width: 16,
                    height: 1.5,
                    bgcolor: '#bdbdbd',
                    borderRadius: 1,
                  } : {},
                }}
              >
                <ListItemText primary={item.text} />
              </ListItemButton>
            ))}
          </List>
        )}
        {/* Autres sales channels */}
        <ListItemButton key="Google & YouTube">
          <ListItemIcon><PublicIcon /></ListItemIcon>
          <ListItemText primary="Google & YouTube" />
        </ListItemButton>
      </List>
      <Divider sx={{ my: 1 }} />
      <List>
        {apps.map((item) => (
          <ListItemButton key={item.text}>
            <ListItemIcon>{item.icon}</ListItemIcon>
            <ListItemText primary={item.text} />
          </ListItemButton>
        ))}
      </List>
      <Divider sx={{ my: 1 }} />
      <List>
        {settings.map((item) => (
          <ListItemButton key={item.text} onClick={() => navigate('/settings')}>
            <ListItemIcon>{item.icon}</ListItemIcon>
            <ListItemText primary={item.text} />
          </ListItemButton>
        ))}
      </List>
    </Drawer>
  );
}

export default Sidebar;
