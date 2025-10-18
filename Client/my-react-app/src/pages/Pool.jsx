import { Container, Typography, Grid, Card, CardContent, Table, TableHead, TableRow, TableCell, TableBody, Paper } from '@mui/material';

export default function Pool() {
  const days = ["" , "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  const schedule = {
    "": ["6:00-8:00", "9:00-13:00", "14:00-17:00", "20:00-23:30"],
    Sunday: ["man", "woman", "man", "woman"],
    Monday: ["woman", "man", "woman", "man"],
    Tuesday: ["man", "woman", "man", "woman"],
    Wednesday: ["woman", "man", "woman", "man"],
    Thursday: ["man", "woman", "man", "woman"],
    Friday: ["woman", "man", "woman", "-"],
    Saturday: ["-", "-", "-", "woman"],
  };

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Typography
        variant="h3"
        sx={{ mb: 4, textAlign: 'center', fontWeight: 'bold' }}
      >
        Our Pool
      </Typography>

      <Paper sx={{ mb: 5, overflowX: "auto"}}>
        <Table>
          <TableHead>
            <TableRow>
              {days.map((day, idx) => (
                <TableCell 
                  key={idx} 
                  align="center" 
                  sx={{ 
                    fontWeight: "bold", 
                    fontSize: "1.3rem", 
                    background: "#f0f0f0",
                    p: 2 
                  }}
                >
                  {day}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {[0, 1, 2, 3].map((rowIdx) => (
              <TableRow key={rowIdx}>
                {days.map((day, idx) => (
                  <TableCell 
                    key={idx} 
                    align="center" 
                    sx={{ fontSize: "1rem", p: 2 }}
                  >
                    {schedule[day][rowIdx]}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>

      <Grid container spacing={2} justifyContent="center">
        {[
          { t: 'Olympic pool', d: '8 heated lanes all year round.' },
          { t: 'Sauna and gym', d: 'Free access for subscribers.' },
          { t: 'Swimming lessons', d: 'For all levels and all ages.' },
          { t: 'Kids pool', d: 'Safe shallow pool for toddlers and children.' },
          { t: 'Aqua fitness classes', d: 'Fun group workouts inside the water.' },
          { t: 'Jacuzzi & spa', d: 'Relaxation area with hot tub and massage jets.' },
          { t: 'Healthy cafeteria', d: 'Fresh juices, snacks and post-workout meals.' },
          { t: 'Swim gear shop', d: 'Professional equipment, swimsuits and accessories.' }
        ].map((f, idx) => (
          <Grid key={idx} item xs={12} sm={6} md={3}>
            <Card
              sx={{
                height: 140, 
                borderRadius: '12px',
                boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
                transition: 'transform 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-4px) scale(1.05)',
               },
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center', 
          p: 2, 
        }}
      >
              <CardContent sx={{ textAlign: 'center', p: 1 }}>
                <Typography
                  variant="subtitle2"
                  sx={{ mb: 0.5, fontWeight: 'bold' , fontSize: '1.2rem'}}
                >
                  {f.t}
                </Typography>
                <Typography variant="caption">{f.d}
                  
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}




