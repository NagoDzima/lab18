import { Container, Typography, Card, CardContent, Grid, Button, Box } from '@mui/material';
import CodeIcon from '@mui/icons-material/Code';

export default function AboutMe() {
  return (
    <Container sx={{ mt: 5, mb: 5 }}>
      <Typography variant="h3" gutterBottom fontWeight="bold">
        Привіт, я Дмитро
      </Typography>
      <Typography variant="h6" color="text.secondary" paragraph>
        Я студент 2-го курсу спеціальності "Комп'ютерні науки" в НУБіП України. 
        Захоплююсь front-end розробкою. 
        Ціную чистий код, логіку та постійне навчання. У вільний час працюю над власними проєктами та вивчаю нові технології. Моя мета — стати професійним розробником та створювати інноваційні веб-додатки.
      </Typography>

      <Typography variant="h4" sx={{ mt: 5, mb: 3 }}><CodeIcon fontSize="large"/> Мої проєкти</Typography>
      
      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Card elevation={3} sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" color="primary">HTML + CSS</Typography>
              <Typography variant="body2" sx={{ mb: 2, mt: 1 }}>
                Участь у марафоні верстки. Адаптивні лендінги з використанням Flexbox та Grid.
              </Typography>
              <Button variant="outlined" size="small" href="#">Дивитись на GitHub</Button>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card elevation={3} sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" color="secondary">JavaScript</Typography>
              <Typography variant="body2" sx={{ mb: 2, mt: 1 }}>
                Проєкти з курсу "JavaScript Beginner" (Mate Academy). Робота з DOM, логікою та базовими алгоритмами.
              </Typography>
              <Button variant="outlined" size="small" href="#">Дивитись на GitHub</Button>
            </CardContent>
          </Card>
        </Grid>

      </Grid>
    </Container>
  );
}