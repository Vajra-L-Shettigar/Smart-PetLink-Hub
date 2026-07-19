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
import '../CSS/login.css'; // Import your CSS file for styling
import image from '../assets/bg.png';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Login() {
  const navigate = useNavigate();
  const [userToken, setUserToken] = useState(null);
  const [errors, setErrors] = useState({});
  const [userInfo, setUserInfo] = useState({
    email: '',
    password: '',
    role: 'admin',
  });

  const HandleChange = (e) => {
    setUserInfo({ ...userInfo, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' }); // clear error on change
  };

  const validate = () => {
    let tempErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!userInfo.email) {
      tempErrors.email = 'Email is required';
    } else if (!emailRegex.test(userInfo.email)) {
      tempErrors.email = 'Enter a valid email address';
    }

    if (!userInfo.password) {
      tempErrors.password = 'Password is required';
    } 

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const HandleSubmit = async () => {
    if (!validate()) return;

    try {
      const res = await axios.post('http://localhost:7300/user/login', userInfo);
      alert(res.data.message);
      if (res.data.success) {
        localStorage.setItem('AdminToken', JSON.stringify(res.data.adminTocken));
        setUserToken(res.data.userToken);
        await navigate('/');
      }
    } catch (err) {
      console.log(err);
      alert(err.response?.data?.message || err.message);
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
              Admin Login
            </Typography>

            <TextField
              label="Your Email"
              type="email"
              name="email"
              fullWidth
              variant="outlined"
              margin="normal"
              value={userInfo.email}
              onChange={HandleChange}
              error={!!errors.email}
              helperText={errors.email}
            />

            <TextField
              label="Password"
              type="password"
              name="password"
              fullWidth
              variant="outlined"
              margin="normal"
              value={userInfo.password}
              onChange={HandleChange}
              error={!!errors.password}
              helperText={errors.password}
            />

            <Box mt={3} textAlign="center">
              <Button
                onClick={HandleSubmit}
                variant="contained"
                size="large"
                color="success"
              >
                Login
              </Button>
            </Box>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
}
