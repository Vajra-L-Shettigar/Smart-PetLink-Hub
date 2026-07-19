import React, { useState } from 'react';
import {
  Card,
  CardContent,
  Grid,
  Typography,
  TextField,
  Button,
  Box,
} from '@mui/material';
import Header from '../Header';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function AddBlogs() {
  const navigate = useNavigate();
  const host = 'http://localhost:7300';

  const [blogData, setBlogData] = useState({
    title: '',
    content: '',
  });

  const [imageFile, setImageFile] = useState(null);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Restrict title to only characters and spaces
    if (name === 'title' && /[^a-zA-Z\s]/.test(value)) {
      return; // Block invalid character
    }

    setBlogData({ ...blogData, [name]: value });
    setErrors({ ...errors, [name]: '' }); // Clear individual error
  };

  const handleImageChange = (e) => {
    setImageFile(e.target.files[0]);
    setErrors({ ...errors, image: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};

    // Validation
    if (!blogData.title.trim()) newErrors.title = "Title is required";
    else if (!/^[A-Za-z\s]+$/.test(blogData.title.trim())) newErrors.title = "Only letters allowed in title";

    if (!blogData.content.trim()) newErrors.content = "Content is required";
    if (!imageFile) newErrors.image = "Please upload an image";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const formData = new FormData();
    for (const key in blogData) {
      formData.append(key, blogData[key]);
    }
    formData.append('image', imageFile);

    try {
      const response = await axios.post(`${host}/blog/insert`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response.data) {
        alert('Blog added successfully!');
        navigate('/blog'); // Redirect after success
      } else {
        alert('Failed to add blog. Please try again.');
      }
    } catch (error) {
      console.error('Submission error:', error.response?.data || error.message);
      alert('Failed to add blog.');
    }
  };

  return (
    <div className="dashboard">
      <Header />

      <section className="form-section" style={{ marginTop: 3 }}>
        <Box display="flex" justifyContent="center" mt={20}>
          <Card sx={{ maxWidth: 800, width: '100%', p: 2, boxShadow: 4 }}>
            <CardContent>
              <Typography variant="h5" gutterBottom sx={{ textAlign: 'center', fontWeight: 600 }}>
                Add New Blog
              </Typography>
              <form onSubmit={handleSubmit} encType="multipart/form-data">
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <TextField
                      label="Title"
                      name="title"
                      value={blogData.title}
                      onChange={handleChange}
                      fullWidth
                      required
                      error={Boolean(errors.title)}
                      helperText={errors.title}
                    />
                  </Grid>

                  <Grid item xs={12}>
                    <TextField
                      label="Content"
                      name="content"
                      value={blogData.content}
                      onChange={handleChange}
                      multiline
                      rows={4}
                      fullWidth
                      required
                      error={Boolean(errors.content)}
                      helperText={errors.content}
                    />
                  </Grid>

                  <Grid item xs={12}>
                    <Button
                      variant="outlined"
                      component="label"
                      fullWidth
                      sx={{ height: '56px' }}
                    >
                      Upload Blog Image
                      <input type="file" hidden accept="image/*" onChange={handleImageChange} />
                    </Button>
                    {imageFile && (
                      <Typography variant="body2" mt={1} color="text.secondary">
                        Selected: {imageFile.name}
                      </Typography>
                    )}
                    {errors.image && (
                      <Typography variant="body2" color="error" mt={1}>
                        {errors.image}
                      </Typography>
                    )}
                  </Grid>

                  <Grid item xs={12}>
                    <Button
                      type="submit"
                      variant="contained"
                      color="primary"
                      fullWidth
                      sx={{ py: 1.5, fontWeight: 'bold', mt: 2 }}
                    >
                      Submit
                    </Button>
                  </Grid>
                </Grid>
              </form>
            </CardContent>
          </Card>
        </Box>
      </section>
    </div>
  );
}
