import React, { useState } from 'react';
import '../CSS/dashboard.css';
import { Table, TableHead, TableBody, TableRow, TableCell, TextField } from '@mui/material';
import Header from './Header';

export default function ViewTable() {
  const [searchTerm, setSearchTerm] = useState('');

  const activities = [
    { date: '2024-12-11', activity: 'Claim Approved', status: 'Completed' },
    { date: '2024-12-10', activity: 'Subscription Renewed', status: 'Pending' },
    { date: '2024-12-09', activity: 'New User Registered', status: 'Completed' },
    { date: '2024-12-08', activity: 'Payment Processed', status: 'Completed' },
    { date: '2024-12-07', activity: 'Account Updated', status: 'Pending' },
  ];

  const filteredActivities = activities.filter((item) =>
    item.activity.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.status.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.date.includes(searchTerm)
  );

  return (
    <div className="dashboard">
      <Header />

      <section className="table-section">
        <h3>Recent Activities</h3>
        <TextField
          label="Search"
          variant="outlined"
          fullWidth
          margin="normal"
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Date</TableCell>
              <TableCell>Activity</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredActivities.map((item, index) => (
              <TableRow key={index}>
                <TableCell>{item.date}</TableCell>
                <TableCell>{item.activity}</TableCell>
                <TableCell>{item.status}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </section>
    </div>
  );
}