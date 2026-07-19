import React, { useState, useEffect } from 'react';
import '../../CSS/dashboard.css';
import {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TextField,
  Avatar,
  Typography,
  Button,
  Paper,
  Box,
  Grid,
  IconButton,
} from '@mui/material';
import Header from '../Header';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

export default function Managepet() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [pet, setPet] = useState([]);
  const host = 'http://localhost:7300';

  useEffect(() => {
    axios.get(`${host}/pet/get`)
      .then((res) => {
        setPet(res.data || []);
      })
      .catch((err) => {
        console.error('Error fetching pets:', err);
      });
  }, []);

  const handleUpdate = (id) => {
    navigate(`/Upet/${id}`);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this pet?')) {
      try {
        await axios.delete(`${host}/pet/delete/${id}`);
        setPet(prev => prev.filter(p => p._id !== id));
      } catch (error) {
        console.error('Delete error:', error);
      }
    }
  };

  const filteredPets = pet.filter((p) =>
    Object.values(p).some((val) =>
      String(val).toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  return (
    <div className="dashboard">
      <Header />
      <Box sx={{ padding: 3, marginTop: 8 }}>
        <Paper elevation={3} sx={{ p: 3, borderRadius: 2, overflow: 'hidden' }}>
          <Grid container justifyContent="space-between" alignItems="center" spacing={2}>
            <Grid item xs={12} md={6}>
              <Typography variant="h5" fontWeight={600}>
                Manage Pets
              </Typography>
            </Grid>
            <Grid item xs={12} md="auto">
              <Link to="/addpet" style={{ textDecoration: 'none' }}>
                <Button variant="contained" color="primary">
                  Add Pet
                </Button>
              </Link>
            </Grid>
          </Grid>

          <Box mt={3}>
            <TextField
              label="Search Pets"
              variant="outlined"
              fullWidth
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </Box>

          <Box mt={3} sx={{ overflowX: 'auto' }}>
            <Table size="small" sx={{ minWidth: 1100 }}>
              <TableHead sx={{ backgroundColor: '#f0f0f0' }}>
                <TableRow>
                  {[
                    'Sl/No',
                    'Image',
                    'Name',
                    'Breed',
                    'Price',
                    'Age',
                    'Gender',
                    'Vaccination',   // ✅ Added column
                    'Description',
                    'Status',
                    'DOB',
                    'Action',
                  ].map((head) => (
                    <TableCell key={head} sx={{ fontWeight: 'bold', whiteSpace: 'nowrap' }}>
                      {head}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>

              <TableBody>
                {filteredPets.map((pet, index) => (
                  <TableRow key={pet._id || index} hover>
                    <TableCell>{index + 1}</TableCell>

                    <TableCell>
                      <Avatar
                        src={`${host}/upload/${pet.image}`}
                        alt={pet.name}
                        variant="rounded"
                        sx={{ width: 56, height: 56 }}
                        onError={(e) => (e.target.src = 'https://via.placeholder.com/56')}
                      />
                    </TableCell>

                    <TableCell>{pet.name}</TableCell>
                    <TableCell>{pet.breed}</TableCell>
                    <TableCell>{pet.price}</TableCell>
                    <TableCell>{pet.age}</TableCell>
                    <TableCell>{pet.gender}</TableCell>
                    <TableCell>{pet.vaccination || '-'}</TableCell> {/* ✅ Show vaccination */}
                    <TableCell
                      sx={{
                        maxWidth: 150,
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {pet.description}
                    </TableCell>
                    <TableCell>{pet.adoptstatus}</TableCell>
                    <TableCell>{new Date(pet.DOB).toLocaleDateString()}</TableCell>

                    <TableCell>
                      <IconButton color="primary" onClick={() => handleUpdate(pet._id)}>
                        <EditIcon />
                      </IconButton>
                      <IconButton color="error" onClick={() => handleDelete(pet._id)}>
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}

                {filteredPets.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={12} align="center">
                      No pets found.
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
