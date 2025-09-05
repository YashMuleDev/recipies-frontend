import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import MessageService from '../services/MessageService';
import { Card, CardContent, CardActions, TextField, Button, Typography, Box, Grid } from '@mui/material';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const [open, setOpen] = useState(false);
  const { login } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      setMessage('Login successful!');
      setMessageType('success');
    } catch (error) {
      setMessage(error.response?.data?.message || 'Login failed. Please try again.');
      setMessageType('error');
    } finally {
      setOpen(true);
      setTimeout(() => {
        setOpen(false);
      }, 5000);
    }
  };

  return (
    <Box minHeight="80vh" display="flex" alignItems="center" justifyContent="center" bgcolor="background.default">
      <Card sx={{ maxWidth: 400, width: '100%', p: 2, borderRadius: 4, boxShadow: 8 }}>
        <CardContent>
          <Typography variant="h5" color="primary" fontWeight={700} align="center" mb={2}>
            Login
          </Typography>
          <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 1 }}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  label="Email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  fullWidth
                  variant="outlined"
                  autoComplete="email"
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  label="Password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  fullWidth
                  variant="outlined"
                  autoComplete="current-password"
                />
              </Grid>
              <Grid item xs={12}>
                <Button type="submit" variant="contained" color="primary" fullWidth size="large" sx={{ fontWeight: 600, borderRadius: 2 }}>
                  Login
                </Button>
              </Grid>
            </Grid>
          </Box>
        </CardContent>
        <CardActions sx={{ justifyContent: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            Don&apos;t have an account? <Button href="/register" size="small" color="secondary">Register</Button>
          </Typography>
        </CardActions>
        <MessageService
          message={message}
          type={messageType}
          open={open}
          handleClose={() => setOpen(false)}
        />
      </Card>
    </Box>
  );
};

export default Login;
