import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../CSS/dashboard.css';
import { Table, TableHead, TableBody, TableRow, TableCell, TextField } from '@mui/material';
import Header from './Header';
import { Rating } from '@mui/material';


export default function Feedbacks() {
  const [searchTerm, setSearchTerm] = useState('');
  const [feedbacks, setFeedbacks] = useState([]);

  const host = 'http://localhost:7300'; // Change this to your actual backend URL

  useEffect(() => {
    axios.get(`${host}/feedback/get`) // Adjust route as per your backend
      .then(res => {
        setFeedbacks(res.data);
      })
      .catch(err => {
        console.error('Error fetching feedback:', err);
        alert('Failed to load feedback data.');
      });
  }, []);

  const filteredFeedbacks = feedbacks.filter((item) =>
    item.subject?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.status?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.service?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.comment?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.date?.includes(searchTerm)
  );

  return (
    <div className="dashboard">
      <Header />
<br/><br/>
      <section className="table-section">
        <h3>Feedback Reports</h3>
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
               <TableCell>Sl/No</TableCell>
              <TableCell>Veternary Name</TableCell>
             
              <TableCell>Rating</TableCell>
             
              <TableCell>Comment</TableCell>
              <TableCell>Date</TableCell>

            </TableRow>
          </TableHead>
          <TableBody>
            {filteredFeedbacks.map((item, index) => (
              <TableRow key={index}>
              
               <TableCell>{index + 1}</TableCell>
              <TableCell>{item.targetId?.name || "N/A"}</TableCell>
                
               <TableCell>
                <Rating value={item.rating} readOnly precision={0.5} />
              </TableCell>

                <TableCell>{item.comment}</TableCell>
              <TableCell>{new Date(item.date).toLocaleDateString()}</TableCell>

              </TableRow>
            ))}
          </TableBody>
        </Table>
      </section>
    </div>
  );
}
