import { useEffect, useMemo, useState } from 'react';
import { Container,Typography, Grid, Pagination, Chip, Stack } from '@mui/material';
import { useSearchParams } from 'react-router-dom';
import api from '../api/axios';
import ProductCard from '../components/ProductCard';
import useDebounce from '../hooks/useDebounce';

export default function Shop() {
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [pageSize] = useState(12);
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Number(searchParams.get('page') || 1);
  const q = searchParams.get('q') || '';
  const debouncedQ = useDebounce(q, 350);

  useEffect(() => {
    (async () => {
      const { data } = await api.get('/products', { params: { q: debouncedQ, page, pageSize } });
      setItems(data.items);
      setTotal(data.total);
    })();
  }, [debouncedQ, page, pageSize]);

  const totalPages = useMemo(() => Math.ceil(total / pageSize), [total, pageSize]);


  const visible = items.filter(p => p.title.toLowerCase().includes((q||'').toLowerCase()));

  return (
    <Container>
      <Typography
        variant="h3"
        sx={{ mb: 4, textAlign: 'center', fontWeight: 'bold' }}
      >
        Our Products
      </Typography>
    <Stack direction="row" spacing={1} sx={{ mb: 2, flexWrap: 'wrap' }} />

    <Grid container spacing={2}>
      {visible.map(product => (
        <Grid key={product._id} item xs={12} sm={6} md={4} lg={3}>
          <ProductCard product={product} />
        </Grid>
      ))}
    </Grid>

    {totalPages > 1 && (
      <Pagination
        sx={{ my: 3 }}
        count={totalPages}
        page={page}
        onChange={(_, p) => setSearchParams({ q, page: String(p) })}
      />
    )}
  </Container>
  );
}




