import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Modal, Button, Form } from 'react-bootstrap';

export default function AdoptionSingle() {
  const navigate = useNavigate();
  const { id } = useParams();
  const host = 'http://localhost:7300';

  const [petData, setPetData] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    reason: '',
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    const token = localStorage.getItem("usertoken");
    if (!token) {
      navigate("/login");
    }
  }, []);

  useEffect(() => {
    axios.get(`${host}/pet/get/${id}`)
      .then(res => {
        setPetData(res.data);
      })
      .catch(err => {
        console.error("Error fetching pet details:", err);
        alert("Failed to load pet details.");
      });
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    // if (name === 'name' && /[^a-zA-Z\s]/.test(value)) return;
    if (name === 'name' && /[^a-zA-Z0-9\s]/.test(value)) return;
    // if (name === 'phone' && /[^0-9]/.test(value)) return;
    if (name === 'phone' && (value.length > 10 || /[^0-9]/.test(value))) return;


    setFormData(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validateForm = () => {
    const tempErrors = {};
    const phoneRegex = /^[0-9]{10}$/;

    // if (!formData.name.trim()) {
    //   tempErrors.name = 'Name is required';
    // } else if (!/^[a-zA-Z\s]+$/.test(formData.name.trim())) {
    //   tempErrors.name = 'Only alphabets allowed';
    // }
    
    if (!formData.name.trim()) {
      tempErrors.name = 'Name is required';
    } else if (!/^[a-zA-Z0-9\s]+$/.test(formData.name.trim())) {
      tempErrors.name = 'Only alphabets and numbers allowed';
    }

    if (!formData.phone.trim()) {
      tempErrors.phone = 'Phone is required';
    } else if (!phoneRegex.test(formData.phone.trim())) {
      tempErrors.phone = 'Phone must be 10 digits';
    }

    if (!formData.address.trim()) {
      tempErrors.address = 'Address is required';
    }

    if (!formData.reason.trim()) {
      tempErrors.reason = 'Reason is required';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleAdoptionSubmit = () => {
    const token = localStorage.getItem('usertoken');

    if (!validateForm()) return;

    const requestData = {
      ...formData,
      petId: petData._id,
      status: 'Pending'
    };

    axios.post(`${host}/adoption/insert`, requestData, {
      headers: {
        'auth-token': token,
        'Content-Type': 'application/json',
      }
    })
      .then(res => {
        alert("Adoption request submitted!");
        setShowModal(false);
        setFormData({ name: '', phone: '', address: '', reason: '' });
        setErrors({});
      })
      .catch(err => {
        console.error("Adoption request failed", err);
        alert("Failed to submit request.");
      });
  };

  if (!petData) return <div>Loading...</div>;

  return (
    <div>
      <div className="jumbotron jumbotron-fluid overlay">
        <div className="jumbo-heading">
          <div className="section-heading" data-aos="zoom-in">
            <h1>Adopt a Pet</h1>
          </div>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item"><Link to="/">Home</Link></li>
              <li className="breadcrumb-item"><Link to="/adopt">Adoption</Link></li>
              <li className="breadcrumb-item " aria-current="page">Adopt a Pet</li>
            </ol>
          </nav>
        </div>
      </div>

      <div className="page">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="row bg-light-custom border-irregular1 block-padding">
                <div className="col-lg-4 offset-lg-2">
                  <img
                    src={`${host}/upload/${petData.image}`}
                    className="border-irregular1 img-fluid hover-opacity"
                    alt={petData.name}
                  />
                </div>

                <div className="col-lg-4 res-margin mt-5 text-xs-center">
                  <h4><strong>Pet name:</strong> {petData.name}</h4>
                  <ul className="list-unstyled pet-adopt-info">
                    <li className="h7">Gender: <span>{petData.gender}</span></li>
                    <li className="h7">Age: <span>{petData.age} years</span></li>
                    <li className="h7">Breed: <span>{petData.breed}</span></li>
                     <li className="h7">Pet Category:<span> {petData?.category?.name}</span></li>
                    <li className="h7">Price: <span>{petData.price}</span></li>
                       <li className="h7">Vaccination: <span>{petData.vaccination}</span></li>
                  </ul>
                  <p className="font-weight-bold">{petData.description}</p>
                  <Button className="btn btn-primary" onClick={() => setShowModal(true)} data-aos="zoom-in">
                    Adopt now!
                  </Button>
                </div>
              </div>

              <div className="col-md-12 mt-5">
                <div className="alert alert-primary mt-5" role="alert">
                  <h6 className="text-light">Adoption Rules</h6>
                  <ul className="text-white">
                    <li>Adopters must be 18 years of age or older.</li>
                    <li>A valid government-issued photo ID is required.</li>
                    <li>All household members must agree to the adoption.</li>
                    <li>Provide a stable and secure home environment.</li>
                    <li>Renters must have landlord permission to keep pets.</li>
                    <li>No breeding or resale of adopted pets.</li>
                    <li>Regular vet checkups and vaccinations required.</li>
                    <li>We reserve the right to follow up post-adoption.</li>
                    <li>Return the pet if unable to care for it anymore.</li>
                    <li>Home visit may be done before/after adoption.</li>
                  </ul>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Adoption Request</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group>
              <Form.Label>Your Name</Form.Label>
              <Form.Control
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                isInvalid={!!errors.name}
                required
              />
              <Form.Control.Feedback type="invalid">{errors.name}</Form.Control.Feedback>
            </Form.Group>

            <Form.Group>
              <Form.Label>Phone</Form.Label>
              <Form.Control
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                isInvalid={!!errors.phone}
                required
              />
              <Form.Control.Feedback type="invalid">{errors.phone}</Form.Control.Feedback>
            </Form.Group>

            <Form.Group>
              <Form.Label>Address</Form.Label>
              <Form.Control
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                isInvalid={!!errors.address}
                required
              />
              <Form.Control.Feedback type="invalid">{errors.address}</Form.Control.Feedback>
            </Form.Group>

            <Form.Group>
              <Form.Label>Why do you want to adopt?</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="reason"
                value={formData.reason}
                onChange={handleChange}
                isInvalid={!!errors.reason}
              />
              <Form.Control.Feedback type="invalid">{errors.reason}</Form.Control.Feedback>
            </Form.Group>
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
