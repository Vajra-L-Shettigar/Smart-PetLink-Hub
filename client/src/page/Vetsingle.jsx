import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Modal, Button, Form } from 'react-bootstrap';
import Vet from './vett.png';

export default function Vetsingle() {
  const navigate = useNavigate();
  const { id } = useParams();
  const host = 'http://localhost:7300';
  const [petData, setPetData] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [schedule, setSchedule] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    breed: '',
    appointdate: '',
    time: '',
    reason: '',
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const token = localStorage.getItem("usertoken");
    if (!token) navigate("/login");

    axios.get(`${host}/user/vget/${id}`)
      .then(res => setPetData(res.data))
      .catch(() => alert("Failed to load pet details."));

    axios.get(`${host}/schedule/vget/${id}`)
      .then(res => setSchedule(res.data))
      .catch(() => alert("Failed to load schedule details."));
  }, [id, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'name' || name === 'breed') {
      if (!/^[a-zA-Z\s]*$/.test(value)) return;
    }
    if (name === 'phone') {
      if (!/^[0-9]{0,10}$/.test(value)) return;
    }
    setFormData(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const { name, phone, address, breed, appointdate, time, reason } = formData;
    const phoneRegex = /^[0-9]{10}$/;
    const today = new Date().toISOString().split('T')[0];
    let tempErrors = {};

    if (!name.trim()) tempErrors.name = 'Name is required';
    if (!phoneRegex.test(phone)) tempErrors.phone = 'Enter a valid 10-digit phone number';
    if (!address.trim()) tempErrors.address = 'Address is required';
    if (!appointdate) tempErrors.appointdate = 'Date is required';
    else if (appointdate < today) tempErrors.appointdate = 'Date cannot be in the past';
    if (!time) tempErrors.time = 'Time is required';
    if (!breed.trim()) tempErrors.breed = 'Breed is required';
    if (!reason.trim()) tempErrors.reason = 'Problem description is required';

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

const handleAdoptionSubmit = () => {
  if (!validate()) return;

  const token = localStorage.getItem('usertoken');

  // Convert 24-hour time → 12-hour AM/PM
  const convertToAMPM = (time24) => {
    let [hours, minutes] = time24.split(":");
    hours = parseInt(hours);
    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12;
    return `${hours}:${minutes} ${ampm}`;
  };

  const formattedTime = convertToAMPM(formData.time);

  const requestData = { 
    ...formData, 
    time: formattedTime,   // <-- save AM/PM format
    vetId: petData._id, 
    status: 'Pending' 
  };

  axios.post(`${host}/appointment/insert`, requestData, {
    headers: {
      'auth-token': token,
      'Content-Type': 'application/json'
    }
  })
    .then(() => {
      alert("Appointment request submitted!");
      setShowModal(false);
      setFormData({ name: '', phone: '', address: '', breed: '', appointdate: '', time: '', reason: '' });
    })
    .catch(() => alert("Failed to submit request."));
};


  if (!petData) return <div>Loading...</div>;

  return (
    <div>
      <div className="jumbotron jumbotron-fluid overlay">
        <div className="jumbo-heading">
          <div className="section-heading" data-aos="zoom-in">
            <h1>Veterinary Appointment</h1>
          </div>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item"><Link to="/">Home</Link></li>
              <li className="breadcrumb-item"><Link to="/">Veterinary</Link></li>
              <li className="breadcrumb-item" aria-current="page">Appointment</li>
            </ol>
          </nav>
        </div>
      </div>

      <div className="page container">
        <div className="row">
          <div className="col-lg-12">
            <div className="row bg-light-custom border-irregular1 block-padding">
              <div className="col-lg-4 offset-lg-2">
                <img
                  src={petData.image ? `${host}/upload/${petData.image}` : Vet}
                  className="border-irregular1 img-fluid hover-opacity"
                  alt={petData.name}
                />
              </div>
              <div className="col-lg-4 res-margin mt-5">
                <h4><strong>Name:</strong> {petData.name}</h4>
                <h6><strong>Phone:</strong> {petData.phone}</h6>
                <ul className="list-unstyled pet-adopt-info">
                  <li className="h7">Year of Exp: <span>{petData.YoE}</span></li>
                  <li>📍 {petData.location}</li>
                </ul>
                <p className="font-weight-bold">{petData.about}</p>
                <Button className="btn btn-primary" onClick={() => setShowModal(true)}>
                  Appointment
                </Button>
              </div>
            </div>

            <div className="col-md-12 mt-5">
              <div className="alert alert-primary">
                <h5 className="text-light mb-3">Veterinary Schedule</h5>
                {schedule.length === 0 ? (
                  <p className="text-white">No schedules available at the moment.</p>
                ) : (
                  <table className="table table-bordered table-light">
                    <thead>
                      <tr>
                        <th>Available Day</th>
                        <th>Time Slot</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {schedule.map(item => (
                        <tr key={item._id}>
                          <td>{item.availableDays}</td>
                          <td>{item.timeSlots}</td>
                          <td>{item.status}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>

          </div>
        </div>
      </div>

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Book Appointment</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            {['name', 'phone', 'address', 'appointdate', 'time', 'breed', 'reason'].map((field, idx) => (
              <Form.Group key={idx} className="mb-3">
                <Form.Label>{field.charAt(0).toUpperCase() + field.slice(1)}</Form.Label>
                <Form.Control
                  type={field === 'appointdate' ? 'date' : field === 'time' ? 'time' : field === 'reason' ? 'textarea' : 'text'}
                  name={field}
                  value={formData[field]}
                  onChange={handleChange}
                  isInvalid={!!errors[field]}
                  as={field === 'reason' ? 'textarea' : 'input'}
                  rows={field === 'reason' ? 3 : undefined}
                />
                <Form.Control.Feedback type="invalid">
                  {errors[field]}
                </Form.Control.Feedback>
              </Form.Group>
            ))}
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
          <Button variant="primary" onClick={handleAdoptionSubmit}>Submit Request</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}
