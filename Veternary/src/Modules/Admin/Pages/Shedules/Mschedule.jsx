import React, { useState, useEffect } from 'react';
import {
  Box,
  Grid,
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
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import Sidebar from '../../Component/Sidebar';
import Header from '../../Component/Header';
import { Link } from 'react-router-dom';
import axios from 'axios';

// Dummy data representing schedules
const schedules = [
  {
    vetId: "64ae12ddc3e123a7b90d55e4",
    availableDays: "Monday",
    timeSlots: "9:00 AM - 11:00 AM",
    status: "Available",
    date: "2025-05-22"
  },
  {
    vetId: "d",
    availableDays: "d",
    timeSlots: "j",
    status: "jj",
    date: "jj"
  }
];

export default function Mschedule() {
  const [searchQuery, setSearchQuery] = useState("");
  const [schedule,setShedule]=useState([])

    useEffect(() => {
        const token = JSON.parse(localStorage.getItem('VetToken'));
    axios.get(`http://localhost:7300/schedule/get` , {
      headers: {
        'auth-token': token,
      }})
      .then((res) => {
        setShedule(res.data || []);
      })
      .catch((err) => {
        console.error('Error fetching pets:', err);
      });
  }, []);


  const handleDelete = async (id) => {
  const confirm = window.confirm("Are you sure you want to delete this schedule?");
  if (!confirm) return;

  const token = JSON.parse(localStorage.getItem("VetToken"));
  try {
    await axios.delete(`http://localhost:7300/schedule/delete/${id}`);
    // Remove deleted schedule from state
    setShedule(schedule.filter((item) => item._id !== id));
  } catch (error) {
    console.error("Error deleting schedule:", error);
  }
};


  const filteredSchedules = schedule.filter((schedule) =>
    Object.values(schedule).some((val) =>
      val.toString().toLowerCase().includes(searchQuery.toLowerCase())
    )
  );

  return (
    <Box sx={{ display: "flex" }}>
      <Sidebar />
      <Box component="main" sx={{ flexGrow: 1, p: 3, backgroundColor: "#f4f6f8", minHeight: "100vh" }}>
        <Header />
        <Toolbar />

        <Typography variant="h5" sx={{ mb: 3, fontWeight: "bold", color: "#333" }}>
          Schedule List
        </Typography>

        {/* Search Input */}
        <Box sx={{ mb: 3 }}>
          <TextField
            label="Search schedule..."
            variant="outlined"
            fullWidth
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </Box>

        {/* Table Section */}
        <TableContainer component={Paper} sx={{ borderRadius: 4, boxShadow: 3 }}>
          <Table>
           <TableHead sx={{ backgroundColor: "#01550d" }}>
  <TableRow>
    <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>Available Days</TableCell>
    <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>Time Slots</TableCell>
    <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>Status</TableCell>
    <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>Actions</TableCell>
  </TableRow>
</TableHead>

            <TableBody>
              {filteredSchedules.length > 0 ? (
                filteredSchedules.map((schedule, index) => (
                  <TableRow key={index} hover>
                    
                    <TableCell>{schedule.availableDays}</TableCell>
                    <TableCell>{schedule.timeSlots}</TableCell>
                    <TableCell>{schedule.status}</TableCell>
                 
                    <TableCell>
                     <Link to={`/Update/${schedule._id}`}>
                <IconButton color="primary" size="small" sx={{ mr: 1 }}>
                  <EditIcon fontSize="small" />
                </IconButton>
              </Link>

              <IconButton color="error" size="small" onClick={() => handleDelete(schedule._id)}>
                <DeleteIcon fontSize="small" />
              </IconButton>

                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} align="center">
                    No schedules found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Add Schedule Button */}
       <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 4 }}>
  <Link to="/addShedule" >
    <Button
      variant="contained"
      startIcon={<AddIcon />}
      sx={{
        borderRadius: 2,
        fontSize: "1rem",
        textTransform: "none",
        px: 4,
        py: 1.2,
        backgroundColor: "#01550d",
        "&:hover": {
          backgroundColor: "#01550d",
        },
      }}
    >
      Add Schedule
    </Button>
  </Link>
</Box>

      </Box>
    </Box>
  );
}
