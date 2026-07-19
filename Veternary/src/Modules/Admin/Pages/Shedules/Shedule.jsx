import React, { useState } from 'react';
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
import AddIcon from "@mui/icons-material/Add";
import Sidebar from '../../Component/Sidebar';
import Header from '../../Component/Header';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const statusOptions = ['available', 'not'];

export default function Schedule() {

    const  navigator = useNavigate();

  const [formData, setFormData] = useState({
    availableDays: '',
    timeSlots: '',
    status: ''
  });

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  const token = JSON.parse(localStorage.getItem('VetToken'));

  try {
    const res = await axios.post(
      'http://localhost:7300/schedule/insert',
      formData,
      {
        headers: {
          'auth-token': token,
          'Content-Type': 'application/json',
        },
      }
    );

    console.log('Schedule added successfully:', res.data);
    // Optionally reset form
    setFormData({
      availableDays: '',
      timeSlots: '',
      status: ''
    });

    alert("Schedule saved successfully!");
    navigator('/Shedule')
  } catch (error) {
    console.error('Error adding schedule:', error.response?.data || error.message);
    alert("Failed to save schedule. Please try again.");
  }
};

  return (
    <Box sx={{ display: "flex" }}>
      <Sidebar />
      <Box component="main" sx={{ flexGrow: 1, p: 3, backgroundColor: "#f4f6f8", minHeight: "100vh" }}>
        <Header />
        <Toolbar />

        <Typography variant="h5" sx={{ mb: 3, fontWeight: "bold", color: "#333" }}>
          Add Schedule
        </Typography>

        <Grid container justifyContent="center">
          <Grid item xs={12} sm={10} md={8} lg={6}>
            <Card sx={{ p: 3, borderRadius: 4, boxShadow: 4, backgroundColor: "#fff" }}>
              <CardContent>
                <Typography variant="h6" fontWeight="600" gutterBottom>
                  Schedule Details
                </Typography>
                <Divider sx={{ mb: 3 }} />

                <form onSubmit={handleSubmit}>
                  <Grid container spacing={2}>
                    {/* Vet ID */}
                  

                    {/* Available Days */}
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        select
                        label="Available Day"
                        name="availableDays"
                        value={formData.availableDays}
                        onChange={handleChange}
                        required
                      >
                        {days.map(day => (
                          <MenuItem key={day} value={day}>
                            {day}
                          </MenuItem>
                        ))}
                      </TextField>
                    </Grid>

                    {/* Time Slot */}
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Time Slot"
                        name="timeSlots"
                        value={formData.timeSlots}
                        onChange={handleChange}
                        placeholder="e.g., 10:00 AM - 12:00 PM"
                        required
                      />
                    </Grid>

                    {/* Status */}
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        select
                        label="Status"
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                        required
                      >
                        {statusOptions.map(option => (
                          <MenuItem key={option} value={option}>
                            {option.charAt(0).toUpperCase() + option.slice(1)}
                          </MenuItem>
                        ))}
                      </TextField>
                    </Grid>

                    <Grid item xs={12} sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
                      <Button
                        variant="contained"
                        color="primary"
                        startIcon={<AddIcon />}
                        type="submit"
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
                        Save Schedule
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
