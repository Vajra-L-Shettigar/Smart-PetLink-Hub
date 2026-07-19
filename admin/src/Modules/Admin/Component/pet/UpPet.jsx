  import React, { useState, useEffect } from 'react';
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
  import { useParams, useNavigate } from 'react-router-dom';


  export default function UpPet() {
    const { id } = useParams(); // Get pet ID from URL
    const navigate = useNavigate();
    const host = 'http://localhost:7300';

    const [petData, setPetData] = useState({
      name: '',
      breed: '',
      age: '',
      gender: '',
      price:'',
      description: '',
      adoptstatus: '',
      DOB: '',
      image: '', // used for preview
      category:'',
    });

    const [imageFile, setImageFile] = useState(null);

    useEffect(() => {
      axios.get(`${host}/pet/get/${id}`)
        .then(res => {
          const data = res.data;

      setPetData({
        ...data,
        category: data.category?._id || ""   // <-- FIX HERE
      });
        })
        .catch(err => {
          console.error("Error fetching pet details:", err);
          alert("Failed to load pet details.");
        });
    }, [id]);

        const [Cat,setCat] = useState([]);
        useEffect(() => {
        axios
        .get(`${host}/category/getcat`)
        .then((res) =>{
          console.log(res.data);
          setCat(res.data);
        })
        .catch((err) => {
          console.log(err);
        });
      }, []);

    const handleChange = (e) => {
      setPetData({ ...petData, [e.target.name]: e.target.value });
    };

    const handleImageChange = (e) => {
      const file = e.target.files[0];
      setImageFile(file);
    };

    const handleSubmit = async (e) => {
      e.preventDefault();

      const formData = new FormData();
      for (const key in petData) {
        formData.append(key, petData[key]);
      }

      if (imageFile) {
        formData.append('image', imageFile);
      }

      try {
        const res = await axios.put(`${host}/pet/update/${id}`, formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });

        if (res.data) {
          alert('Pet updated successfully!');
          navigate('/mpet');
        } else {
          alert('Failed to update pet.');
        }
      } catch (error) {
        console.error("Update error:", error.response?.data || error.message);
        alert('Error updating pet.');
      }
    };
    


    return (
      <div className="dashboard">
        <Header />
        <section className="form-section">
          <Box display="flex" justifyContent="center" mt={4}>
            <Card className="form-card" sx={{ maxWidth: 800, width: '100%', p: 2, boxShadow: 4 }}>
              <CardContent>
                <Typography variant="h5" gutterBottom sx={{ textAlign: 'center', fontWeight: 600 }}>
                  Update Pet
                </Typography>
                <form onSubmit={handleSubmit} encType="multipart/form-data">
                  <Grid container spacing={2}>
                    {[{ label: 'Name', name: 'name' }, { label: 'Breed', name: 'breed' }, { label: 'Age', name: 'age' },{ label: 'Price', name: 'price' }].map((field) => (
                      <Grid item xs={12} sm={6} key={field.name}>
                        <TextField
                          label={field.label}
                          name={field.name}
                          value={petData[field.name]}
                          onChange={handleChange}
                          fullWidth
                          required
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
                      >
                        <MenuItem value="Available">Available</MenuItem>
                        <MenuItem value="Adopted">Adopted</MenuItem>
                      </TextField>
                    </Grid>

                      <Grid item xs={12} sm={6}>
                        <TextField
                          select
                          label="Pet Category"
                          name="category"
                          value={petData.category}
                          onChange={handleChange}
                          fullWidth
                          required
                        >
                          {/* <MenuItem value="">
                            <em>Choose Pet Category</em>
                          </MenuItem> */}

                          {Cat.map((category) => (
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
                      />
                    </Grid>

                    <Grid item xs={12}>
                      <TextField
                        label="Date of Birth"
                        name="DOB"
                        type="date"
                        value={petData.DOB?.slice(0, 10)}
                        onChange={handleChange}
                        fullWidth
                        required
                        InputLabelProps={{ shrink: true }}
                      />
                    </Grid>

                    <Grid item xs={12}>
                      <Button
                        variant="outlined"
                        component="label"
                        fullWidth
                        sx={{ height: '56px' }}
                      >
                        Upload New Image
                        <input type="file" hidden accept="image/*" onChange={handleImageChange} />
                      </Button>
                      {(imageFile || petData.image) && (
                        <Typography variant="body2" mt={1} color="text.secondary">
                          Current: {imageFile ? imageFile.name : petData.image}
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
                        Update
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
