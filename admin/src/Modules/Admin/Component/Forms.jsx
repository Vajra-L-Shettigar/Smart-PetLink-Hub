import React from 'react';
import '../CSS/forms.css'; // New CSS file for form-specific styling
import { Card, CardContent, Grid, Typography, TextField, Button } from '@mui/material';
import Header from './Header';

export default function Forms() {
  return (
    <div className="dashboard">
      <Header />

      {/* Form Section */}
      <section className="form-section">
        <Card className="form-card">
          <CardContent>
            <Typography variant="h5" gutterBottom className="form-title">
              Submit Your Details
            </Typography>
            <form>
              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Full Name"
                    variant="outlined"
                    required
                    className="form-input"
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Email"
                    variant="outlined"
                    type="email"
                    required
                    className="form-input"
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Phone Number"
                    variant="outlined"
                    type="tel"
                    required
                    className="form-input"
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Date of Birth"
                    variant="outlined"
                    type="date"
                    InputLabelProps={{ shrink: true }}
                    required
                    className="form-input"
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Message"
                    variant="outlined"
                    multiline
                    rows={4}
                    required
                    className="form-input"
                  />
                </Grid>
                <Grid item xs={12}>
                  <Button
                    // variant="contained"
                    // color="primary"
                    fullWidth
                    type="submit"
                    className="form-submit-button"
                  >
                    Submit
                  </Button>
                </Grid>
              </Grid>
            </form>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}