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
import Logout from "@mui/icons-material/Logout";
import { useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("AdminToken");
    console.log("Stored token:", token);
    if (!token) {
      navigate("/login");
    }
  }, []);

  const handleProfileClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    alert("Logged out");
    localStorage.removeItem("AdminToken");
    setTimeout(() => {
      navigate("/login");
    }, 1000);
    handleMenuClose();
  };

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        backgroundColor: "#01550d",
        borderBottom: "1px solid #ddd",
        // zIndex: (theme) => theme.zIndex.drawer + 1,
      }}
    >
      <Toolbar>
        {/* Title */}
        <Typography variant="h5" color="text.primary" sx={{ flexGrow: 1 ,color:"white"}}>
          Admin
        </Typography>

        {/* Search Bar */}
        <Box sx={{ display: "flex", alignItems: "center", mr: 2 }}>
       
        </Box>

        {/* Avatar */}
        <IconButton onClick={handleProfileClick}>
          <Avatar
            alt="User"
            src="https://via.placeholder.com/40" // Replace with actual user image if available
          />
        </IconButton>

        {/* Dropdown Menu */}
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
          <MenuItem onClick={handleLogout}>
            <Logout fontSize="small" sx={{ mr: 1 }} />
            Logout
          </MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
}
