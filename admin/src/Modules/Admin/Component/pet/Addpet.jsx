import React, { useState } from 'react';
import '../../CSS/forms.css';
import {
  Card,
  CardContent,
  Grid,
  Typography,
  TextField,
  Button,
  MenuItem,
  Box,
} from '@mui/material';
import Header from '../Header';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

export default function Addpet1() {
  const navigate = useNavigate();
  const host = 'http://localhost:7300';

  const [petData, setPetData] = useState({
    name: '',
    breed: '',
    age: '',
    price: '',
    gender: '',
    description: '',
    adoptstatus: '',
    DOB: '',
    vaccination: '',
    category:'', //  Added vaccination
  });
  const [categorydata ,setCategoryData] = useState([]);

  const [imageFile, setImageFile] = useState(null);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    let newValue = value;

    // Restrict input for name and breed to characters only
    if ((name === 'name' || name === 'breed') && /[^a-zA-Z\s]/.test(value)) {
      return;
    }

    // Restrict input for age and price to numbers only
    if ((name === 'age' || name === 'price') && /[^0-9]/.test(value)) {
      return;
    }

    setPetData({ ...petData, [name]: newValue });
    setErrors({ ...errors, [name]: '' });
  };

  const handleImageChange = (e) => {
    setImageFile(e.target.files[0]);
    setErrors({ ...errors, image: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};

    // Validate name and breed
    if (!petData.name.trim()) newErrors.name = "Name is required";
    else if (!/^[A-Za-z\s]+$/.test(petData.name)) newErrors.name = "Only letters allowed";

    if (!petData.breed.trim()) newErrors.breed = "Breed is required";
    else if (!/^[A-Za-z\s]+$/.test(petData.breed)) newErrors.breed = "Only letters allowed";

    // Validate age and price
    if (!petData.age.trim()) newErrors.age = "Age is required";
    else if (isNaN(petData.age) || Number(petData.age) <= 0) newErrors.age = "Enter a valid age";

    if (!petData.price.trim()) newErrors.price = "Price is required";
    else if (isNaN(petData.price) || Number(petData.price) <= 0) newErrors.price = "Enter a valid price";

    if (!petData.gender) newErrors.gender = "Gender is required";
    if (!petData.description.trim()) newErrors.description = "Description is required";
    if (!petData.category) newErrors.category = "Category is required";
    if (!petData.adoptstatus) newErrors.adoptstatus = "Adoption status is required";
    if (!petData.DOB) newErrors.DOB = "Date of Birth is required";
    if (!petData.vaccination) newErrors.vaccination = "Vaccination status is required"; // ✅ validation
    if (!imageFile) newErrors.image = "Please upload an image";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const formData = new FormData();
    for (const key in petData) {
      formData.append(key, petData[key]);
    }
    formData.append('image', imageFile);

    try {
      const response = await axios.post(`${host}/pet/insert`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response.data) {
        alert('Pet added successfully!');
        navigate('/mpet');
      } else {
        alert('Failed to add pet. Please try again.');
      }
    } catch (error) {
      console.error('Submission error:', error.response?.data || error.message);
      alert('Failed to add pet.');
    }
  };

    useEffect(() => {
    
        axios.get(`${host}/category/getcat`)
      .then((res) => {
        console.log(res.data);
        setCategoryData(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <div className="dashboard">
      <Header />
      <section className="form-section" style={{ marginTop: 3 }}>
        <Box display="flex" justifyContent="center" mt={4}>
          <Card className="form-card" sx={{ maxWidth: 800, width: '100%', p: 2, boxShadow: 4 }}>
            <CardContent>
              <Typography variant="h5" gutterBottom sx={{ textAlign: 'center', fontWeight: 600 }}>
                Add New Pet
              </Typography>
              <form onSubmit={handleSubmit} encType="multipart/form-data">
                <Grid container spacing={2}>
                  {[
                    { label: 'Name', name: 'name' },
                    { label: 'Breed', name: 'breed' },
                    { label: 'Age', name: 'age' },
                    { label: 'Price', name: 'price' },
                  ].map((field) => (
                    <Grid item xs={12} sm={6} key={field.name}>
                      <TextField
                        label={field.label}
                        name={field.name}
                        value={petData[field.name]}
                        onChange={handleChange}
                        fullWidth
                        required
                        variant="outlined"
                        error={Boolean(errors[field.name])}
                        helperText={errors[field.name]}
                      />
                    </Grid>
                  ))}

                  <Grid item xs={12} sm={6}>
                    <TextField
                      select
                      label="Gender"
                      name="gender"
                      value={petData.gender}
                      onChange={handleChange}
                      fullWidth
                      required
                      error={Boolean(errors.gender)}
                      helperText={errors.gender}
                    >
                      <MenuItem value="Male">Male</MenuItem>
                      <MenuItem value="Female">Female</MenuItem>
                    </TextField>
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <TextField
                      select
                      label="Adoption Status"
                      name="adoptstatus"
                      value={petData.adoptstatus}
                      onChange={handleChange}
                      fullWidth
                      required
                      error={Boolean(errors.adoptstatus)}
                      helperText={errors.adoptstatus}
                    >
                      <MenuItem value="Available">Available</MenuItem>
                      <MenuItem value="Adopted">Adopted</MenuItem>
                    </TextField>
                  </Grid>

                  {/* ✅ Vaccination Field */}
                  <Grid item xs={12} sm={6}>
                    <TextField
                      select
                      label="Vaccination"
                      name="vaccination"
                      value={petData.vaccination}
                      onChange={handleChange}
                      fullWidth
                      required
                      error={Boolean(errors.vaccination)}
                      helperText={errors.vaccination}
                    >
                      <MenuItem value="Yes">Yes</MenuItem>
                      <MenuItem value="No">No</MenuItem>
                    </TextField>
                  </Grid>
                                    {/* ✅ Vaccination Field */}
                    <Grid item xs={12} sm={6}>
                      <TextField
                        select
                        label="Pet Category"
                        name="category"
                        value={petData.category}
                        onChange={handleChange}
                        fullWidth
                        required
                        error={Boolean(errors.category)}
                        helperText={errors.category}
                      >
                        {/* <MenuItem value="">
                          <em>Choose Pet Category</em>
                        </MenuItem> */}

                        {categorydata.map((category) => (
                          <MenuItem key={category._id} value={category._id}>
                            {category.name}
                          </MenuItem>
                        ))}
                      </TextField>
                    </Grid>


                  <Grid item xs={12}>
                    <TextField
                      label="Description"
                      name="description"
                      value={petData.description}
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
                    <TextField
                      label="Date Of Birth"
                      name="DOB"
                      type="date"
                      value={petData.DOB}
                      onChange={handleChange}
                      fullWidth
                      required
                      InputLabelProps={{ shrink: true }}
                      error={Boolean(errors.DOB)}
                      helperText={errors.DOB}
                    />
                  </Grid>

                  <Grid item xs={12}>
                    <Button
                      variant="outlined"
                      component="label"
                      fullWidth
                      sx={{ height: '56px' }}
                    >
                      Upload Pet Image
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
