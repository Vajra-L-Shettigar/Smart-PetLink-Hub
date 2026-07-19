import React, { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Grid,
  Typography,
  TextField,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Avatar,
  Button
} from '@mui/material';
import Header from '../Header';
import axios from 'axios';

export default function AdoptionR() {
  const [requests, setRequests] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const host = 'http://localhost:7300';

  useEffect(() => {
    axios.get(`${host}/adoption/get`)
      .then((res) => {
        setRequests(res.data || []);
        console.log(res.data,"llll")
      })
      .catch((err) => {
        console.error('Error fetching adoption requests:', err);
      });
  }, []);

  const filteredRequests = requests.filter((req) =>
    Object.values(req).some((val) =>
      String(val).toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const handleStatusChange = async (id, newStatus) => {
  // alert(id);
  if (window.confirm(`Are you sure you want to mark as ${newStatus}?`)) {
    try {
      await axios.put(`${host}/adoption/update/${id}`, { status: newStatus });
      // Refresh data after update
      setRequests((prev) =>
        prev.map((req) =>
          req._id === id ? { ...req, status: newStatus } : req
        )
      );
    } catch (error) {
      console.error('Failed to update status:', error);
    }
  }
};


  return (
    <div className="dashboard">
      <Header />
      <Box sx={{ padding: 3, marginTop: 8 }}>
        <Paper elevation={3} sx={{ p: 3, borderRadius: 2, overflow: 'hidden' }}>
          <Grid container justifyContent="space-between" alignItems="center" spacing={2}>
            <Grid item xs={12} md={6}>
              <Typography variant="h5" fontWeight={600}>
                Adoption Requests
              </Typography>
            </Grid>
          </Grid>

          <Box mt={3}>
            <TextField
              label="Search Requests"
              variant="outlined"
              fullWidth
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </Box>

          <Box mt={3} sx={{ overflowX: 'auto' }}>
            <Table size="small" sx={{ minWidth: 1000 }}>
              <TableHead sx={{ backgroundColor: '#f0f0f0' }}>
                <TableRow>
                  {['Sl/No', 'Pet Image', 'Pet Name', 'User Name', 'Phone', 'Address', 'Reason', 'Status', 'Date', 'Action'].map((head) => (
                    <TableCell key={head} sx={{ fontWeight: 'bold', whiteSpace: 'nowrap' }}>
                      {head}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>

              <TableBody>
                {filteredRequests.map((req, index) => (
                  <TableRow key={req._id || index} hover>
                    <TableCell>{index + 1}</TableCell>

                    <TableCell>
                      <Avatar
                        src={`${host}/upload/${req.petId?.image}`}
                        alt={req.petId?.name}
                        variant="rounded"
                        sx={{ width: 56, height: 56 }}
                        onError={(e) => (e.target.src = 'https://via.placeholder.com/56')}
                      />
                    </TableCell>

                    <TableCell>{req.petId?.name || 'N/A'}</TableCell>
                    <TableCell>{req.name}</TableCell>
                    <TableCell>{req.phone}</TableCell>
                    <TableCell>{req.address}</TableCell>
                    
                    <TableCell sx={{ maxWidth: 200, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {req.reason}
                    </TableCell>
                    <TableCell>{req.status}</TableCell>
                    <TableCell>{new Date(req.date).toLocaleDateString()}</TableCell>
                    <TableCell>
                    {req.status === 'Pending' && (
                      <>
                        <Button
                          size="small"
                          color="success"
                          onClick={() => handleStatusChange(req._id, 'Approved')}
                        >
                          Approve
                        </Button>
                        <Button
                          size="small"
                          color="error"
                          onClick={() => handleStatusChange(req._id, 'Rejected')}
                          sx={{ ml: 1 }}
                        >
                          Reject
                        </Button>
                      </>
                    )}

                    {req.status === 'Approved' && (
                      <>
                        <Button
                          size="small"
                          color="primary"
                          onClick={() => handleStatusChange(req._id, 'Paid')}
                        >
                          Mark as Paid
                        </Button>
                        <Button
                          size="small"
                          color="warning"
                          onClick={() => handleStatusChange(req._id, 'Cancelled')}
                          sx={{ ml: 1 }}
                        >
                          Cancel
                        </Button>
                      </>
                    )}

                    {req.status === 'Rejected' && (
                      <Typography color="error">Rejected</Typography>
                    )}

                    {req.status === 'Paid' && (
                      <Typography color="success.main">Completed</Typography>
                    )}

                    {req.status === 'Cancelled' && (
                      <Typography color="warning.main">Cancelled</Typography>
                    )}
                  </TableCell>

                  </TableRow>
                ))}

                {filteredRequests.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={9} align="center">
                      No adoption requests found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </Box>
        </Paper>
      </Box>
    </div>
  );
}
