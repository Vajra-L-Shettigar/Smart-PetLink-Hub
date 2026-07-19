import React from "react";
import { Link } from "react-router-dom";
import {
  Box,
  Toolbar,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Typography,
  Divider,
} from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import ChatIcon from "@mui/icons-material/Chat";
import ContactMailIcon from "@mui/icons-material/ContactMail";
import ArticleIcon from '@mui/icons-material/Article';

const drawerWidth = 280;

const menuItems = [
  { text: "Dashboard", icon: <DashboardIcon />, link: "/" },
  { text: "Schedule", icon: <ChatIcon />, link: "/Shedule" },
  { text: "View Appointments", icon: <ContactMailIcon />, link: "/Appointments" },
  { text: "Patient History", icon: <ArticleIcon />, link: "/PatientHistory" },
  { text: "Feedback", icon: <ContactMailIcon />, link: "/feedback" },
];

export default function Sidebar() {
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: {
          width: drawerWidth,
          boxSizing: "border-box",
          backgroundColor: "#01550d",
          color: "#fff",
        },
      }}
    >
      <Toolbar
        sx={{
          justifyContent: "center",
          backgroundColor: "#01550d",
          color: "#fff",
        }}
      >
        <Typography variant="h5" fontWeight="bold">
          Veternary
        </Typography>
      </Toolbar>
      <Divider />
      <Box sx={{ overflow: "auto", p: 2 }}>
        <List>
          {menuItems.map((item) => (
            <ListItem
              key={item.text}
              component={Link}
              to={item.link}
              sx={{
                textDecoration: "none",
                color: "#fff",
                borderRadius: 2,
                mb: 1,
                px: 2,
                py: 1,
                display: "flex",
                alignItems: "center",
                gap: 2,
                "&:hover": {
                  backgroundColor: "#fff",
                  color: "#01550d",
                },
              }}
            >
              {item.icon}
              <ListItemText
                primary={item.text}
                primaryTypographyProps={{
                  fontSize: "1rem",
                  fontWeight: 500,
                }}  
              />
            </ListItem>
          ))}
        </List>
      </Box>
    </Drawer>
  );
}
