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
  Typography,
  Toolbar,
  TextField
} from "@mui/material";
import Sidebar from '../Component/Sidebar';
import Header from '../Component/Header';
import axios from 'axios';

export default function PatientHistory() {
  const [appointments, setAppointments] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const token = JSON.parse(localStorage.getItem('VetToken'));
      const res = await axios.get("http://localhost:7300/appointment/get", {
        headers: { 'auth-token': token }
      });
      setAppointments(res.data || []);
    } catch (err) {
      console.error("Failed to fetch appointments", err);
      setAppointments([]);
    }
  };

  // Filter only completed appointments for this vet
  const completedAppointments = appointments.filter(appt => appt.status === "Completed");

  // Apply search on completed appointments
  const filteredAppointments = completedAppointments.filter((appt) =>
    Object.values(appt)
      .join(" ")
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
  );

  return (
    <Box sx={{ display: "flex" }}>
      <Sidebar />
      <Box component="main" sx={{ flexGrow: 1, p: 3, backgroundColor: "#f4f6f8", minHeight: "100vh" }}>
        <Header />
        <Toolbar />
        <Typography variant="h5" sx={{ mb: 3, fontWeight: "bold", color: "#333" }}>
          Patient History
        </Typography>

        <Box sx={{ mb: 3 }}>
          <TextField
            label="Search patient..."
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
                <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>Reason</TableCell>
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
                    <TableCell>{appt.reason}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={7} align="center">
                    No patient history found.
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
