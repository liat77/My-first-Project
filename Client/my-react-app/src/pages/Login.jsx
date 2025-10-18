import { useForm } from 'react-hook-form';
import { Container, TextField, Button, Stack, Typography, Alert } from '@mui/material';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function Login() {
  const { register: reg, handleSubmit } = useForm();
  const { login } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState(null);

  const onSubmit = async (data) => {
    try {
      setError(null);
      await login(data.email, data.password);
      navigate('/');
    } catch (err) {
      console.error('Login failed:', err);
     
      if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else {
        setError('Login failed. Please check your email and password.');
      }
    }
  };

 return (
    <Container>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Stack spacing={2}>
          <Typography variant="h5">log in</Typography>

          {error && <Alert severity="error">{error}</Alert>}

          <TextField
            label="Email"
            {...reg('email', { required: 'Email is required' })}
          />
          <TextField
            type="password"
            label="Password"
            {...reg('password', { required: 'Password is required' })}
          /> 
          <Button type="submit" variant="contained" > Log in</Button>
          <p style={{textAlign: 'center',}}> Not registered yet? <a href="/register">Register here</a></p>
        </Stack>
      </form>
    </Container>
  );
}
