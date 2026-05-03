import { Container, Typography, Paper, Box, Divider } from '@mui/material';

export default function MyFuture() {
  return (
    <Container sx={{ mt: 5, mb: 5 }}>
      <Typography variant="h3" gutterBottom fontWeight="bold">Мій шлях у майбутнє</Typography>
      
      <Paper elevation={4} sx={{ p: 4, mb: 4, bgcolor: '#e3f2fd' }}>
        <Typography variant="h6" fontStyle="italic">
          "Хто володіє інформацією, той людина що володіє інформацією"
        </Typography>
      </Paper>

      <Typography variant="h5" gutterBottom>3 кроки до мети:</Typography>
      <Box sx={{ pl: 2, borderLeft: '4px solid #1976d2', mb: 5 }}>
        <Typography variant="h6" sx={{ mt: 2 }}>1. Вдосконалення Frontend-навичок</Typography>
        <Typography variant="body2" color="text.secondary">Поглиблене вивчення React, Next.js, оптимізація UI/UX.</Typography>

        <Typography variant="h6" sx={{ mt: 2 }}>2. Розвиток Backend</Typography>
        <Typography variant="body2" color="text.secondary">Робота з PHP та Node.js.</Typography>

        <Typography variant="h6" sx={{ mt: 2 }}>3. Заглиблення в психологоію</Typography>
        <Typography variant="body2" color="text.secondary">Вивчення як заставити людину платити і нічого не просити</Typography>
      </Box>

      <Divider sx={{ my: 4 }} />

      <Typography variant="h4" gutterBottom>Робота мрії</Typography>
      <Typography variant="body1">
        Я мрію працювати в компанії, яка цінує інновації, підтримує розвиток співробітників та має позитивний вплив на світ.
      </Typography>
    </Container>
  );
}