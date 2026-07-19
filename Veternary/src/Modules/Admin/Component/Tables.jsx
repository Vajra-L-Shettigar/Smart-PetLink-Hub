import React, { useState } from 'react';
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
import Sidebar from './Sidebar';
import Header from './Header';

const contacts = [
  { name: "Angela Moss", role: "Marketing Manager", company: "Highspeed Studios", email: "angelamoss@mail.com" },
  { name: "Ahmad Zayn", role: "Photographer", company: "Audio Video Teams", email: "ahmadzayn@mail.com" },
  { name: "Brian Connor", role: "Creative Director", company: "Crimson Guard Studios", email: "brianconnor@mail.com" },
];

export default function Tables() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredContacts = contacts.filter((contact) =>
    Object.values(contact).some((val) =>
      val.toLowerCase().includes(searchQuery.toLowerCase())
    )
  );

  return (
    <Box sx={{ display: "flex" }}>
      <Sidebar />
      <Box component="main" sx={{ flexGrow: 1, p: 3, backgroundColor: "#f4f6f8", minHeight: "100vh" }}>
        <Header />
        <Toolbar />

        <Typography variant="h5" sx={{ mb: 3, fontWeight: "bold", color: "#333" }}>
          Contacts List
        </Typography>

        {/* Search Field */}
        <Box sx={{ mb: 3 }}>
          <TextField
            label="Search contacts..."
            variant="outlined"
            fullWidth
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </Box>

        {/* Table Section */}
        <TableContainer component={Paper} sx={{ borderRadius: 4, boxShadow: 3 }}>
          <Table>
            <TableHead sx={{ backgroundColor: "#6200ea" }}>
              <TableRow>
                <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>Name</TableCell>
                <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>Role</TableCell>
                <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>Company</TableCell>
                <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>Email</TableCell>
                <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredContacts.length > 0 ? (
                filteredContacts.map((contact, index) => (
                  <TableRow key={index} hover>
                    <TableCell>{contact.name}</TableCell>
                    <TableCell>{contact.role}</TableCell>
                    <TableCell>{contact.company}</TableCell>
                    <TableCell>{contact.email}</TableCell>
                    <TableCell>
                      <IconButton color="primary" size="small" sx={{ mr: 1 }}>
                        <EditIcon fontSize="small" />
                      </IconButton>
                      <IconButton color="error" size="small">
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} align="center">
                    No contacts found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Add Contact Button */}
        <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 4 }}>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            sx={{
              borderRadius: 2,
              fontSize: "1rem",
              textTransform: "none",
              px: 4,
              py: 1.2,
              backgroundColor: "#6200ea",
              "&:hover": {
                backgroundColor: "#4b00b5",
              },
            }}
          >
            Add Contact
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
