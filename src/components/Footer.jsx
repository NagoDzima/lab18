import { Box, Typography, Link as MuiLink } from '@mui/material';

export default function Footer() {
  return (
    <Box sx={{ bgcolor: '#333766', color: 'white', p: 3, mt: 'auto', textAlign: 'center' }}>
      <Typography variant="body1">
        © 2026 DKO Corp. | React
      </Typography>
      <Box sx={{ mt: 1 }}>
        <MuiLink href="https://github.com/NagoDzima" color="inherit" target="_blank" sx={{ mx: 1 }}>
          GitHub
        </MuiLink>
        <MuiLink href="https://t.me/nagodzlma" color="inherit" sx={{ mx: 1 }}>
          Telegram
        </MuiLink>
      </Box>
    </Box>
  );
}