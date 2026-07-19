import React, { useState, useEffect } from 'react';
import '../CSS/dashboard.css';
import {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TextField,
  Typography,
  Button,
  Paper,
  Box,
  Grid,
  IconButton,
} from '@mui/material';
import Header from './Header';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

export default function Veterinaryc() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [users, setUsers] = useState([]);
  const [count, setCount] = useState(false);
  const host = 'http://localhost:7300';

  useEffect(() => {
    axios.get(`${host}/user/veterinary`)
      .then((res) => {
        setUsers(res.data || []);
      })
      .catch((err) => {
        console.error('Error fetching users:', err);
      });
  }, [count]);

  const handleStatusUpdate = (id, newStatus) => {
  axios.put(`${host}/user/updateStatus/${id}`, { status: newStatus })
    .then(() => {
      setCount(prev => !prev); // Refresh data
    })
    .catch(err => {
      console.error("Error updating status:", err);
    });
};

  const filteredUsers = users.filter((user) =>
    Object.values(user).some((val) =>
      String(val).toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  return (
    <div className="dashboard">
      <Header />
      <Box sx={{ padding: 3,  marginTop:8  }}>
        <Paper elevation={3} sx={{ p: 3, borderRadius: 2, overflow: 'hidden' }}>
          <Grid container justifyContent="space-between" alignItems="center" spacing={2}>
            <Grid item xs={12} md={6}>
              <Typography variant="h5" fontWeight={600}>
                Manage Verernary
              </Typography>
            </Grid>
          </Grid>

          {/* <Box mt={3}>
            <TextField
              label="Search Users"
              variant="outlined"
              fullWidth
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </Box> */}

          <Box mt={3} sx={{ overflowX: 'auto' }}>
            <Table size="large" sx={{ minWidth: 1000 }}>
              <TableHead sx={{ backgroundColor: '#f0f0f0' }}>
                <TableRow>
                  {['Sl/No', 'Name', 'Phone', 'Email', 'Date', 'Actions'].map((head) => (
                    <TableCell key={head} sx={{ fontWeight: 'bold', whiteSpace: 'nowrap' }}>
                      {head}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>

              <TableBody>
                {filteredUsers.map((user, index) => (
                  <TableRow key={user._id || index} hover>
                    <TableCell>{index + 1}</TableCell>
                    <TableCell>{user.name}</TableCell>
                    <TableCell>{user.phone}</TableCell>
                    <TableCell>{user.email}</TableCell>
                  
                    <TableCell>{new Date(user.date).toLocaleDateString()}</TableCell>
                   <TableCell>
  {user.status === "accept" ? (
    <Typography variant="body2" sx={{ color: "green", fontWeight: "bold" }}>
      Accepted
    </Typography>
  ) : user.status === "reject" ? (
    <Typography variant="body2" sx={{ color: "red", fontWeight: "bold" }}>
      Rejected
    </Typography>
  ) : (
    <>
      <Button
        variant="contained"
        size="small"
        color="success"
        onClick={() => handleStatusUpdate(user._id, "accept")}
        sx={{ mr: 1 }}
      >
        Accept
      </Button>
      <Button
        variant="contained"
        size="small"
        color="error"
        onClick={() => handleStatusUpdate(user._id, "reject")}
      >
        Reject
      </Button>
    </>
  )}
</TableCell>
                  </TableRow>
                ))}

                {filteredUsers.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={8} align="center">
                      No Veternary found.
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
