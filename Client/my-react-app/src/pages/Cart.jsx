import { Box, Typography, Stack, IconButton, Button } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { items, updateQty, remove, clear, total } = useCart();

  if (items.length === 0) {
    return (
      <Box sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h5">Your cart is empty</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 4, maxWidth: 800, mx: 'auto' }}>
      <Typography variant="h4" sx={{ mb: 3 }}>My Cart</Typography>
        <Button fullWidth variant="contained" sx={{ mt: 2 }} onClick={clear}>Clear Cart</Button>
      <Stack spacing={2}>
        {items.map(i => (
          <Box
            key={i.product._id}
            sx={{ display: 'flex', alignItems: 'center', p: 1.5, border: '1px solid #eee', borderRadius: 2, gap: 2 }}
          >
            {/* תמונה קטנה */}
            <img
              src={i.product.imageUrl ? `http://localhost:5001${i.product.imageUrl}` : '/images/default.jpg'}
              alt={i.product.title}
              width={60}
              height={60}
              style={{ objectFit: 'contain', borderRadius: 4 }}
            />

            <Box sx={{ flexGrow: 1 }}>
              <Typography>{i.product.title}</Typography>
              <Typography variant="body2">Price: ₪{i.product.price * i.qty}</Typography>
            </Box>

            {/* כפתורי פלוס/מינוס */}
            <Stack direction="row" alignItems="center">
              <IconButton size="small" onClick={() => updateQty(i.product._id, i.qty - 1)}>
                <RemoveIcon fontSize="small" />
              </IconButton>
              <Typography>{i.qty}</Typography>
              <IconButton size="small" onClick={() => updateQty(i.product._id, i.qty + 1)}>
                <AddIcon fontSize="small" />
              </IconButton>
            </Stack>

            <Button size="small" color="error" onClick={() => remove(i.product._id)}>X</Button>
          </Box>
        ))}
      </Stack>

      <Typography variant="h6" sx={{ mt: 3 }}>Total: ₪{total}</Typography>
      <Button fullWidth variant="contained" sx={{ mt: 2 }} >For payment</Button>
    </Box>
  );
}
