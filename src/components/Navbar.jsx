import logo from '../assets/navbar-logoo.png';
import { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { AppBar, Toolbar, Typography, Button, Menu, MenuItem, IconButton, Box, useMediaQuery, Switch, Tooltip } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { useTheme } from '@mui/material/styles';
import { ThemeModeContext } from '../main';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const [profileMenuAnchor, setProfileMenuAnchor] = useState(null);
  const [mobileMenuAnchor, setMobileMenuAnchor] = useState(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { toggleTheme, mode } = useContext(ThemeModeContext);

  const handleProfileMenuOpen = (event) => {
    setProfileMenuAnchor(event.currentTarget);
  };

  const handleProfileMenuClose = () => {
    setProfileMenuAnchor(null);
  };

  const handleMobileMenuOpen = (event) => {
    setMobileMenuAnchor(event.currentTarget);
  };

  const handleMobileMenuClose = () => {
    setMobileMenuAnchor(null);
  };

  const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'Add Recipe', to: '/add-recipe' },
    ...(user ? [{ label: 'Saved Recipes', to: '/saved' }] : []),
  ];

  return (
    <AppBar position="sticky" color="primary" elevation={4} sx={{ borderRadius: 0, mb: 2 }}>
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between', px: { xs: 1, sm: 2, md: 4 } }}>
        {/* Logo and Title */}
        <Box display="flex" alignItems="center" gap={1}>
          <Link to="/">
            <img src={logo} alt="Food Recipe Logo" style={{ width: 40, height: 40, borderRadius: '50%' }} />
          </Link>
          <Link to="/" style={{ textDecoration: 'none' }}>
            <Typography variant="h6" color="white" fontWeight={700} sx={{ letterSpacing: 1 }}>
              Food Recipe
            </Typography>
          </Link>
        </Box>

        {/* Desktop Navigation */}
        {!isMobile && (
          <Box display="flex" alignItems="center" gap={2}>
            {navLinks.map((link) => (
              <Button key={link.to} color="inherit" component={Link} to={link.to} sx={{ fontWeight: 600 }}>
                {link.label}
              </Button>
            ))}
            {!user ? (
              <>
                <Button color="inherit" component={Link} to="/login" sx={{ fontWeight: 600 }}>
                  Login
                </Button>
                <Button color="secondary" variant="contained" component={Link} to="/register" sx={{ fontWeight: 600, ml: 1 }}>
                  Register
                </Button>
              </>
            ) : (
              <>
                <Button
                  onClick={handleProfileMenuOpen}
                  color="secondary"
                  variant="contained"
                  sx={{ fontWeight: 600, ml: 1 }}
                >
                  Profile
                </Button>
                <Menu
                  anchorEl={profileMenuAnchor}
                  open={Boolean(profileMenuAnchor)}
                  onClose={handleProfileMenuClose}
                >
                  <MenuItem onClick={handleProfileMenuClose} component={Link} to="/manage-profile">
                    Manage Profile
                  </MenuItem>
                  <MenuItem onClick={handleProfileMenuClose} component={Link} to="/change-password">
                    Change Password
                  </MenuItem>
                  <MenuItem
                    onClick={() => {
                      logout();
                      handleProfileMenuClose();
                    }}
                  >
                    Logout
                  </MenuItem>
                </Menu>
              </>
            )}
            {/* Dark mode toggle */}
            <Tooltip title={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
              <IconButton color="inherit" onClick={toggleTheme} sx={{ ml: 2 }}>
                {mode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
              </IconButton>
            </Tooltip>
          </Box>
        )}

        {/* Mobile Navigation */}
        {isMobile && (
          <>
            <IconButton color="inherit" onClick={handleMobileMenuOpen}>
              <MenuIcon />
            </IconButton>
            <Menu
              anchorEl={mobileMenuAnchor}
              open={Boolean(mobileMenuAnchor)}
              onClose={handleMobileMenuClose}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
              transformOrigin={{ vertical: 'top', horizontal: 'right' }}
            >
              {navLinks.map((link) => (
                <MenuItem key={link.to} onClick={handleMobileMenuClose} component={Link} to={link.to}>
                  {link.label}
                </MenuItem>
              ))}
              {!user ? (
                <>
                  <MenuItem onClick={handleMobileMenuClose} component={Link} to="/login">
                    Login
                  </MenuItem>
                  <MenuItem onClick={handleMobileMenuClose} component={Link} to="/register">
                    Register
                  </MenuItem>
                </>
              ) : (
                <>
                  <MenuItem onClick={handleMobileMenuClose} component={Link} to="/manage-profile">
                    Manage Profile
                  </MenuItem>
                  <MenuItem onClick={handleMobileMenuClose} component={Link} to="/change-password">
                    Change Password
                  </MenuItem>
                  <MenuItem
                    onClick={() => {
                      logout();
                      handleMobileMenuClose();
                    }}
                  >
                    Logout
                  </MenuItem>
                </>
              )}
              <MenuItem>
                <Box display="flex" alignItems="center" gap={1}>
                  <Switch checked={mode === 'dark'} onChange={toggleTheme} color="default" />
                  <Typography variant="body2">{mode === 'dark' ? 'Dark' : 'Light'} Mode</Typography>
                </Box>
              </MenuItem>
            </Menu>
          </>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Navbar; 







