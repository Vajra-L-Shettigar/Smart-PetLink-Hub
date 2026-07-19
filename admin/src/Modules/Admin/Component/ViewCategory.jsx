import React, { useState, useEffect } from 'react';
import '../CSS/dashboard.css'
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
import Header from '../Component/Header';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import Sidebar from './Sidebar';

export default function ViewCategory() {
 const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [Category, setCategory] = useState([]);
  const host = 'http://localhost:7300';

  useEffect(() => {
    axios.get(`${host}/category/getcat`)
      .then((res) => {
        setCategory(res.data || []);
      })
      .catch((err) => {
        console.error('Error fetching category:', err);
      });
  }, []);

  const handleUpdate = (id) => {
    navigate(`/UptCategory/${id}`);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this category?')) {
      try {
        await axios.delete(`${host}/category/deletedata/${id}`);
        setCategory(prev => prev.filter(category => category._id !== id));
      } catch (error) {
        console.error('Delete error:', error);
      }
    }
  };

  const filteredcategory = Category.filter((category) =>
    Object.values(category).some((val) =>
      String(val).toLowerCase().includes(searchTerm.toLowerCase())
    )
  );
  return (
  <div className="dashboard">
      <Header />
      <Sidebar/>
      <Box sx={{ padding: 3, marginTop: 8 }}>
        <Paper elevation={3} sx={{ p: 3, borderRadius: 2, overflow: 'hidden' }}>
          <Grid container justifyContent="space-between" alignItems="center" spacing={2}>
            <Grid item xs={12} md={6}>
              <Typography variant="h5" fontWeight={600}>
                Manage Category
              </Typography>
            </Grid>
            <Grid item xs={12} md="auto">
              <Link to="/category" style={{ textDecoration: 'none' }}>
                <Button variant="contained" color="primary">
                  Add Category
                </Button>
              </Link>
            </Grid>
          </Grid>

          <Box mt={3}>
            <TextField
              label="Search Category"
              variant="outlined"
              fullWidth
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </Box>

          <Box mt={3} sx={{ overflowX: 'auto' }}>
            <Table size="small" sx={{ minWidth: 1000 }}>
              <TableHead sx={{ backgroundColor: '#f0f0f0' }}>
                <TableRow>
                  {['Sl/No','name','description','Action'].map((head) => (
                    <TableCell key={head} sx={{ fontWeight: 'bold', whiteSpace: 'nowrap' }}>
                      {head}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>

              <TableBody>
                {filteredcategory.map((category, index) => (
                  <TableRow key={category._id || index} hover>
                    <TableCell>{index + 1}</TableCell>

                    <TableCell>{category.name}</TableCell>
                    <TableCell sx={{ maxWidth: 200, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {category.description}
                    </TableCell>
                    <TableCell>
                      <IconButton color="primary" onClick={() => handleUpdate(category._id)}>
                        <EditIcon />
                      </IconButton>
                      <IconButton color="error" onClick={() => handleDelete(category._id)}>
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}

                {filteredcategory.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={8} align="center">
                      No category found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </Box>
        </Paper>
      </Box>
    </div>
  )
}
