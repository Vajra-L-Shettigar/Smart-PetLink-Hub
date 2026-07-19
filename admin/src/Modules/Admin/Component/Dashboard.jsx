import React, { useState, useEffect } from 'react';
import '../CSS/dashboard.css';
import { Card, CardContent, Grid, Typography, Table, TableHead, TableBody, TableRow, TableCell, TextField } from '@mui/material';
import { Assignment, TrendingUp, Group, Favorite } from '@mui/icons-material'; // Import Material-UI icons
import Header from './Header';

export default function Dashboard() {
    const [report, setReport] = useState([]);
  

   const host = 'http://localhost:7300'; // Change this to your actual backend URL
  
    useEffect(() => {
     
      axios.get(`${host}/report/get`) // Adjust route as per your backend
        .then(res => {
          setReport(res.data);
          console.log(res.data, "hdhdh")
        })
        .catch(err => {
          console.error('Error fetching feedback:', err);
          alert('Failed to load feedback data.');
        });
    }, []);

    console.log(report, "...")

  return (
    <div className="dashboard">
      <Header />
      <section className="cards">
        {/* Card 1 */}
        <div className="card">
          <Assignment className="card-icon" />
          <h3>Total Claims</h3>
          <p>150</p>
        </div>
        {/* Card 2 */}
        <div className="card">
          <TrendingUp className="card-icon" />
          <h3>Sales Target</h3>
          <p>$50,000</p>
        </div>
        {/* Card 3 */}
        <div className="card">
          <Group className="card-icon" />
          <h3>Subscribers</h3>
          <p>3,500</p>
        </div>
        {/* Card 4 */}
        <div className="card">
          <Favorite className="card-icon" />
          <h3>Health Plans</h3>
          <p>10</p>
        </div>
      </section>

      <section className="table-section">
        <h3>Recent Activities</h3>
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Activity</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>2024-12-11</td>
              <td>Claim Approved</td>
              <td>Completed</td>
            </tr>
            <tr>
              <td>2024-12-10</td>
              <td>Subscription Renewed</td>
              <td>Pending</td>
            </tr>
            <tr>
              <td>2024-12-09</td>
              <td>New User Registered</td>
              <td>Completed</td>
            </tr>
          </tbody>
        </table>
      </section>
    </div>
  );
}