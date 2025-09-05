import React, { useEffect, useState } from 'react';
import { RecipeList } from '../components/RecipeCard';
import recipeService from '../services/recipeService';
import MessageService from '../services/MessageService';
import { Card, CardContent, Typography, Box, CircularProgress } from '@mui/material';

const ProfilePage = () => {
  const [user, setUser] = useState(null);
  const [userRecipes, setUserRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMssage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem('usrname');
    setUser(storedUser);
    fetchRecipes(storedUser);
  }, []);

  const fetchRecipes = async (storedUser) => {
    try {
      const response = await recipeService.getRecipesByUserName(storedUser);
      const recipidata = response.data;
      if (recipidata.length > 0) {
        recipidata.reverse();
        setUserRecipes(recipidata);
        setMssage('Recipes found');
        setMessageType('success');
        setOpen(true);
      } else {
        setMssage('No recipes found');
        setMessageType('error');
        setOpen(true);
      }
    } catch (error) {
      setMssage('Error fetching recipes');
      setMessageType('error');
      setOpen(true);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return (
    <Box minHeight="60vh" display="flex" alignItems="center" justifyContent="center">
      <CircularProgress color="primary" />
    </Box>
  );

  if (!user) return <Typography align="center">No user found</Typography>;

  return (
    <Box minHeight="80vh" display="flex" flexDirection="column" alignItems="center" justifyContent="flex-start" bgcolor="background.default" px={{ xs: 1, sm: 2, md: 4 }} py={4}>
      <MessageService
        message={message}
        type={messageType}
        open={open}
        handleClose={() => setOpen(false)}
      />
      <Card sx={{ width: '100%', maxWidth: 600, mb: 4, borderRadius: 4, boxShadow: 8 }}>
        <CardContent>
          <Typography variant="h5" color="primary" fontWeight={700} align="center" mb={1}>
            {user}&apos;s Profile
          </Typography>
          <Typography variant="subtitle1" color="text.secondary" align="center">
            Recipes added by {user}
          </Typography>
        </CardContent>
      </Card>
      <Box width="100%">
        <RecipeList recipes={userRecipes} type="user" />
      </Box>
    </Box>
  );
};

export default ProfilePage;
