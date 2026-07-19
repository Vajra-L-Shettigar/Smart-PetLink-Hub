import React, { useState } from 'react';
import {
  Container,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Box
} from '@mui/material';
import axios from 'axios';
import { useNavigate,Link } from 'react-router-dom';
import image from '../assets/bg.png';

export default function Register() {
  const navigate = useNavigate();
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    password: '',
    role: 'veterinari',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Real-time restrictions
    // if (name === 'name' && /[^a-zA-Z\s]/.test(value)) return;
    if (name === 'phone' && /[^0-9]/.test(value)) return;

    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: '' });
  };

  const validate = () => {
    const tempErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9]{10}$/;

    if (!formData.name.trim()) {
      tempErrors.name = 'Name is required';
    }
    //  else if (!/^[A-Za-z\s]+$/.test(formData.name.trim())) {
    //   tempErrors.name = 'Name must contain only letters';
    // }

    if (!formData.phone) tempErrors.phone = 'Phone is required';
    else if (!phoneRegex.test(formData.phone)) tempErrors.phone = 'Invalid phone number';

    if (!formData.email) tempErrors.email = 'Email is required';
    else if (!emailRegex.test(formData.email)) tempErrors.email = 'Invalid email address';

    if (!formData.password) tempErrors.password = 'Password is required';

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    try {
      const res = await axios.post('http://localhost:7300/user/role', formData);
      alert(res.data.message);
      if (res.data.success) {
        navigate('/login');
      }
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        backgroundImage: `url(${image})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <Container maxWidth="sm">
        <Card sx={{ borderRadius: 3, boxShadow: 4 }}>
          <CardContent sx={{ p: 5 }}>
            <Typography variant="h4" align="center" gutterBottom>
              Register
            </Typography>

            <TextField
              label="Full Name"
              name="name"
              fullWidth
              variant="outlined"
              margin="normal"
              value={formData.name}
              onChange={handleChange}
              error={!!errors.name}
              helperText={errors.name}
            />

            <TextField
              label="Phone"
              name="phone"
              fullWidth
              variant="outlined"
              margin="normal"
              value={formData.phone}
              onChange={handleChange}
              error={!!errors.phone}
              helperText={errors.phone}
            />

            <TextField
              label="Email"
              name="email"
              type="email"
              fullWidth
              variant="outlined"
              margin="normal"
              value={formData.email}
              onChange={handleChange}
              error={!!errors.email}
              helperText={errors.email}
            />

            <TextField
              label="Password"
              name="password"
              type="password"
              fullWidth
              variant="outlined"
              margin="normal"
              value={formData.password}
              onChange={handleChange}
              error={!!errors.password}
              helperText={errors.password}
            />

            <Box mt={3} textAlign="center">
              <Button
                onClick={handleSubmit}
                variant="contained"
                size="large"
                color="success"
              >
                Register
              </Button>
            </Box>
            <p> Already have an account?<Link to='/login' >Login </Link>  </p>

          </CardContent>
        </Card>
      </Container>
    </Box>
  );
}
