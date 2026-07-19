import React from 'react';
import {
  Box,
  Grid,
  Toolbar,
  TextField,
  Button,
  Typography,
  Card,
  CardContent,
  Divider
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import Sidebar from './Sidebar';
import Header from './Header';

export default function Forms() {
  return (
    <Box sx={{ display: "flex" }}>
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <Box component="main" sx={{ flexGrow: 1, p: 3, backgroundColor: "#f4f6f8", minHeight: "100vh" }}>
        <Header />
        <Toolbar />

        {/* Page Title */}
        <Typography variant="h5" sx={{ mb: 3, fontWeight: "bold", color: "#333" }}>
          Add New Contact
        </Typography>

        {/* Form Section */}
        <Grid container justifyContent="center">
          <Grid item xs={12} sm={10} md={8} lg={6}>
            <Card sx={{ p: 3, borderRadius: 4, boxShadow: 4, backgroundColor: "#fff" }}>
              <CardContent>
                <Typography variant="h6" fontWeight="600" gutterBottom>
                  Contact Details
                </Typography>
                <Divider sx={{ mb: 3 }} />

                <form>
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <TextField fullWidth label="Full Name" variant="outlined" required />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField fullWidth label="Role" variant="outlined" required />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField fullWidth label="Company" variant="outlined" required />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField fullWidth label="Email" variant="outlined" type="email" required />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField fullWidth label="Phone Number" variant="outlined" type="tel" required />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField fullWidth label="Address" variant="outlined" multiline rows={3} required />
                    </Grid>
                    <Grid item xs={12} sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
                      <Button
                        variant="contained"
                        color="primary"
                        startIcon={<AddIcon />}
                        sx={{
                          borderRadius: 2,
                          fontSize: "1rem",
                          textTransform: "none",
                          px: 5,
                          py: 1.5,
                          transition: "0.3s",
                          '&:hover': {
                            backgroundColor: "#4b00b5"
                          }
                        }}
                      >
                        Save Contact
                      </Button>
                    </Grid>
                  </Grid>
                </form>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}
