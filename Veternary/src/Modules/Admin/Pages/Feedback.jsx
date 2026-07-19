import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Typography,
  Toolbar,
  TextField,
  IconButton
} from "@mui/material";
import { Rating } from '@mui/material';
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import Sidebar from '../Component/Sidebar';
import Header from '../Component/Header';

export default function Feedback() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

useEffect(() => {
  const fetchFeedbacks = async () => {
    const token = JSON.parse(localStorage.getItem('VetToken'));
    if (!token) return; // user not logged in

    try {
      const res = await axios.get("http://localhost:7300/feedback/getvetfeedback", {
        headers: { "auth-token": token }
      });
      setFeedbacks(res.data);
    } catch (err) {
      console.error("Error fetching feedbacks:", err);
    }
  };

  fetchFeedbacks();
}, []);



  const filtered = feedbacks.filter(fb =>
    [fb.subject, fb.status, fb.service, fb.comment]
      .join(' ')
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
  );

  return (
    <Box sx={{ display: 'flex' }}>
      <Sidebar />
      <Box component="main" sx={{ flexGrow: 1, p: 3, backgroundColor: '#f4f6f8', minHeight: '100vh' }}>
        <Header />
        <Toolbar />

        <Typography variant="h5" sx={{ mb: 3, fontWeight: 'bold', color: '#333' }}>
          Feedback List
        </Typography>

        <Box sx={{ mb: 3 }}>
          <TextField
            label="Search feedback..."
            variant="outlined"
            fullWidth
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
        </Box>

        <TableContainer component={Paper} sx={{ borderRadius: 4, boxShadow: 3 }}>
          <Table>
            <TableHead sx={{ backgroundColor: "#01550d" }}>
              <TableRow>
                <TableCell sx={{ color: '#fff', fontWeight: 'bold' }}>Sl/No</TableCell>
              
                <TableCell sx={{ color: '#fff', fontWeight: 'bold' }}>Rating</TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 'bold' }}>Comment</TableCell>
                <TableCell sx={{ color: '#fff', fontWeight: 'bold' }}>Date</TableCell>
                
              </TableRow>
            </TableHead>
            <TableBody>
              {filtered.length > 0 ? (
                filtered.map((fb, idx) => (
                  <TableRow key={fb._id} hover>
                    <TableCell>{idx+1}</TableCell>
                    <TableCell>        
                      <Rating value={fb.rating} readOnly precision={0.5} />
                    </TableCell>
                    <TableCell>{fb.comment}</TableCell>
                    <TableCell> {fb.date ? new Date(fb.date).toLocaleDateString() : "N/A"}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={7} align="center">
                    No feedback available.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>

       
      </Box>
    </Box>
  );
}
