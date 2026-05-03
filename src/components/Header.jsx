import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <AppBar position="static" sx={{ bgcolor: '#333766' }}>
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
          Portfolio.dev
        </Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button color="inherit" component={Link} to="/about">Про мене</Button>
          <Button color="inherit" component={Link} to="/my-city">Моє місто</Button>
          <Button color="inherit" component={Link} to="/my-future">Мій розвиток</Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}