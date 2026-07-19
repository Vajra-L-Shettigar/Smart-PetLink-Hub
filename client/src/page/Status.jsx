import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link, useParams, useNavigate } from 'react-router-dom';
import QR from './qr.jpg'
import './f.css'

export default function Status() {
 const navigate = useNavigate();
 const host = "http://localhost:7300";
 const [vets, setVets] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedRequestId, setSelectedRequestId] = useState(null);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [transactionId, setTransactionId] = useState('');
  const [open, setOpen] = useState(false)


   useEffect(() => {
    const token = localStorage.getItem("usertoken");
    console.log("Stored token:", token);
    if (!token) {
      navigate("/login");
    }
  }, []);

  const [adoptionRequests, setAdoptionRequests] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem('usertoken');

    axios.get('http://localhost:7300/adoption/uget', {
    headers: {
      'auth-token': token,
      'Content-Type': 'application/json',
    }
  })
      .then(response => {
        setAdoptionRequests(response.data);
        console.log(response.data,"rrrrr")
      })
      .catch(error => {
        console.error('Error fetching adoption requests:', error);
      });
  }, [open]);


const handleCancel = async (id, newStatus) => {
  if (window.confirm(`Are you sure you want to mark as ${newStatus}?`)) {
    try {
      await axios.put(`${host}/adoption/update/${id}`, { status: newStatus });

      setAdoptionRequests((prev) =>
        prev.map((req) =>
          req._id === id ? { ...req, status: newStatus } : req
        )
      );

      setOpen(true);
    } catch (error) {
      console.error('Failed to update status:', error);
    }
  }
};


 const handlePayment = (request) => {
  setSelectedRequest(request);
  setSelectedRequestId(request._id);
  setShowModal(true);
};


const handleModalSubmit = async () => {
  const token = localStorage.getItem('usertoken');

  if (transactionId.length !== 12 || !/^[a-zA-Z0-9]+$/.test(transactionId)) {
    alert('Transaction ID must be 12 characters alphanumeric.');
    return;
  }

  const price = selectedRequest?.petId?.price;

  try {
    await axios.post(
      `http://localhost:7300/adoption/payment/${selectedRequestId}`,
      { transactionId, price },
      {
        headers: {
          'auth-token': token,
          'Content-Type': 'application/json',
        },
      }
    );

    setShowModal(false);
    setOpen(true)
    // Optionally: refresh adoptionRequests here
  } catch (error) {
    console.error('Failed to submit payment:', error);
  }
};

  const [appointRequests, setAppointRequests] = useState([]);


useEffect(()=>{
 const token = localStorage.getItem('usertoken');

    axios.get('http://localhost:7300/appointment/uget', {
    headers: {
      'auth-token': token,
      'Content-Type': 'application/json',
    }
  })
      .then(response => {
        setAppointRequests(response.data);
        console.log(response.data,"apapap")
      })
      .catch(error => {
        console.error('Error fetching adoption requests:', error);
      });
  }, [open])

  // Feedback form state
  const [feedback, setFeedback] = useState({ subject: '', rating: '', comment: '' });
  const [feedbackStatus, setFeedbackStatus] = useState(null);

   const handleFeedbackChange = e => {
    const { id, value } = e.target;
    setFeedback(f => ({ ...f, [id]: value }));
  };

 
  const handleFeedbackSubmit = async e => {
    e.preventDefault();
     const token = localStorage.getItem('usertoken');
    try {
      await axios.post(
        'http://localhost:7300/feedback/insert',
        {
          rating: feedback.rating,
          comment: feedback.comment,
          targetId: feedback.vet   // <──── ADD THIS
        },
        {
          headers: {
            'auth-token': token,
            'Content-Type': 'application/json',
          }
        }
      );

      setFeedbackStatus('Thank you for your feedback!');
      setFeedback({ subject: '', rating: '', comment: '' });
    } catch (err) {
      setFeedbackStatus('Failed to submit feedback.');
      console.error(err);
    }
  };


  useEffect(() => {
  axios.get("http://localhost:7300/user/veterinary")
    .then(res => {
      setVets(res.data);
    })
    .catch(err => console.error("Error fetching vets:", err));
}, []);


  return (
    <div className="container mt-5">
      <div className="jumbotron jumbotron-fluid overlay">
        <div className="jumbo-heading">
          <div className="section-heading" data-aos="zoom-in">
            <h1>Adoption Status</h1>
          </div>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item"><a href="/">Home</a></li>
              <li className="breadcrumb-item" aria-current="page">/ Status</li>
            </ol>
          </nav>
        </div>
      </div>

      {/* Adoption Requests Table */}
      <div className="card mt-4" style={{marginBottom:10}} >
        <div className="card-body">
          <h5 className="card-title">All Adoption Requests</h5>
          <div className="table-responsive">
            <table className="table table-bordered table-striped">
              <thead className="thead-dark">
                <tr>
                  <th>Sl/No</th>
                  <th>Name</th>
                  <th>Phone</th>
                  <th>Address</th>
                  <th>Pet</th>
                  <th>Price</th>
                 
                  <th>Status</th>
                  {/* <th>Reason</th> */}
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {adoptionRequests.length > 0 ? (
                  adoptionRequests.map((request, index) => (
                    <tr key={request._id}>
                      <td>{index + 1}</td>
                      <td>{request.name}</td>
                      <td>{request.phone}</td>
                      <td>{request.address}</td>
                      <td>{request.petId?.name || 'N/A'}</td>
                      <td>{request.petId?.price || 'N/A'}</td>
                        <td>
                          {request.status === 'Pending' && (
                            <>
                              <span className="badge bg-warning text-dark">Pending</span>
                              <br />
                              <button className="btn btn-sm btn-danger mt-1" onClick={() => handleCancel(request._id, 'Cancelled')}>Cancel</button>
                            </>
                          )}
                          {request.status === 'Approved' && (
                            <>
                        <button className="btn btn-sm btn-success" onClick={() => handlePayment(request)}>Payment</button>

                              <br />
                              <button className="btn btn-sm btn-danger mt-1" onClick={() => handleCancel(request._id,'Cancelled')}>Cancel</button>
                            </>
                          )}
                          {request.status === 'Reject' && (
                            <span className="badge bg-danger">Rejected</span>
                          )}
                          {request.status === 'Paid' && (
                            <span className="badge bg-success">Completed</span>
                          )}
                          {request.status === 'Cancelled' && (
                            <span className="badge bg-secondary">Cancelled</span>
                          )}
                        </td>

                      {/* <td>{request.reason || '-'}</td> */}
                      <td>{new Date(request.date).toLocaleDateString()}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="9" className="text-center">No requests found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>


 <div className="jumbotron jumbotron-fluid overlay">
        <div className="jumbo-heading">
          <div className="section-heading" data-aos="zoom-in">
            <h1>Appointment Status</h1>
          </div>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item"><a href="/">Home</a></li>
              <li className="breadcrumb-item" aria-current="page"> / Status</li>
            </ol>
          </nav>
        </div>
      </div>


         <div className="card mt-4" style={{marginBottom:10}} >
        <div className="card-body">
          <h5 className="card-title">All Appointment Requests</h5>
          <div className="table-responsive">
            <table className="table table-bordered table-striped">
              <thead className="thead-dark">
                <tr>
                  <th>Sl/No</th>
                  <th>Name</th>
                  <th>Phone</th>
                  <th>Address</th>
                  <th>Pet</th>
                  <th>Veternary Name</th>
                  
                 
                  <th>Status</th>
                  {/* <th>Reason</th> */}
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
               {appointRequests.length > 0 ? (
  appointRequests.map((request, index) => (
    <tr key={request._id}>
      <td>{index + 1}</td>
      <td>{request.name}</td>
      <td>{request.phone}</td>
      <td>{request.address}</td>
      <td>{request.breed}</td>
      <td>{request.vetId?.name || 'N/A'}</td> 
    
      <td>
        {request.status === 'Pending' && (
          <span className="badge bg-warning text-dark">Pending</span>
        )}
        {request.status === 'Accepted' && (
          <span className="badge bg-success">Approved</span>
        )}
        {request.status === 'Rejected' && (
          <span className="badge bg-danger">Rejected</span>
        )}
        {request.status === 'Cancelled' && (
          <span className="badge bg-secondary">Cancelled</span>
        )}{(request.status === 'Paid' || request.status === 'Completed') && (
        <span className="badge bg-success">Completed</span>
      )}

      </td>
      <td>{new Date(request.appointdate).toLocaleDateString()} at {request.time}</td>
    </tr>
  ))
) : (
  <tr>
    <td colSpan="9" className="text-center">No appointment requests found.</td>
  </tr>
)}

              </tbody>
            </table>
          </div>
        </div>
      </div>



 {/* Feedback Section */}
    {/* Feedback Section */}
<div className="feedback-card mt-5 mb-5">
  <div className="feedback-header text-center">
    <h4>We Value Your Feedback</h4>
  </div>
  <div className="feedback-body">
    <form onSubmit={handleFeedbackSubmit}>
      <div className="mb-4">
        <label htmlFor="vet" className="form-label">Choose Veterinary</label>
        <select
          id="vet"
          value={feedback.vet}
          onChange={handleFeedbackChange}
          className="form-select feedback-input"
          required
        >
          <option value="">Select a Veterinary</option>
          {vets.map(v => (
            <option key={v._id} value={v._id}>
              {v.name}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-4">
        <label htmlFor="rating" className="form-label">Rating</label>
        <select
          id="rating"
          value={feedback.rating}
          onChange={handleFeedbackChange}
          className="form-select feedback-input"
          required
        >
          <option value="">Choose a rating</option>
          {[5,4,3,2,1].map(val => (
            <option key={val} value={val}>
              {'⭐️'.repeat(val)} – {['Excellent','Very Good','Good','Fair','Poor'][5-val]}
            </option>
          ))}
        </select>
      </div>
      <div className="mb-4">
        <label htmlFor="comment" className="form-label">Your Feedback</label>
        <textarea
          id="comment"
          value={feedback.comment}
          onChange={handleFeedbackChange}
          className="form-control feedback-input"
          rows="4"
          placeholder="Let us know your thoughts..."
          required
        />
      </div>
      {feedbackStatus && (
        <div className="alert alert-info text-center">{feedbackStatus}</div>
      )}
      <div className="text-center">
        <button type="submit" className="btn feedback-submit">
          Submit Feedback
        </button>
      </div>
    </form>
  </div>
</div>




{showModal && selectedRequest && (
  <div className="modal fade show" tabIndex="-1" role="dialog" style={{ display: 'block', backgroundColor: 'rgba(0, 0, 0, 0.5)' }}>
    <div className="modal-dialog modal-dialog-centered" role="document">
      <div className="modal-content">
        <div className="modal-header">
          <h5 className="modal-title">Make Payment</h5>
          <button type="button" className="close" onClick={() => setShowModal(false)}>
            <span aria-hidden="true">&times;</span>
          </button>
        </div>
        <div className="modal-body text-center">
          <p><strong>Amount:</strong> ₹{selectedRequest?.petId?.price || 'N/A'}</p>

          <img
            src={QR}
            alt="Scan to Pay"
            style={{ width: '200px', height: '200px', margin: '10px 0' }}
          />

          {/* <input
            type="text"
            className="form-control mt-3"
            placeholder="Enter Transaction ID"
            onChange={(e) => setTransactionId(e.target.value)}
          /> */}
          <input
            type="text"
            className="form-control mt-3"
            placeholder="Enter Transaction ID"
            value={transactionId}
            maxLength={12}
            onChange={(e) => {
            const value = e.target.value;

            // Allow only alphanumeric
            if (!/^[a-zA-Z0-9]*$/.test(value)) return;

              setTransactionId(value);
            }}
          />
        </div>
        <div className="modal-footer">
          <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Close</button>
       <button type="button" className="btn btn-primary" onClick={handleModalSubmit}>Submit</button>

        </div>
      </div>
    </div>
  </div>
)}




    </div>
  );
}



