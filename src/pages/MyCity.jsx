import { useState, useEffect } from 'react';
import { Container, Typography, Card, CardContent, CircularProgress, Box } from '@mui/material';
import { fetchWeather } from '../api/weatherApi';

export default function MyCity() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getWeather = async () => {
      const data = await fetchWeather();
      setWeather(data);
      setLoading(false);
    };
    getWeather();
  }, []);

  return (
    <Container sx={{ mt: 5 }}>
      <Typography variant="h3" gutterBottom fontWeight="bold">Київ 🇺🇦</Typography>

      <Card sx={{ mt: 4, bgcolor: '#f5f5f5', maxWidth: 400 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom color="primary">
            Поточна погода в місті
          </Typography>
          
          {loading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', p: 2 }}>
              <CircularProgress />
            </Box>
          ) : weather ? (
            <Box>
              <Typography variant="h3">{weather.temperature}°C</Typography>
              <Typography variant="body1">Швидкість вітру: {weather.windspeed} км/год</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                Координати: 50.45 пн.ш., 30.52 сх.д.
              </Typography>
            </Box>
          ) : (
            <Typography color="error">Не вдалося завантажити дані погоди.</Typography>
          )}
        </CardContent>
      </Card>
    </Container>
  );
}