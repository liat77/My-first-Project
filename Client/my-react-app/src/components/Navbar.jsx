import { AppBar, Toolbar, Tooltip,IconButton, Box, Button, Avatar, Badge } from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import HomeIcon from '@mui/icons-material/Home';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useRef, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { items } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const searchRef = useRef();
  const [scope, setScope] = useState('shop');

  const onSearch = (e) => {
    e.preventDefault();
    const q = searchRef.current?.value || '';
    const url = new URLSearchParams(Object.fromEntries(new URLSearchParams(location.search)));
    url.set('q', q);
    navigate(`/${scope}?${url.toString()}`);
  };
  const isHomePage = location.pathname === '/';
  return (
    <AppBar position="sticky" sx={{ mb: isHomePage ? 0 : 3, 
        boxShadow: isHomePage ? 'none' : undefined,
         }}>
      <Toolbar sx={{ display: 'flex', gap: 2 }}>
        <IconButton component={Link} to="/" color="inherit">
          <HomeIcon />
        </IconButton>
        <Button color="inherit" variant="outlined" component={Link} to="/pool">Our pool</Button>
        <Button color="inherit" variant="outlined" component={Link} to="/classes">Classes</Button>
        <Button color="inherit" variant="outlined" component={Link} to="/shop">Shop</Button>

        <Box sx={{ flexGrow: 1 }} />

        <IconButton component={Link} to="/cart" color="inherit" aria-label="cart">
          <Badge badgeContent={items.length} color="error">
            <ShoppingCartIcon />
          </Badge>
        </IconButton>

        {user ? (
          <>
            <Tooltip title={user.name}>
            <IconButton sx={{ p: 0 }}>
            <Avatar sx={{ bgcolor:'aquamarine' }}>{user.name.charAt(0).toUpperCase()}</Avatar>
            </IconButton>
            </Tooltip>
            
            <Button color="inherit" variant="outlined" onClick={logout}>Log out</Button>
            {user.role === 'admin' && (
              <Button color="inherit" variant="outlined" component={Link} to="/admin/products/new">New Product</Button>
            )}
          </>
        ) : (
          <>
            <Button color="inherit" variant="outlined" component={Link} to="/login">Log in</Button>
            <Button color="inherit" variant="outlined" component={Link} to="/register">Register</Button>
            
          </>
          
        )}
        
      </Toolbar>
    </AppBar>
  );
}
