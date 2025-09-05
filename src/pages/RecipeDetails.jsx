import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { BASE_URL } from '../config/condif';
import { Card, CardContent, Typography, Box, Grid, CircularProgress } from '@mui/material';

const RecipeDetails = () => {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const response = await axios.get(`${BASE_URL}/api/recipe/${id}`);
        setRecipe(response.data);
      } catch (error) {
        setRecipe(undefined);
      }
    };
    fetchRecipe();
  }, [id]);

  if (recipe === null) return (
    <Box minHeight="60vh" display="flex" alignItems="center" justifyContent="center">
      <CircularProgress color="primary" />
    </Box>
  );
  if (recipe === undefined) return <Typography align="center" color="error">Failed to load recipe details.</Typography>;

  return (
    <Box minHeight="80vh" display="flex" alignItems="center" justifyContent="center" bgcolor="background.default" px={{ xs: 1, sm: 2, md: 4 }} py={4}>
      <Card sx={{ maxWidth: 600, width: '100%', borderRadius: 4, boxShadow: 8 }}>
        <CardContent>
          <Typography variant="h4" color="primary" fontWeight={700} align="center" mb={2}>
            {recipe.title}
          </Typography>
          <Box display="flex" justifyContent="center" mb={2}>
            <img src={recipe.image} alt={recipe.title} style={{ width: '100%', maxWidth: 320, borderRadius: 12, objectFit: 'cover' }} />
          </Box>
          <Grid container spacing={2} mb={2}>
            <Grid item xs={6}>
              <Typography variant="subtitle1" color="text.secondary">Cuisine:</Typography>
              <Typography variant="body1">{recipe.cuisine}</Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="subtitle1" color="text.secondary">Difficulty:</Typography>
              <Typography variant="body1">{recipe.difficulty}</Typography>
            </Grid>
          </Grid>
          <Typography variant="h6" color="primary" mt={2}>Ingredients</Typography>
          <ul style={{ margin: 0, paddingLeft: 20 }}>
            {Array.isArray(recipe.ingredients)
              ? recipe.ingredients.map((ingredient, index) => (
                  <li key={index}>
                    <Typography variant="body2">{ingredient}</Typography>
                  </li>
                ))
              : <li><Typography variant="body2">{recipe.ingredients}</Typography></li>}
          </ul>
          <Typography variant="h6" color="primary" mt={2}>Steps</Typography>
          <ol style={{ margin: 0, paddingLeft: 20 }}>
            {Array.isArray(recipe.steps)
              ? recipe.steps.map((step, index) => (
                  <li key={index}>
                    <Typography variant="body2">{step}</Typography>
                  </li>
                ))
              : <li><Typography variant="body2">{recipe.steps}</Typography></li>}
          </ol>
        </CardContent>
      </Card>
    </Box>
  );
};

export default RecipeDetails;
