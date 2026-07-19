import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../CSS/dashboard.css';
import {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TextField,
  Paper,
  Typography
} from '@mui/material';
import Header from './Header'; // Replace with your header if needed

export default function Enquiry() {
  const [searchTerm, setSearchTerm] = useState('');
  const [enquiries, setEnquiries] = useState([]);

  const host = 'http://localhost:7300';

  useEffect(() => {
    const fetchEnquiries = async () => {
      try {
        const response = await axios.get(`${host}/enquiry/get`);
        setEnquiries(response.data);
      } catch (error) {
        console.error('Error fetching enquiries:', error);
      }
    };

    fetchEnquiries();
  }, []);

  const filteredEnquiries = enquiries.filter((item) =>
    item.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.subject?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.message?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    new Date(item.date).toLocaleDateString().includes(searchTerm)
  );

  return (
    <div className="dashboard">
      <Header /><br/><br/><br/><br/><br/>

      <section className="table-section">
        <Typography variant="h5" gutterBottom>
          Enquiries
        </Typography>
        <TextField
          label="Search"
          variant="outlined"
          fullWidth
          margin="normal"
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <Paper elevation={3}>
          <Table>
            <TableHead>
              <TableRow>
              <TableCell>Sl/No</TableCell>
                <TableCell>Name</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Subject</TableCell>
                <TableCell>Message</TableCell>
                <TableCell>Date</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredEnquiries.map((item, index) => (
                <TableRow key={index}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>{item.name}</TableCell>
                  <TableCell>{item.email}</TableCell>
                  <TableCell>{item.subject}</TableCell>
                  <TableCell>{item.message}</TableCell>
                  <TableCell>{new Date(item.date).toLocaleDateString()}</TableCell>
                </TableRow>
              ))}
              {filteredEnquiries.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} align="center">
                    No enquiries found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </Paper>
      </section>
    </div>
  );
}
