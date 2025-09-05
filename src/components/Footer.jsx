import logo from '../assets/navbar-logoo.png';
import facebookIcon from '../assets/facebook_icon.png';
import twitterIcon from '../assets/twitter_icon.png';
import linkedinIcon from '../assets/linkedin_icon.png';
import { Box, Typography, Grid, IconButton, Divider } from '@mui/material';

const Footer = () => {
  return (
    <Box component="footer" sx={{ bgcolor: 'primary.main', color: 'white', pt: 4, pb: 1 }}>
      <Grid container spacing={2} justifyContent="center" alignItems="center" sx={{ px: { xs: 2, md: 8 } }}>
        <Grid item xs={12} md={3} display="flex" flexDirection="column" alignItems="center">
          <img src={logo} alt="KitchenCraft Logo" style={{ width: 60, height: 'auto', marginBottom: 8 }} />
          <Typography variant="h6" fontWeight={700} sx={{ letterSpacing: 1, color: 'white', mb: 1 }}>
            Food Recipe
          </Typography>
          <Box display="flex" gap={1} mb={1}>
            <IconButton href="#" target="_blank" rel="noopener noreferrer" sx={{ color: 'white', p: 0.5 }}>
              <img src={facebookIcon} alt="Facebook" style={{ width: 24, height: 24 }} />
            </IconButton>
            <IconButton href="#" target="_blank" rel="noopener noreferrer" sx={{ color: 'white', p: 0.5 }}>
              <img src={twitterIcon} alt="Twitter" style={{ width: 24, height: 24 }} />
            </IconButton>
            <IconButton href="#" target="_blank" rel="noopener noreferrer" sx={{ color: 'white', p: 0.5 }}>
              <img src={linkedinIcon} alt="LinkedIn" style={{ width: 24, height: 24 }} />
            </IconButton>
          </Box>
        </Grid>
        <Grid item xs={12} md={3} display="flex" flexDirection="column" alignItems={{ xs: 'center', md: 'flex-start' }}>
          <Typography variant="subtitle1" fontWeight={600} mb={0.5}>Company</Typography>
          <Typography variant="body2" sx={{ mb: 0.2 }}>Home</Typography>
          <Typography variant="body2" sx={{ mb: 0.2 }}>About KitchenCraft</Typography>
          <Typography variant="body2">Terms & Privacy</Typography>
        </Grid>
        <Grid item xs={12} md={3} display="flex" flexDirection="column" alignItems={{ xs: 'center', md: 'flex-start' }}>
          <Typography variant="subtitle1" fontWeight={600} mb={0.5}>Contact</Typography>
          <Typography variant="body2" sx={{ mb: 0.2 }}>+91-98765-43210</Typography>
          <Typography variant="body2">support@kitchencraft.com</Typography>
        </Grid>
      </Grid>
      <Divider sx={{ bgcolor: 'white', my: 2, opacity: 0.15 }} />
      <Typography variant="caption" align="center" display="block" sx={{ opacity: 0.7, fontSize: 13 }}>
        © {new Date().getFullYear()} KitchenCraft. All rights reserved. | Developed by Yash Mule
      </Typography>
    </Box>
  );
};

export default Footer;

