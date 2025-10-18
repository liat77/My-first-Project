import { Card, CardActionArea, CardContent, CardMedia, Typography, IconButton, Box } from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { add } = useCart();

  return (
    <Card className="card-hover" sx={{ position: 'relative', height: '100%' }}>
      <CardActionArea>
        <CardMedia
          component="img"
          sx={{ height: 120, width: '100%', objectFit: 'contain' }}
          image={product.imageUrl ? `http://localhost:5001${product.imageUrl}` : '/images/default.jpg'}
          alt={product.title}
        />
        <CardContent sx={{ pb: 6 }}> 
          <Typography variant="h6">{product.title}</Typography>
          <Typography variant="body2" color="text.secondary">₪{product.price}</Typography>
        </CardContent>
      </CardActionArea>

      <Box sx={{ position: 'absolute', bottom: 8, right: 8 }}>
        <IconButton
          onClick={() => add(product, 1)}
           sx={{
    bgcolor: 'white',    
    color: '#00bcd4',     
    borderRadius: '50%',       
    width: 48,
    height: 48,
    boxShadow: 2,
    "&:hover": { bgcolor: '#f0f0f0' } 
  }}
        >
          <ShoppingCartIcon />
        </IconButton>
      </Box>
    </Card>
  );
}
