import React, { useState,useEffect } from 'react';
import {
  Box,
  Grid,
  Toolbar,
  TextField,
  Button,
  Typography,
  Card,
  CardContent,
  Divider
} from "@mui/material";
import SaveIcon from "@mui/icons-material/Save";
import Sidebar from '../Component/Sidebar';
import Header from '../Component/Header';
import axios from 'axios';
import { useNavigate} from 'react-router-dom'

export default function Profile() {
  const nav = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    image: '',
    about: '',
    YoE: '',
    location: '',
    latitude: '',
    longitude: '',
  });

   useEffect(() => {
          const token = JSON.parse(localStorage.getItem('VetToken'));
      axios.get(`http://localhost:7300/user/vget` , {
        headers: {
          'auth-token': token,
        }})
        .then((res) => {
          setFormData(res.data || []);
          console.log(res.data,"hahha")
        })
        .catch((err) => {
          console.error('Error fetching pets:', err);
        });
    }, []);
  

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'image') {
      setFormData({ ...formData, image: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

const handleSubmit = async (e) => {
  e.preventDefault();

const token = JSON.parse(localStorage.getItem("VetToken"));
  const updatedFormData = new FormData();

  // BASIC VOLUNTEER FIELDS
  updatedFormData.append("name", formData.name);
  updatedFormData.append("phone", formData.phone);
  updatedFormData.append("email", formData.email);
  updatedFormData.append("address", formData.address);
  updatedFormData.append("location", formData.location);
  updatedFormData.append("latitude", formData.latitude);
  updatedFormData.append("longitude", formData.longitude);
  updatedFormData.append("about", formData.about);
  updatedFormData.append("YoE", formData.YoE);

  // IMAGE
  if (formData.image instanceof File) {
    updatedFormData.append("image", formData.image);
  }

  try {
    await axios.put(
      "http://localhost:7300/user/update",
      updatedFormData,
      {
        headers: {
          "auth-token": token,
          "Content-Type": "multipart/form-data",
        },
      }
    );

    alert("Volunteer profile updated successfully");
  } catch (error) {
    console.error(error);
    alert("Failed to update profile");
  }
};




  return (
    <Box sx={{ display: "flex" }}>
      <Sidebar />
      <Box component="main" sx={{ flexGrow: 1, p: 3, backgroundColor: "#f4f6f8", minHeight: "100vh" }}>
        <Header />
        <Toolbar />
        <Typography variant="h5" sx={{ mb: 3, fontWeight: "bold", color: "#333" }}>
          Update Profile
        </Typography>

        <Grid container justifyContent="center">
          <Grid item xs={12} sm={10} md={8} lg={6}>
            <Card sx={{ p: 3, borderRadius: 4, boxShadow: 4, backgroundColor: "#fff" }}>
              <CardContent>
                <Typography variant="h6" fontWeight="600" gutterBottom>
                  Profile Details
                </Typography>
                <Divider sx={{ mb: 3 }} />

              <form onSubmit={handleSubmit}>

                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <TextField fullWidth label="Full Name" name="name" value={formData.name} onChange={handleChange} required />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField fullWidth label="Phone" name="phone" value={formData.phone} onChange={handleChange} required />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField fullWidth label="Email" name="email" type="email" value={formData.email} onChange={handleChange} required />
                    </Grid>
                
                  
                    <Grid item xs={12} sm={6}>
                      <TextField fullWidth label="Years of Experience" name="YoE" value={formData.YoE} onChange={handleChange} />
                      
                    </Grid>
                      <Grid item xs={12} sm={6}>
                      <TextField fullWidth label="Location" name="location" value={formData.location} onChange={handleChange} />
                    </Grid>
                      <Grid item xs={12} sm={6}>
                      <TextField fullWidth label="Latitude" name="latitude" value={formData.latitude} onChange={handleChange} />
                      
                    </Grid>
                         <Grid item xs={12} sm={6}>
                      <TextField fullWidth label="Longitude" name="longitude" value={formData.longitude} onChange={handleChange} />
                      
                    </Grid>
                    <Grid item xs={12}>
                      <TextField fullWidth label="About" name="about" multiline rows={3} value={formData.about} onChange={handleChange} />
                    </Grid>
                    <Grid item xs={12}>
                      <input type="file" name="image" accept="image/*" onChange={handleChange} />
                    </Grid>
                    <Grid item xs={12} sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
                      <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        startIcon={<SaveIcon />}
                        sx={{
                          borderRadius: 2,
                          fontSize: "1rem",
                          textTransform: "none",
                          px: 5,
                          py: 1.5,
                          transition: "0.3s",
                          '&:hover': {
                            backgroundColor: "#4b00b5"
                          }
                        }}
                      
                      >
                        Update Profile
                      </Button>
                    </Grid>
                  </Grid>
                </form>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}
