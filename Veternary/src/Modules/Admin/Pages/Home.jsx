import React, { useState, useEffect } from 'react';
import {
  Box,
  Grid,
  Toolbar,
  Typography,
  Avatar,
  TextField,
  InputAdornment,
  Chip
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import HistoryIcon from '@mui/icons-material/History';
import FeedbackIcon from '@mui/icons-material/Feedback';
import Sidebar from '../Component/Sidebar';
import Header from '../Component/Header';
import axios from 'axios';

// Icon mapping based on the name
const getIcon = (name) => {
  switch (name) {
    case "Appointment":
      return <CalendarMonthIcon sx={{ fontSize: 40, color: "#fff" }} />;
    case "Patient History":
      return <HistoryIcon sx={{ fontSize: 40, color: "#fff" }} />;
    case "Feedback":
      return <FeedbackIcon sx={{ fontSize: 40, color: "#fff" }} />;
    default:
      return <Avatar />;
  }
};



export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const [report, setReport] = useState({});
  const host = 'http://localhost:7300'; // Change if needed

    useEffect(() => {
        const token = JSON.parse(localStorage.getItem('VetToken'));
    axios.get(`${host}/report/vget`, {
      headers: {
        'auth-token': token,
      }
    })
      .then(res => {
        setReport(res.data);
        console.log(res.data, "..")
      })
      .catch(err => {
        console.error('Error fetching report:', err);
        alert('Failed to load dashboard data.');
      });
  }, []);

  const contacts = [
  { name: "Appointment", company:`${report.appointmentCount}`},
  { name: "Feedback", company: `${report.feedbackCount}` },
];


  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Box sx={{ display: "flex" }}>
      <Sidebar />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          backgroundColor: "#f9f9f9",
          minHeight: "100vh"
        }}
      >
        <Header />
        <Toolbar />

        <TextField
          variant="outlined"
          placeholder="Search..."
          fullWidth
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          sx={{ mb: 4, backgroundColor: "#fff", borderRadius: 2 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon color="action" />
              </InputAdornment>
            ),
          }}
        />

       <Grid container spacing={3}>
  {filteredContacts.map((contact, index) => (
    <Grid item xs={12} sm={6} md={4} key={index}>
      <Box
        sx={{
          p: 3,
          bgcolor: "#ffffff",
          borderRadius: 4,
          boxShadow: 4,
          transition: "all 0.3s ease-in-out",
          "&:hover": {
            boxShadow: 8,
            transform: "translateY(-5px)",
          },
          display: "flex",
          alignItems: "center",
          gap: 2
        }}
      >
        <Avatar sx={{ bgcolor: "#01550d", width: 56, height: 56 }}>
          {getIcon(contact.name)}
        </Avatar>
        <Box>
          <Typography variant="h6" fontWeight={600}>
            {contact.name}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            {contact.company}
          </Typography>
        </Box>
      </Box>
    </Grid>
  ))}
</Grid>

      </Box>
    </Box>
  );
}
