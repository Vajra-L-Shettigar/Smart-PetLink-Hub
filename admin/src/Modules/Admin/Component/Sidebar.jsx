import React from 'react';
import { Link } from 'react-router-dom';
import {
  Box,
  Toolbar,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Typography,
  Divider,
} from '@mui/material';


import {
  Dashboard as DashboardIcon,
  Pets as PetsIcon,
  LocalHospital as VetIcon,
  People as UserIcon,
  Article as BlogIcon,
  VolunteerActivism as AdoptionIcon,
  Feedback as FeedbackIcon,
  ReportProblem as LostFoundIcon,
} from '@mui/icons-material';
import CategoryIcon from '@mui/icons-material/Category';


const drawerWidth = 280;
const menuItems = [
  { text: 'Dashboard', icon: <DashboardIcon />, link: '/' },
  { text: 'Manage Pet Category', icon: <CategoryIcon />, link: '/viewcategory' },
  { text: 'Manage Pet', icon: <PetsIcon />, link: '/mpet' },
  { text: 'Manage Veterinary', icon: <VetIcon />, link: '/Veternary' },
  { text: 'Manage User', icon: <UserIcon />, link: '/user' },
  { text: 'Manage Blog', icon: <BlogIcon />, link: '/blog' },
  { text: 'Adoption Request', icon: <AdoptionIcon />, link: '/adoption' },
  { text: 'Feedback', icon: <FeedbackIcon />, link: '/feedback' },
  // { text: 'Lost&Found Pets', icon: <LostFoundIcon />, link: '/LF' },
  { text: 'Manage Enquiry', icon: <BlogIcon />, link: '/enquiry' },

];

export default function Sidebar({ isCollapsed, toggleSidebar }) {
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          boxSizing: 'border-box',
          backgroundColor: '#01550d',
          color: '#fff',
        },
      }}
    >
      <Toolbar
        sx={{
          justifyContent: 'center',
          backgroundColor: '#01550d',
          color: '#fff',
        }}
      >
        <Typography variant="h5" fontWeight="bold">
          Admin
        </Typography>
      </Toolbar>
      <Divider />
      <Box sx={{ overflow: 'auto', p: 2 }}>
        <List>
          {menuItems.map((item) => (
            <ListItem
              key={item.text}
              component={Link}
              to={item.link}
              sx={{
                textDecoration: 'none',
                color: '#fff',
                borderRadius: 2,
                mb: 1,
                px: 2,
                py: 1,
                display: 'flex',
                alignItems: 'center',
                gap: 2,
                '&:hover': {
                  backgroundColor: '#fff',
                  color: '#01550d',
                },
              }}
            >
              {item.icon}
              <ListItemText
                primary={item.text}
                primaryTypographyProps={{
                  fontSize: '1rem',
                  fontWeight: 500,
                }}
              />
            </ListItem>
          ))}
        </List>
      </Box>
      {/* <button className="toggle-button" onClick={toggleSidebar}> */}
        {/* Optional: Add a collapse button if needed */}
        {/* {isCollapsed ? '➕' : '➖'} */}
      {/* </button> */}
    </Drawer>
  );
}
