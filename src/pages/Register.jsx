import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import MessageService from '../services/MessageService';
import { BASE_URL } from '../config/condif';
import { Card, CardContent, CardActions, TextField, Button, Typography, Box, Grid } from '@mui/material';

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [type, setType] = useState("");
  const [open, setOpen] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(`${BASE_URL}/api/auth/register`, formData);
      if(response.status === 200 || response.status === 201){
        setMessage("Registration successful! Redirecting...");
        setType("success");
        setOpen(true);
        setTimeout(() => navigate("/login"), 3000);
      }
    } catch (error) {
      if (error.response) {
        setMessage(error.response.data.message || "Registration failed");
      } else {
        setMessage("Registration failed. Please try again.");
      }
      setType("error");
      setOpen(true);
    }
  };

  return (
    <Box minHeight="80vh" display="flex" alignItems="center" justifyContent="center" bgcolor="background.default">
      <Card sx={{ maxWidth: 400, width: '100%', p: 2, borderRadius: 4, boxShadow: 8 }}>
        <CardContent>
          <Typography variant="h5" color="primary" fontWeight={700} align="center" mb={2}>
            Register
          </Typography>
          <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 1 }}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  label="Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  fullWidth
                  variant="outlined"
                  autoComplete="name"
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  label="Email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  fullWidth
                  variant="outlined"
                  autoComplete="email"
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  label="Password"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  fullWidth
                  variant="outlined"
                  autoComplete="new-password"
                />
              </Grid>
              <Grid item xs={12}>
                <Button type="submit" variant="contained" color="primary" fullWidth size="large" sx={{ fontWeight: 600, borderRadius: 2 }}>
                  Register
                </Button>
              </Grid>
            </Grid>
          </Box>
        </CardContent>
        <CardActions sx={{ justifyContent: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            Already have an account? <Button href="/login" size="small" color="secondary">Login</Button>
          </Typography>
        </CardActions>
        <MessageService
          message={message}
          type={type}
          open={open}
          handleClose={handleClose}
        />
      </Card>
    </Box>
  );
};

export default Register;

