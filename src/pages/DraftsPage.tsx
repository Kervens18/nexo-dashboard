import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Collapse from '@mui/material/Collapse';
import Divider from '@mui/material/Divider';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Checkbox from '@mui/material/Checkbox';
import IconButton from '@mui/material/IconButton';
import SearchIcon from '@mui/icons-material/Search';
import RefreshIcon from '@mui/icons-material/Refresh';
import FullscreenIcon from '@mui/icons-material/Fullscreen';
import FullscreenExitIcon from '@mui/icons-material/FullscreenExit';

const draftRows = [
  { id: 'D10', date: '12 janvier à 23h37', client: 'Karine Ruby', status: 'Ouvrir', total: '723,45 $ US' },
  { id: 'D9', date: '12 janvier à 23h37', client: 'Russell Winfield', status: 'Ouvrir', total: '3 163,40 $ US' },
  { id: 'D8', date: '12 janvier à 23h37', client: 'Russell Winfield', status: 'Ouvrir', total: '1 717,13 $ US' },
  { id: 'D7', date: '12 janvier à 23h37', client: 'Russell Winfield', status: 'Ouvrir', total: '1 226,91 $ US' },
  { id: 'D6', date: '12 janvier à 23h37', client: 'Karine Ruby', status: 'Ouvrir', total: '2 024,85 $ US' },
  { id: 'D5', date: '12 janvier à 23h37', client: 'Karine Ruby', status: 'Ouvrir', total: '694,95 $ US' },
  { id: 'D4', date: '12 janvier à 23h37', client: '—', status: 'Ouvrir', total: '2 799,80 $ US' },
  { id: 'D3', date: '12 janvier à 23h37', client: 'Russell Winfield', status: 'Ouvrir', total: '230,00 $ US' },
  { id: 'D2', date: '12 janvier à 23h37', client: '—', status: 'Ouvrir', total: '885,95 $ US' },
  { id: 'D1', date: '12 janvier à 23h37', client: '—', status: 'Ouvrir', total: '885,95 $ US' },
];

export default function DraftsPage() {
  const [fullscreen, setFullscreen] = React.useState(false);
  const [showSortMenu, setShowSortMenu] = React.useState(false);
  const [sortField, setSortField] = React.useState('date');
  const [sortOrder, setSortOrder] = React.useState('desc');
  const navigate = useNavigate();
  return (
    <Box sx={{ p: 3, ...(fullscreen && { position: 'fixed', inset: 0, zIndex: 1300, bgcolor: '#f6f6f7', height: '100vh', width: '100vw', overflow: 'auto' }) }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
        <Typography variant="h6" fontWeight={700} sx={{ flex: 1 }}>
          <span role="img" aria-label="drafts">📝</span> Drafts
        </Typography>
        <Button variant="outlined" sx={{ mr: 2 }}>Exporter</Button>
        <Button variant="contained" color="primary" onClick={() => navigate('/create-order')}>Créer une commande</Button>
      </Box>
      <Paper sx={{ mb: 2, borderRadius: 3, boxShadow: 'none', border: '1px solid #e0e0e0' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', px: 2, pt: 2, gap: 2 }}>
          <Tabs value={false} sx={{ minHeight: 36 }}>
            <Tab
              icon={fullscreen ? <FullscreenExitIcon /> : <FullscreenIcon />}
              aria-label="Plein écran"
              onClick={() => setFullscreen(f => !f)}
              sx={{ minHeight: 36, minWidth: 36, p: 0 }}
            />
          </Tabs>
          <Box sx={{ flex: 1 }} />
          <Box sx={{ display: 'flex', alignItems: 'center', flex: 2, justifyContent: 'center' }}>
            <Box sx={{ width: 340, maxWidth: '100%' }}>
              <Box component="form" sx={{ display: 'flex', alignItems: 'center', bgcolor: '#f6f6f7', borderRadius: 2, px: 2, py: 0.5, border: '1px solid #e0e0e0' }}>
                <SearchIcon sx={{ color: '#888', mr: 1 }} />
                <input
                  type="text"
                  placeholder="Rechercher dans les brouillons..."
                  style={{
                    border: 'none',
                    outline: 'none',
                    background: 'transparent',
                    fontSize: 16,
                    flex: 1,
                    color: '#222',
                  }}
                />
              </Box>
            </Box>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, ml: 2, position: 'relative' }}>
            <Button variant="outlined" size="small">Importer</Button>
            <Button variant="outlined" size="small">Exporter</Button>
            <Button variant="outlined" size="small" onClick={() => setShowSortMenu((v) => !v)}>Plus</Button>
            <Collapse in={showSortMenu} sx={{ position: 'absolute', top: 36, right: 0, zIndex: 10, minWidth: 260 }}>
              <Paper sx={{ p: 2, borderRadius: 2, boxShadow: 3 }}>
                <Typography variant="subtitle2" sx={{ mb: 1 }}>Trier par</Typography>
                <RadioGroup
                  value={sortField}
                  onChange={e => setSortField(e.target.value)}
                >
                  <FormControlLabel value="numero" control={<Radio size="small" />} label="Numéro de commande provisoire" />
                  <FormControlLabel value="date" control={<Radio size="small" />} label="Date" />
                  <FormControlLabel value="statut" control={<Radio size="small" />} label="Statut" />
                  <FormControlLabel value="prix" control={<Radio size="small" />} label="Prix total" />
                  <FormControlLabel value="client" control={<Radio size="small" />} label="Nom du client" />
                </RadioGroup>
                <Divider sx={{ my: 1 }} />
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                  <Button
                    variant={sortOrder === 'asc' ? 'contained' : 'text'}
                    size="small"
                    startIcon={<span style={{ display: 'inline-block', transform: 'rotate(180deg)' }}>↑</span>}
                    onClick={() => setSortOrder('asc')}
                    sx={{ justifyContent: 'flex-start', color: sortOrder === 'asc' ? 'primary.main' : '#222', fontWeight: sortOrder === 'asc' ? 700 : 400 }}
                  >
                    Du plus ancien au plus récent
                  </Button>
                  <Button
                    variant={sortOrder === 'desc' ? 'contained' : 'text'}
                    size="small"
                    startIcon={<span style={{ display: 'inline-block' }}>↓</span>}
                    onClick={() => setSortOrder('desc')}
                    sx={{ justifyContent: 'flex-start', color: sortOrder === 'desc' ? 'primary.main' : '#222', fontWeight: sortOrder === 'desc' ? 700 : 400 }}
                  >
                    Du plus récent au plus ancien
                  </Button>
                </Box>
              </Paper>
            </Collapse>
          </Box>
        </Box>
        <TableContainer component={Box} sx={{ pl: 2, pr: 6, pb: 1, bgcolor: 'transparent', overflowX: 'auto', maxWidth: '100%' }}>
          <Table size="small" sx={{ minWidth: 1200 }}>
            <TableHead>
              <TableRow>
                <TableCell />
                <TableCell>Projet d'ordre</TableCell>
                <TableCell>Date</TableCell>
                <TableCell>Client</TableCell>
                <TableCell>Statut</TableCell>
                <TableCell align="right" sx={{ pr: 6 }}>Total</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {draftRows.map((row) => (
                <TableRow key={row.id} hover>
                  <TableCell padding="checkbox"><Checkbox /></TableCell>
                  <TableCell>{`#${row.id}`}</TableCell>
                  <TableCell>{row.date}</TableCell>
                  <TableCell>{row.client}</TableCell>
                  <TableCell><Button size="small" variant="outlined" sx={{ borderRadius: 10, fontWeight: 400, fontSize: 13, px: 2, py: 0.5, minWidth: 0, color: '#555', borderColor: '#d1d5db', background: '#f6f6f7' }}>Ouvrir</Button></TableCell>
                  <TableCell align="right" sx={{ pr: 6 }}>{row.total}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        <Box sx={{ display: 'flex', alignItems: 'center', px: 2, py: 1, borderTop: '1px solid #eee', bgcolor: '#fafbfc', borderBottomLeftRadius: 12, borderBottomRightRadius: 12 }}>
          <Button size="small" sx={{ minWidth: 32, mr: 1, color: '#bbb' }}>{'<'}</Button>
          <Button size="small" sx={{ minWidth: 32, color: '#bbb' }}>{'>'}</Button>
          <Typography sx={{ ml: 2, fontSize: 14, color: '#888' }}>1-10</Typography>
        </Box>
      </Paper>
      <Typography align="center" sx={{ color: '#888', mt: 4 }}>
        Nexo Global
      </Typography>
    </Box>
  );
}
