import { useEffect, useState } from 'react';
import { Container, Typography, TextField, Stack, Card, CardContent } from '@mui/material';
import api from '../api/axios';
import useDebounce from '../hooks/useDebounce'; 
import { useAuth } from '../context/AuthContext';

export default function Classes() {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [q, setQ] = useState('');
  const [loading, setLoading] = useState(false);

  const debouncedQ = useDebounce(q, 500);

  useEffect(() => {
    if (!user) return;
    (async () => {
      setLoading(true);
      try {
        const { data } = await api.get('/classes/all', { params: { q: debouncedQ } });
        setItems(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error('Failed to fetch classes:', err);
        setItems([]);
      } finally {
        setLoading(false);
      }
    })();
  }, [debouncedQ, user]);

  if (!user) {
    return (
      <Container sx={{ textAlign: 'center', mt: 10 }}>
        <Typography variant="h5">
          Please log in to view the swimming classes.
        </Typography>
      </Container>
    );
  }

  const filtered = items.filter(
    c =>
      c.name.toLowerCase().includes(q.toLowerCase()) ||
      c.coach.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <Container>
      <Typography variant="h4" sx={{ mb: 2 }}>
        Swimming classes
      </Typography>

      <TextField
        fullWidth
        placeholder="Search classes..."
        value={q}
        onChange={(e) => setQ(e.target.value)}
        sx={{ mb: 2 }}
      />

      {loading ? (
        <Typography>Loading classes...</Typography>
      ) : filtered.length === 0 ? (
        <Typography>No classes found.</Typography>
      ) : (
        <Stack spacing={1}>
          {filtered.map(c => (
            <Card key={c.id} className="card-hover">
              <CardContent>
                <Typography variant="h6">{c.name}</Typography>
                <Typography variant="body2">Coach: {c.coach}</Typography>
              </CardContent>
            </Card>
          ))}
        </Stack>
      )}
    </Container>
  );
}
