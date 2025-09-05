import React, { useState } from "react";
import axios from "axios";
import MessageService from "../services/MessageService";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from '../config/condif';
import { Card, CardContent, CardActions, TextField, Button, Typography, Box, Grid, Select, MenuItem, InputLabel, FormControl } from '@mui/material';

const AddRecipe = () => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [formData, setFormData] = useState({
    title: "",
    image: "",
    ingredients: "",
    steps: "",
    cuisine: "",
    difficulty: "Easy",
  });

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
      if (!formData.image) {
        setMessage("Please select an image!");
        setMessageType("error");
        setOpen(true);
        return;
      }
      const formDataImage = new FormData();
      formDataImage.append("file", formData.image);
      formDataImage.append("upload_preset", "recipe-imgs");
      const cloudinaryResponse = await axios.post(
        "https://api.cloudinary.com/v1_1/druir5yzf/image/upload",
        formDataImage
      );
      const imageUrl = cloudinaryResponse.data.secure_url;
      const updatedFormData = { ...formData, image: imageUrl };
      const token = localStorage.getItem("token");
      if (!token) {
        setMessage("You must be logged in to add a recipe.");
        setMessageType("error");
        setOpen(true);
        return;
      }
      await axios.post(
        `${BASE_URL}/api/recipe/adrecipe`,
        updatedFormData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setMessage("Recipe added successfully!");
      setMessageType("success");
      setOpen(true);
      navigate("/");
      setFormData({
        title: "",
        image: "",
        ingredients: "",
        steps: "",
        cuisine: "",
        difficulty: "Easy",
      });
    } catch (error) {
      if (error.response && error.response.status === 401) {
        setMessage("Unauthorized! Please log in to continue.");
        setMessageType("error");
        setOpen(true);
        navigate("/");
      } else {
        setMessage("Failed to add recipe.");
        setMessageType("error");
        setOpen(true);
      }
    }
  };

  return (
    <Box minHeight="80vh" display="flex" alignItems="center" justifyContent="center" bgcolor="background.default">
      <Card sx={{ maxWidth: 600, width: '100%', p: 2, borderRadius: 4, boxShadow: 8 }}>
        <CardContent>
          <Typography variant="h5" color="primary" fontWeight={700} align="center" mb={2}>
            Add New Recipe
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
                  {formData.image ? (typeof formData.image === 'string' ? 'Image Selected' : formData.image.name) : 'Upload Image'}
                  <input
                    type="file"
                    name="image"
                    accept="image/*"
                    hidden
                    onChange={handleFileChange}
                    required
                  />
                </Button>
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
                  Add Recipe
                </Button>
              </Grid>
            </Grid>
          </Box>
        </CardContent>
        <MessageService
          message={message}
          type={messageType}
          open={open}
          handleClose={() => setOpen(false)}
        />
      </Card>
    </Box>
  );
};

export default AddRecipe;


