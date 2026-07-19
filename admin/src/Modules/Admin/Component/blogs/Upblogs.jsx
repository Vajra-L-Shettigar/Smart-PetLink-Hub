import React, { useEffect, useState } from 'react';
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
import { useParams, useNavigate } from 'react-router-dom';

export default function UpBlogs() {
  const { id } = useParams();
  const navigate = useNavigate();
  const host = 'http://localhost:7300';

  const [blogData, setBlogData] = useState({
    title: '',
    content: '',
    image: '', // holds the image filename
  });

  const [imageFile, setImageFile] = useState(null);
  const [errors, setErrors] = useState({});

  // Load existing blog data in edit mode
  useEffect(() => {
    if (id) {
      axios.get(`${host}/blog/get/${id}`)
        .then((res) => {
          setBlogData(res.data || {});
        })
        .catch((err) => {
          console.error('Error fetching blog:', err);
        });
    }
  }, [id]);

  const handleChange = (e) => {
    setBlogData({ ...blogData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleImageChange = (e) => {
    setImageFile(e.target.files[0]);
    setErrors({ ...errors, image: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!blogData.title.trim()) newErrors.title = 'Title is required';
    if (!blogData.content.trim()) newErrors.content = 'Content is required';

    if (!imageFile && !blogData.image) newErrors.image = 'Please upload an image';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const formData = new FormData();
    formData.append('title', blogData.title);
    formData.append('content', blogData.content);

    if (imageFile) {
      formData.append('image', imageFile);
    } else {
      formData.append('existingImage', blogData.image); // retain old image
    }

    try {
      const response =
        await axios.put(`${host}/blog/update/${id}`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
          })
       

      if (response.data) {
        alert(`Blog  successfully!`);
        navigate('/blog');
      } else {
        alert('Operation failed. Please try again.');
      }
    } catch (error) {
      console.error('Submission error:', error.response?.data || error.message);
      alert('Error submitting blog.');
    }
  };

  return (
    <div className="dashboard">
      <Header />
      <section className="form-section">
        <Box display="flex" justifyContent="center" mt={4}>
          <Card sx={{ maxWidth: 800, width: '100%', p: 2, boxShadow: 4 }}>
            <CardContent>
              <Typography variant="h5" sx={{ textAlign: 'center', fontWeight: 600, mb: 2 }}>
                {id ? 'Edit Blog' : 'Add New Blog'}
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
                      rows={5}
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
                      {imageFile ? 'Change Image' : 'Upload Blog Image'}
                      <input type="file" name="image" hidden accept="image/*" onChange={handleImageChange} />
                    </Button>

                    {imageFile ? (
                      <Typography variant="body2" mt={1} color="text.secondary">
                        Selected: {imageFile.name}
                      </Typography>
                    ) : blogData.image ? (
                      <Typography variant="body2" mt={1} color="text.secondary">
                        Current Image: {blogData.image}
                      </Typography>
                    ) : null}

                    {errors.image && (
                      <Typography variant="body2" mt={1} color="error">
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
                      {id ? 'Update Blog' : 'Submit Blog'}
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
