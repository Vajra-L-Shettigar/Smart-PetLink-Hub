import React, { useState, useEffect } from 'react';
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
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import Sidebar from '../Component/Sidebar';
import Header from '../Component/Header';
import axios from 'axios';

export default function Appointment() {
  const [appointments, setAppointments] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetchAppointments();
  }, []);

const fetchAppointments = async () => {
  try {
    const token = JSON.parse(localStorage.getItem('VetToken'));
    const res = await axios.get("http://localhost:7300/appointment/get", {
      headers: {
        'auth-token': token,
      }
    });
    console.log("API Response:....", res.data); // Just for debugging
    setAppointments(res.data || []); // ✅ Fix here
  } catch (err) {
    console.error("Failed to fetch appointments", err);
    setAppointments([]);
  }
};




  const filteredAppointments = appointments.filter((appt) =>
    Object.values(appt)
      .join(" ")
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
  );


  const handleStatusChange = async (id, newStatus) => {
  try {
    const token = JSON.parse(localStorage.getItem('VetToken'));
    await axios.put(`http://localhost:7300/appointment/updatestatus/${id}`, {
      status: newStatus,
    });
    fetchAppointments(); // refresh the list after status update
  } catch (err) {
    console.error("Failed to update status", err);
  }
};


  return (
    <Box sx={{ display: "flex" }}>
      <Sidebar />
      <Box component="main" sx={{ flexGrow: 1, p: 3, backgroundColor: "#f4f6f8", minHeight: "100vh" }}>
        <Header />
        <Toolbar />
        <Typography variant="h5" sx={{ mb: 3, fontWeight: "bold", color: "#333" }}>
          Appointments
        </Typography>

        <Box sx={{ mb: 3 }}>
          <TextField
            label="Search appointments..."
            variant="outlined"
            fullWidth
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </Box>

        <TableContainer component={Paper} sx={{ borderRadius: 4, boxShadow: 3 }}>
          <Table>
            <TableHead sx={{ backgroundColor: "#01550d" }}>
              <TableRow>
                <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>Sl/No</TableCell>
                <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>Name</TableCell>
                <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>Phone</TableCell>
                <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>Address</TableCell>
                <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>Breed</TableCell>
                <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>Date</TableCell>
                <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>Time</TableCell>

                <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>Status</TableCell>
                <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>Reason</TableCell>
                <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>Date</TableCell>
                <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredAppointments.length > 0 ? (
                filteredAppointments.map((appt, index) => (
                  <TableRow key={index} hover>
                    <TableCell>{index+1}</TableCell>
                    <TableCell>{appt.name}</TableCell>
                    <TableCell>{appt.phone}</TableCell>
                    <TableCell>{appt.address}</TableCell>
                    <TableCell>{appt.breed}</TableCell>
                    <TableCell>{new Date(appt.appointdate).toLocaleDateString()}</TableCell>
                    <TableCell>{appt.time}</TableCell>
                    <TableCell>{appt.status}</TableCell>
                    <TableCell>{appt.reason}</TableCell>
                    <TableCell>{new Date(appt.date).toLocaleDateString()}</TableCell>
                   <TableCell>
  {appt.status === "Pending" ? (
    <>
      <Button onClick={() => handleStatusChange(appt._id, "Accepted")} size="small" variant="contained" color="success" sx={{ mr: 1 }}>
        Accept
      </Button><br/><br/>
      <Button onClick={() => handleStatusChange(appt._id, "Rejected")} size="small" variant="contained" color="error">
        Reject
      </Button>
    </>
  ) : appt.status === "Accepted" ? (
    <>
      <Button onClick={() => handleStatusChange(appt._id, "Paid")} size="small" variant="contained" color="primary" sx={{ mr: 1 }}>
        Paid
      </Button><br/> <br/>
      <Button onClick={() => handleStatusChange(appt._id, "Rejected")} size="small" variant="contained" color="error">
        Reject
      </Button>
    </>
  ) : appt.status === "Paid" ? (
    <Button onClick={() => handleStatusChange(appt._id, "Completed")} size="small" variant="contained" color="secondary">
      Complete
    </Button>
  ) : (
    <Typography variant="body2" color="textSecondary">
      {appt.status}
    </Typography>
  )}
</TableCell>

                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={8} align="center">
                    No appointments found.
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
