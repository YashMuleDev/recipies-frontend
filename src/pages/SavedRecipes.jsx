import React, { useEffect, useState } from 'react';
import recipeService from '../services/recipeService';
import { RecipeList } from '../components/RecipeCard';
import { Box, Typography, CircularProgress } from '@mui/material';

const SavedRecipes = () => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchFavorites = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        setError('Please log in to view saved recipes.');
        setLoading(false);
        return;
      }
      try {
        const res = await recipeService.getFavorites(token);
        setFavorites(res.data.favorites || []);
      } catch (e) {
        setError('Failed to fetch saved recipes.');
      } finally {
        setLoading(false);
      }
    };
    fetchFavorites();
  }, []);

  if (loading) return (
    <Box minHeight="60vh" display="flex" alignItems="center" justifyContent="center">
      <CircularProgress color="primary" />
    </Box>
  );
  if (error) return <Typography align="center" color="error">{error}</Typography>;
  if (!favorites.length) return <Typography align="center">No saved recipes yet.</Typography>;

  return (
    <Box minHeight="80vh" px={{ xs: 1, sm: 2, md: 4 }} py={4}>
      <Typography variant="h4" color="primary" fontWeight={700} align="center" mb={4}>
        Saved Recipes
      </Typography>
      <RecipeList recipes={favorites} type="common" />
    </Box>
  );
};

export default SavedRecipes; 