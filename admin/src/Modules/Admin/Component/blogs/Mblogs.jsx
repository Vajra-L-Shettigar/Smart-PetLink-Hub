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

export default function Mblogs() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [blogs, setBlogs] = useState([]);
  const host = 'http://localhost:7300';

  useEffect(() => {
    axios.get(`${host}/blog/get`)
      .then((res) => {
        setBlogs(res.data || []);
      })
      .catch((err) => {
        console.error('Error fetching blogs:', err);
      });
  }, []);

  const handleUpdate = (id) => {
    navigate(`/upblog/${id}`);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this blog?')) {
      try {
        await axios.delete(`${host}/blog/delete/${id}`);
        setBlogs(prev => prev.filter(blog => blog._id !== id));
      } catch (error) {
        console.error('Delete error:', error);
      }
    }
  };

  const filteredBlogs = blogs.filter((blog) =>
    Object.values(blog).some((val) =>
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
                Manage Blogs
              </Typography>
            </Grid>
            <Grid item xs={12} md="auto">
              <Link to="/addblog" style={{ textDecoration: 'none' }}>
                <Button variant="contained" color="primary">
                  Add Blog
                </Button>
              </Link>
            </Grid>
          </Grid>

          <Box mt={3}>
            <TextField
              label="Search Blogs"
              variant="outlined"
              fullWidth
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </Box>

          <Box mt={3} sx={{ overflowX: 'auto' }}>
            <Table size="small" sx={{ minWidth: 1000 }}>
              <TableHead sx={{ backgroundColor: '#f0f0f0' }}>
                <TableRow>
                  {['Sl/No', 'Image', 'Title', 'Content',  'Date', 'Action'].map((head) => (
                    <TableCell key={head} sx={{ fontWeight: 'bold', whiteSpace: 'nowrap' }}>
                      {head}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>

              <TableBody>
                {filteredBlogs.map((blog, index) => (
                  <TableRow key={blog._id || index} hover>
                    <TableCell>{index + 1}</TableCell>

                    <TableCell>
                      <Avatar
                        src={`${host}/upload/${blog.image}`}
                        alt={blog.title}
                        variant="rounded"
                        sx={{ width: 56, height: 56 }}
                        onError={(e) => (e.target.src = 'https://via.placeholder.com/56')}
                      />
                    </TableCell>

                    <TableCell>{blog.title}</TableCell>
                    <TableCell sx={{ maxWidth: 200, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {blog.content}
                    </TableCell>
                
                    <TableCell>{new Date(blog.date).toLocaleDateString()}</TableCell>

                    <TableCell>
                      <IconButton color="primary" onClick={() => handleUpdate(blog._id)}>
                        <EditIcon />
                      </IconButton>
                      <IconButton color="error" onClick={() => handleDelete(blog._id)}>
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}

                {filteredBlogs.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={8} align="center">
                      No blogs found.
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
