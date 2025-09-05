import { useEffect, useState } from 'react';
import { RecipeList } from '../components/RecipeCard';
import recipeService from '../services/recipeService';
import { Box, Typography, CircularProgress } from '@mui/material';


const Home = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const response = await recipeService.getAllRecipes();
        const recipedata = response.data;
        recipedata?.reverse();
        setRecipes(recipedata);
      } catch (error) {
        console.error('Error fetching recipes:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchRecipes();
  }, []);

  if (loading) return (
    <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
      <CircularProgress color="primary" />
    </Box>
  );

  if (!Array.isArray(recipes)) return <Typography align="center">No recipes available</Typography>;

  return (
    <Box>
      
      <RecipeList recipes={recipes} type="common" />
    </Box>
  );
};

export default Home;

