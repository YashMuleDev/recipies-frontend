import React, { useState } from 'react';
import { TextField, Button, Snackbar, Alert, Card, CardContent, Typography, Box, Grid } from '@mui/material';
import { BASE_URL } from '../config/condif';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const ChangePassword = () => {
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarType, setSnackbarType] = useState('success');
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const navigate = useNavigate();

  const chnagePassword = async (password, newpassword) => {
    try {
      const authToken = localStorage.getItem('token');
      const usrname = localStorage.getItem('usrname');
      await axios.post(
        `${BASE_URL}/api/auth/changepassword`,
        {
          password,
          newPassword,
          usrname
        },
        {
          headers: {
            Authorization: `Bearer ${authToken}`,
          },
        }
      );
      navigate("/");
    } catch (error) {
      throw error;
    }
  };

  const handleChangePassword = async () => {
    if (newPassword.length < 6) {
      setSnackbarMessage('New password must be at least 6 characters long.');
      setSnackbarType('error');
      setOpenSnackbar(true);
      return;
    }
    if (newPassword !== confirmNewPassword) {
      setSnackbarMessage('Passwords do not match.');
      setSnackbarType('error');
      setOpenSnackbar(true);
      return;
    }
    try {
      await chnagePassword(oldPassword, newPassword);
      setSnackbarMessage('Password changed successfully!');
      setSnackbarType('success');
    } catch (error) {
      setSnackbarMessage('Failed to change password. Please try again.');
      setSnackbarType('error');
    } finally {
      setOpenSnackbar(true);
    }
  };

  const handleCloseSnackbar = () => {
    setOpenSnackbar(false);
  };

  return (
    <Box minHeight="80vh" display="flex" alignItems="center" justifyContent="center" bgcolor="background.default">
      <Card sx={{ maxWidth: 400, width: '100%', p: 2, borderRadius: 4, boxShadow: 8 }}>
        <CardContent>
          <Typography variant="h5" color="primary" fontWeight={700} align="center" mb={2}>
            Change Password
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                label="Old Password"
                type="password"
                fullWidth
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
                required
                variant="outlined"
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                label="New Password"
                type="password"
                fullWidth
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                variant="outlined"
                error={newPassword.length > 0 && newPassword.length < 6}
                helperText={newPassword.length > 0 && newPassword.length < 6 ? 'Password must be at least 6 characters long' : ''}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                label="Confirm New Password"
                type="password"
                fullWidth
                value={confirmNewPassword}
                onChange={(e) => setConfirmNewPassword(e.target.value)}
                required
                variant="outlined"
                error={confirmNewPassword !== '' && confirmNewPassword !== newPassword}
                helperText={confirmNewPassword !== '' && confirmNewPassword !== newPassword ? 'Passwords do not match' : ''}
              />
            </Grid>
            <Grid item xs={12}>
              <Button
                fullWidth
                variant="contained"
                color="primary"
                onClick={handleChangePassword}
                size="large"
                sx={{ fontWeight: 600, borderRadius: 2 }}
              >
                Change Password
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
      <Snackbar
        open={openSnackbar}
        autoHideDuration={5000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbarType}
          sx={{ width: '100%' }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default ChangePassword;
