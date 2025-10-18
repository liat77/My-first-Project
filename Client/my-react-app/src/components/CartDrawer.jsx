import { Drawer, Box, Typography, IconButton, Stack, Button } from '@mui/material'; 
import CloseIcon from '@mui/icons-material/Close';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import { useCart } from '../context/CartContext';

export default function CartDrawer({ open, onClose }) {
  const { items, remove, total, clear, updateQty } = useCart();

  console.log("Cart items:", items);

  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Box sx={{ width: 360, p: 2 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography variant="h6">My cart</Typography>
          <IconButton onClick={onClose}><CloseIcon /></IconButton>
        </Stack>

        {items.length === 0 ? (
          <Typography sx={{ my: 3, textAlign: 'center', color: 'gray' }}>
            The us empty
          </Typography>
        ) : (
          <>
            <Stack spacing={1} sx={{ my: 2 }}>
              {items.map(i => (
                <Box
                  key={i.product._id || i.product.id}
                  sx={{ p: 1.5, border: '1px solid #eee', borderRadius: 2, display: 'flex', alignItems: 'center', gap: 1 }}
                >
                  <img
                    src={i.product.imageUrl ? `http://localhost:5001${i.product.imageUrl}` : '/images/default.jpg'}
                    alt={i.product.title}
                    width={40}
                    height={40}
                    style={{ objectFit: 'contain', borderRadius: 4 }}
                  />

                  <Box sx={{ flexGrow: 1 }}>
                    <Typography>{i.product.title}</Typography>
                    <Typography variant="body2">
                      Price: ₪{i.product.price * i.qty}
                    </Typography>
                  </Box>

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

            <Typography variant="subtitle1">Sum: ₪{total}</Typography>
            <Button fullWidth variant="contained" sx={{ mt: 2 }} onClick={clear}>Clear cart</Button>
          </>
        )}
      </Box>
    </Drawer>
  );
}
