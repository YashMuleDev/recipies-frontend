import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  CircularProgress,
  Typography,
  Card,
  CardContent,
  Box,
  Grid
} from "@mui/material";
import { useParams, useNavigate } from "react-router-dom";
import MessageService from "../services/MessageService";
import { BASE_URL } from '../config/condif';

const UpdateRecipe = () => {
  const [formData, setFormData] = useState({
    title: "",
    image: "",
    ingredients: "",
    steps: "",
    cuisine: "",
    difficulty: "Easy",
  });
  const recipeId = useParams();
  const navigate = useNavigate();
  const [existingImage, setExistingImage] = useState("");
  const [loading, setLoading] = useState(true);
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarType, setSnackbarType] = useState("success");

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get(
          `${BASE_URL}/api/recipe/${recipeId.id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        const recipe = response.data;
        setFormData({
          title: recipe.title,
          ingredients: recipe.ingredients,
          steps: recipe.steps,
          cuisine: recipe.cuisine,
          difficulty: recipe.difficulty,
        });
        setExistingImage(recipe.image);
        setLoading(false);
      } catch (error) {
        setSnackbarMessage("Failed to fetch recipe details.");
        setSnackbarType("error");
        setOpenSnackbar(true);
      }
    };
    fetchRecipe();
  }, [recipeId]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prevData) => ({
        ...prevData,
        image: file,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let imageUrl = existingImage;
      if (formData.image && typeof formData.image !== 'string') {
        const formDataImage = new FormData();
        formDataImage.append("file", formData.image);
        formDataImage.append("upload_preset", "recipe-imgs");
        const cloudinaryResponse = await axios.post(
          "https://api.cloudinary.com/v1_1/druir5yzf/image/upload",
          formDataImage
        );
        imageUrl = cloudinaryResponse.data.secure_url;
      }
      const token = localStorage.getItem("token");
      const updatedRecipeData = {
        title: formData.title,
        image: imageUrl,
        ingredients: formData.ingredients,
        steps: formData.steps,
        cuisine: formData.cuisine,
        difficulty: formData.difficulty,
      };
      await axios.put(
        `${BASE_URL}/api/recipe/${recipeId.id}`,
        updatedRecipeData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setSnackbarMessage("Recipe updated successfully!");
      setSnackbarType("success");
      setOpenSnackbar(true);
      setTimeout(() => {
        navigate("/");
      }, 1000);
    } catch (error) {
      setSnackbarMessage("Failed to update recipe.");
      setSnackbarType("error");
      setOpenSnackbar(true);
    }
  };

  const handleCloseSnackbar = () => {
    setOpenSnackbar(false);
  };

  if (loading) return (
    <Box minHeight="60vh" display="flex" alignItems="center" justifyContent="center">
      <CircularProgress color="primary" />
    </Box>
  );

  return (
    <Box minHeight="80vh" display="flex" alignItems="center" justifyContent="center" bgcolor="background.default">
      <Card sx={{ maxWidth: 600, width: '100%', p: 2, borderRadius: 4, boxShadow: 8 }}>
        <CardContent>
          <Typography variant="h5" color="primary" fontWeight={700} align="center" mb={2}>
            Update Recipe
          </Typography>
          <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 1 }}>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Title"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  fullWidth
                  variant="outlined"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <Button
                  variant="outlined"
                  component="label"
                  fullWidth
                  sx={{ height: '56px' }}
                >
                  {formData.image && typeof formData.image !== 'string' ? formData.image.name : 'Upload New Image'}
                  <input
                    type="file"
                    name="image"
                    accept="image/*"
                    hidden
                    onChange={handleFileChange}
                  />
                </Button>
                {existingImage && (
                  <Box mt={2} display="flex" justifyContent="center">
                    <img
                      src={existingImage}
                      alt="Recipe"
                      style={{ width: "120px", borderRadius: 8 }}
                    />
                  </Box>
                )}
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Ingredients (comma-separated)"
                  name="ingredients"
                  value={formData.ingredients}
                  onChange={handleChange}
                  required
                  fullWidth
                  multiline
                  minRows={2}
                  variant="outlined"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Preparation Steps (comma-separated)"
                  name="steps"
                  value={formData.steps}
                  onChange={handleChange}
                  required
                  fullWidth
                  multiline
                  minRows={2}
                  variant="outlined"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Cuisine Type"
                  name="cuisine"
                  value={formData.cuisine}
                  onChange={handleChange}
                  required
                  fullWidth
                  variant="outlined"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth>
                  <InputLabel id="difficulty-label">Difficulty</InputLabel>
                  <Select
                    labelId="difficulty-label"
                    name="difficulty"
                    value={formData.difficulty}
                    label="Difficulty"
                    onChange={handleChange}
                  >
                    <MenuItem value="Easy">Easy</MenuItem>
                    <MenuItem value="Medium">Medium</MenuItem>
                    <MenuItem value="Hard">Hard</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <Button type="submit" variant="contained" color="primary" fullWidth size="large" sx={{ fontWeight: 600, borderRadius: 2 }}>
                  Update Recipe
                </Button>
              </Grid>
            </Grid>
          </Box>
        </CardContent>
        <MessageService
          message={snackbarMessage}
          type={snackbarType}
          open={openSnackbar}
          handleClose={handleCloseSnackbar}
        />
      </Card>
    </Box>
  );
};

export default UpdateRecipe;
