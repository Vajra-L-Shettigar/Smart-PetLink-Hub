import React, { useState, useEffect } from 'react';
import {
  Box,
  Grid,
  Toolbar,
  Typography,
  Avatar,
  TextField,
  InputAdornment
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import HistoryIcon from '@mui/icons-material/History';
import FeedbackIcon from '@mui/icons-material/Feedback';
import PetsIcon from '@mui/icons-material/Pets';
import GroupIcon from '@mui/icons-material/Group';
import LibraryBooksIcon from '@mui/icons-material/LibraryBooks';
import Sidebar from '../Component/Sidebar';
import Header from '../Component/Header';
import axios from 'axios';

const getIcon = (name) => {
  switch (name) {
    case 'Adoption Requests':
      return <CalendarMonthIcon sx={{ fontSize: 30, color: '#fff' }} />;
    case 'Blogs':
      return <LibraryBooksIcon sx={{ fontSize: 30, color: '#fff' }} />;
    case 'Feedback':
      return <FeedbackIcon sx={{ fontSize: 30, color: '#fff' }} />;
    case 'Pets':
      return <PetsIcon sx={{ fontSize: 30, color: '#fff' }} />;
    case 'Veterinarians':
      return <GroupIcon sx={{ fontSize: 30, color: '#fff' }} />;
    case 'Users':
      return <GroupIcon sx={{ fontSize: 30, color: '#fff' }} />;
    default:
      return <Avatar />;
  }
};

export default function Home() {
  const [search, setSearch] = useState('');
  const [report, setReport] = useState({});
  const host = 'http://localhost:7300'; // Change if needed

  useEffect(() => {
    axios.get(`${host}/report/get`)
      .then(res => {
        setReport(res.data);
      })
      .catch(err => {
        console.error('Error fetching report:', err);
        alert('Failed to load dashboard data.');
      });
  }, []);

  const cards = [
    { name: 'Adoption Requests', count: report.adoptionRequestCount || 0 },
    { name: 'Blogs', count: report.blogsCount || 0 },
    { name: 'Feedback', count: report.feedbackCount || 0 },
    { name: 'Pets', count: report.petCount || 0 },
    { name: 'Veterinarians', count: report.veterinariCount || 0 },
    { name: 'Users', count: report.userCount || 0 },
  ];

  const filtered = cards.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Box sx={{ display: 'flex' }}>
      <Sidebar />
      <Box
        component="main"
        sx={{ flexGrow: 1, bgcolor: '#f9f9f9', minHeight: '100vh' }}
      >
        <Header />
        <Toolbar />
        <Box sx={{ px: 3, py: 2 }}>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
            sx={{ mb: 3, backgroundColor: '#fff', borderRadius: 2 }}
          />
          <Grid container spacing={3}>
            {filtered.map((item, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    p: 2,
                    bgcolor: '#fff',
                    borderRadius: 3,
                    boxShadow: 2,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      boxShadow: 6,
                      transform: 'translateY(-3px)',
                    },
                  }}
                >
                  <Avatar sx={{ bgcolor: '#01550d', width: 50, height: 50 }}>
                    {getIcon(item.name)}
                  </Avatar>
                  <Box>
                    <Typography variant="h6">{item.name}</Typography>
                    <Typography color="textSecondary">{item.count}</Typography>
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Box>
    </Box>
  );
}
