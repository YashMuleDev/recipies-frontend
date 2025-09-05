import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import MessageService from "../services/MessageService";
import { BASE_URL } from '../config/condif';
import { Card, CardContent, CardMedia, Typography, Button, Grid, Box, Stack, IconButton, Tooltip } from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import recipeService from '../services/recipeService';

const RecipeCard = ({ recipe, type }) => {
  const [recipeType] = useState(type);
  const navigate = useNavigate();
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    // Check if this recipe is in user's favorites
    const fetchFavorites = async () => {
      const token = localStorage.getItem('token');
      if (!token) return;
      try {
        const res = await recipeService.getFavorites(token);
        if (res.data.favorites.some(fav => fav._id === recipe._id)) {
          setIsFavorite(true);
        } else {
          setIsFavorite(false);
        }
      } catch (e) {}
    };
    fetchFavorites();
    // eslint-disable-next-line
  }, [recipe._id]);

  const handleCloseSnackbar = () => {
    setOpenSnackbar(false);
  };

  const handleViewRecipe = () => {
    navigate(`/recipe/${recipe._id}`);
  };

  const handleUpdateRecipe = () => {
    navigate(`/update/${recipe._id}`, { state: { recipe } });
  };

  const handleDeleteRecipe = async () => {
    const confirmation = window.confirm(
      "Are you sure you want to delete this recipe?"
    );
    if (!confirmation) return;

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        setMessage("Authentication token is missing! Please log in again.");
        setMessageType("error");
        setOpenSnackbar(true);
        return;
      }

      const response = await axios.delete(
        `${BASE_URL}/api/recipe/delete/${recipe._id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage(response.data.message || "Recipe deleted successfully!");
      setMessageType("success");
      setOpenSnackbar(true);

      setTimeout(() => {
        navigate("/");
      }, 1000);
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "An error occurred while deleting the recipe.";
      console.error("Error deleting recipe:", errorMessage);
      setMessage(errorMessage);
      setMessageType("error");
      setOpenSnackbar(true);
    }
  };

  const handleToggleFavorite = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      setMessage('Please log in to save recipes.');
      setMessageType('error');
      setOpenSnackbar(true);
      return;
    }
    try {
      if (isFavorite) {
        await recipeService.removeFavorite(recipe._id, token);
        setIsFavorite(false);
        setMessage('Removed from favorites');
        setMessageType('success');
      } else {
        await recipeService.addFavorite(recipe._id, token);
        setIsFavorite(true);
        setMessage('Added to favorites');
        setMessageType('success');
      }
      setOpenSnackbar(true);
    } catch (e) {
      setMessage('Error updating favorites');
      setMessageType('error');
      setOpenSnackbar(true);
    }
  };

  return (
    <Card sx={{ maxWidth: 345, m: 2, borderRadius: 4, boxShadow: 6, transition: 'transform 0.2s', '&:hover': { transform: 'scale(1.03)', boxShadow: 12 } }}>
      <CardMedia
        component="img"
        height="180"
        image={recipe.image}
        alt={recipe.title}
        sx={{ objectFit: 'cover', borderTopLeftRadius: 16, borderTopRightRadius: 16 }}
      />
      <CardContent>
        <Box display="flex" alignItems="center" justifyContent="space-between" mb={1}>
          <Typography gutterBottom variant="h6" component="div" color="primary.main">
            {recipe.title}
          </Typography>
          <Tooltip title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}>
            <IconButton onClick={handleToggleFavorite} color={isFavorite ? 'error' : 'default'}>
              {isFavorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
            </IconButton>
          </Tooltip>
        </Box>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          {recipe.cuisine} | {recipe.difficulty}
        </Typography>
        <Stack direction="row" spacing={2}>
          <Button variant="contained" color="primary" onClick={handleViewRecipe} sx={{ flex: 1 }}>
            View Recipe
          </Button>
          {recipeType === "user" && (
            <>
              <Button variant="outlined" color="secondary" onClick={handleUpdateRecipe} sx={{ flex: 1 }}>
                Update
              </Button>
              <Button variant="outlined" color="error" onClick={handleDeleteRecipe} sx={{ flex: 1 }}>
                Delete
              </Button>
            </>
          )}
        </Stack>
        <MessageService
          message={message}
          type={messageType}
          open={openSnackbar}
          handleClose={handleCloseSnackbar}
        />
      </CardContent>
    </Card>
  );
};

const RecipeList = ({ recipes, type }) => {
  const [recipeList, setRecipeList] = useState(recipes);

  const handleDelete = (deletedId) => {
    setRecipeList(recipeList.filter((recipe) => recipe._id !== deletedId));
  };

  return (
    <Box sx={{ flexGrow: 1, px: { xs: 1, sm: 2, md: 4 }, py: 4 }}>
      <Grid container spacing={4} justifyContent="center">
        {recipeList.map((recipe) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={recipe._id}>
            <RecipeCard
              recipe={recipe}
              type={type}
              onDelete={handleDelete}
            />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default RecipeCard;
export { RecipeList };
