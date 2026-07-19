import React, { useState, useEffect } from 'react';
import {
  Box,
  Grid,
  Toolbar,
  TextField,
  Button,
  Typography,
  Card,
  CardContent,
  Divider,
  MenuItem
} from "@mui/material";
import Sidebar from '../Component/Sidebar'
import Header from '../Component/Header';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

export default function UptCategory() {

  const { id } = useParams(); // get schedule id from URL
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    description: '',
  });

  useEffect(() => {

    axios.get(`http://localhost:7300/category/single/${id}`)
      .then((res) => {
        setFormData(res.data.data);
      })
      .catch((err) => {
        console.error("Error fetching category:", err);
        alert("Failed to fetch category");
      });
  }, [id]);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

const handleUpdate = async (e) => {
  e.preventDefault();

  try {
    const res = await axios.put(
      `http://localhost:7300/category/update/${id}`,
      formData
    );

    if (res.data.success !== false) {
      alert("category updated successfully!");
      navigate("/viewcategory");
    } else {
      alert(res.data.message || "Failed to update category.");
    }

  } catch (err) {
    console.error("Update error:", err.response?.data || err.message);
    alert("Failed to update category");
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
                Update Pet category
              </Typography>
              <form onSubmit={handleUpdate} encType="multipart/form-data">
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <TextField
                      label="Category Name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      fullWidth
                      required
                    />
                  </Grid>

                  <Grid item xs={12}>
                    <TextField
                      label="Description"
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      multiline
                      rows={4}
                      fullWidth
                      required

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
