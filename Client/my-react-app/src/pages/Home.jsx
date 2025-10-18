import { Typography, Box } from '@mui/material';

export default function Home() {
  return (
    <Box sx={{ position: 'relative', width: '100%', height: '100vh', overflow: 'hidden' }}>
      
      <Box
        component="img"
        src="/images/pool picture.jpg"
        alt="Swimming Pool"
        sx={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transition: 'transform 0.6s ease',
          '&:hover': {
            transform: 'scale(1.05)',
           
          },
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          color: '#fff',
          textAlign: 'center',
          textShadow: '2px 2px 8px rgba(0,0,0,0.7)',
        }}
      >
        <Typography variant="h1" sx={{ mb: 2 }}>
          Welcome to Elad Pool
        </Typography>
        <Typography variant="h5">
          Olympic pool, separated for women and men every day of the week.
        </Typography>
      </Box>
    </Box>
  );
}
