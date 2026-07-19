import React, { useState, useEffect } from "react";
import {
  AppBar,
  Toolbar,
  Box,
  TextField,
  IconButton,
  Avatar,
  Menu,
  MenuItem,
  Typography,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import Settings from "@mui/icons-material/Settings";
import Logout from "@mui/icons-material/Logout";
import { useNavigate } from 'react-router-dom';
import axios from 'axios'


export default function Header() {
const navigate = useNavigate();
  const [userToken, setUserToken] = useState(null);
  const host = "http://localhost:7300";
    const [formData, setFormData] = useState([{
      name: '',
      phone: '',
      email: '',
      image: '',    
      about: '',
      YoE: '',
    }]);
   useEffect(() => {
  const token = localStorage.getItem("VetToken");
  console.log("Stored token:", token);
  if (!token) {
    navigate("/login");
  }
}, []);
  const [anchorEl, setAnchorEl] = useState(null);
  const handleProfileClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleSettings = () => {
    handleMenuClose();
      navigate("/profile");
    // Navigate to settings or perform an action
    // console.log("Go to settings");
  };

  const handleLogout = async () => {
    alert("Logged out ");
    localStorage.removeItem("VetToken");
    setTimeout(() => {
      navigate("/login");
    }, 1000);
  };

     useEffect(() => {
          const token = JSON.parse(localStorage.getItem('VetToken'));
      axios.get(`http://localhost:7300/user/vget` , {
        headers: {
          'auth-token': token,
        }})
        .then((res) => {
          setFormData(res.data || []);
          console.log(res.data,"hahha")
        })
        .catch((err) => {
          console.error('Error fetching pets:', err);
        });
    }, []);

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        backgroundColor: "#01550d",
        borderBottom: "1px solid #ddd",
      }}
    >
      <Toolbar>
        {/* Left side can include a logo or name */}
        <Typography variant="h6" color="text.primary" sx={{ flexGrow: 1 }}>
          Contacts
        </Typography>

        {/* Search Input */}
      

        {/* Profile Avatar */}
    <IconButton onClick={handleProfileClick}>
      <Avatar alt="User Profile" src={`${host}/upload/${formData.image}`} />
    </IconButton>

        {/* Profile Dropdown Menu */}
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleMenuClose}
          anchorOrigin={{
            vertical: "bottom",
            horizontal: "right",
          }}
          transformOrigin={{
            vertical: "top",
            horizontal: "right",
          }}
        >
          <MenuItem onClick={handleSettings}>
            <Settings fontSize="small" sx={{ mr: 1 }} />
            profile
          </MenuItem>
          <MenuItem onClick={handleLogout}>
            <Logout fontSize="small" sx={{ mr: 1 }} />
            Logout
          </MenuItem>

        </Menu>
      </Toolbar>
    </AppBar>
  );
}
