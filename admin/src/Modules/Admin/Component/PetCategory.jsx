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
import Header from '../Component/Header';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';

export default function PetCategory() {

      const navigate = useNavigate();
  const host = 'http://localhost:7300';

  const [CategoryData, setCategoryData] = useState({
    name: '',
    description: '',
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Restrict title to only characters and spaces
    if (name === 'name' && /[^a-zA-Z\s]/.test(value)) {
      return; // Block invalid character
    }

    setCategoryData({ ...CategoryData, [name]: value });
    setErrors({ ...errors, [name]: '' }); // Clear individual error
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};

    // Validation
    if (!CategoryData.name.trim()) newErrors.name = "category name is required";
    else if (!/^[A-Za-z\s]+$/.test(CategoryData.name.trim())) newErrors.name = "Only letters allowed in name";

    if (!CategoryData.description.trim()) newErrors.description = "Description is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
        const response = await axios.post(
        `${host}/category/catinsert`,
        CategoryData,
        { headers: { "Content-Type": "application/json" } }
        );

      if (response.data) {
        alert('pet category added successfully!');
        navigate('/viewcategory'); // Redirect after success
      } else {
        alert('Failed to add category. Please try again.');
      }
    } catch (error) {
      console.error('Submission error:', error.response?.data || error.message);
      alert('Failed to add category.');
    }
  };
  return (
   <div className="dashboard">
      <Header />
<Sidebar/>
      <section className="form-section" style={{ marginTop: 3 }}>
        <Box display="flex" justifyContent="center" mt={20}>
          <Card sx={{ maxWidth: 800, width: '100%', p: 2, boxShadow: 4 }}>
            <CardContent>
              <Typography variant="h5" gutterBottom sx={{ textAlign: 'center', fontWeight: 600 }}>
                Add Pet category
              </Typography>
              <form onSubmit={handleSubmit} encType="multipart/form-data">
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <TextField
                      label="Category Name"
                      name="name"
                      value={CategoryData.name}
                      onChange={handleChange}
                      fullWidth
                      required
                      error={Boolean(errors.name)}
                      helperText={errors.name}
                    />
                  </Grid>

                  <Grid item xs={12}>
                    <TextField
                      label="Description"
                      name="description"
                      value={CategoryData.description}
                      onChange={handleChange}
                      multiline
                      rows={4}
                      fullWidth
                      required
                      error={Boolean(errors.description)}
                      helperText={errors.description}
                    />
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
  )
}
