import React, { useEffect, useState } from 'react';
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
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import Header from './Header';

export default function LostFound() {
  const [searchTerm, setSearchTerm] = useState('');
  const [lostPets, setLostPets] = useState([]);
  const navigate = useNavigate();
  const host = 'http://localhost:7300';

  const [open, setOpen] = useState(false)

  useEffect(() => {
    axios.get(`${host}/lost/get`)
      .then((res) => {
        setLostPets(res.data || []);
        setOpen(false)
      })
      .catch((err) => {
        console.error('Error fetching lost pets:', err);
      });
  }, [open]);



  const filtered = lostPets.filter((item) =>
    Object.values(item).some((val) =>
      String(val).toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

    const handleStatusChange = async (id, newStatus) => {
  // alert(id);
  if (window.confirm(`Are you sure you want to mark as ${newStatus}?`)) {
    try {
      await axios.put(`${host}/lost/update/${id}`, { status: newStatus });
      setOpen(true)

      // Refresh data after update
      setLostPets((prev) =>
        prev.map((pet) =>
          pet._id === id ? { ...pet, status: newStatus } : pet
        )
      );
      setOpen(true)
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
          <Grid container justifyContent="space-between" alignItems="center">
            <Grid item>
              <Typography variant="h5" fontWeight={600}>
                Lost & Found Pets
              </Typography>
            </Grid>
           
          </Grid>

          <Box mt={3}>
            <TextField
              label="Search Lost Pets"
              variant="outlined"
              fullWidth
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </Box>

          <Box mt={3} sx={{ overflowX: 'auto' }}>
            <Table size="small" sx={{ minWidth: 1000 }}>
              <TableHead sx={{ backgroundColor: '#f0f0f0' }}>
                <TableRow>
                  <TableCell><strong>Si/No</strong></TableCell>
                  <TableCell><strong>Subject</strong></TableCell>
                  <TableCell><strong>Contact</strong></TableCell>
                  <TableCell><strong>Address</strong></TableCell>
                  <TableCell><strong>Description</strong></TableCell>
                  <TableCell><strong>Image</strong></TableCell>
                  <TableCell><strong>Date</strong></TableCell>
                  <TableCell><strong>Action</strong></TableCell>

                
                </TableRow>
              </TableHead>
              <TableBody>
                {filtered.map((pet, index) => (
                  <TableRow key={pet._id}>
                    <TableCell>{index + 1}</TableCell>
                    <TableCell>{pet.subject}</TableCell>
                    <TableCell>{pet.contact}</TableCell>
                    <TableCell>{pet.address}</TableCell>
                    <TableCell>{pet.description}</TableCell>
                    
                    <TableCell>
                      {pet.image ? (
                        <img src={`${host}/upload/${pet.image}`} alt="pet" width={60} height={50} style={{ objectFit: 'cover', borderRadius: 4 }} />
                      ) : (
                        'No image'
                      )}
                    </TableCell>
                    <TableCell>{new Date(pet.date).toLocaleDateString()}</TableCell>
                <TableCell>
  {pet.status === 'Approved' ? (
    <Button
      variant="contained"
      color="primary"
      size="small"
      onClick={() => handleStatusChange(pet._id, 'Completed')}
    >
      Complete
    </Button>
  ) : pet.status === 'Reject' ? (
    <Typography color="error" fontWeight={500}>
      Rejected
    </Typography>
  ) : pet.status === 'Completed' ? (
    <Typography color="success.main" fontWeight={500}>
      Completed
    </Typography>
  ) : (
    <>
      <Button
        variant="contained"
        color="success"
        size="small"
        onClick={() => handleStatusChange(pet._id, 'Approved')}
        sx={{ mr: 1 }}
      >
        Accept
      </Button>
      <Button
        variant="contained"
        color="error"
        size="small"
        onClick={() => handleStatusChange(pet._id, 'Reject')}
      >
        Reject
      </Button>
    </>
  )}
</TableCell>

                  
                  </TableRow>
                ))}

                {filtered.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={8} align="center">
                      No records found.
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
