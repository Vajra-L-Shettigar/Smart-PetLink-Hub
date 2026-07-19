import React, { useState } from 'react';
import axios from 'axios';

export default function Contact() {
  const host = 'http://localhost:7300';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [successMsg, setSuccessMsg] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    setErrors((prev) => ({
      ...prev,
      [name]: '' // clear error on input
    }));
  };
const validate = () => {
  const newErrors = {};
  if (!formData.name.trim()) {
    newErrors.name = 'Name is required';
  } else if (!/^[A-Za-z\s]+$/.test(formData.name)) {
    newErrors.name = 'Name should contain letters only';
  }

  if (!formData.email.trim()) {
    newErrors.email = 'Email is required';
  } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
    newErrors.email = 'Email is invalid';
  }

  if (!formData.message.trim()) {
    newErrors.message = 'Message is required';
  }

  return newErrors;
};


  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      const response = await axios.post(`${host}/enquiry/insert`, formData);
      setSuccessMsg('Message sent successfully!');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      console.error('Error sending message:', error);
      setSuccessMsg('Failed to send message. Try again.');
    }
  };

  return (
    <div>
      <div className="jumbotron jumbotron-fluid overlay">
        <div className="jumbo-heading">
          <div className="section-heading" data-aos="zoom-in">
            <h1>Contact Us</h1>
          </div>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item"><a href="/">Home</a></li>
              <li className="breadcrumb-item" aria-current="page">/ Contact Us</li>
            </ol>
          </nav>
        </div>
      </div>

      <div className="page pb-0">
        <div className="container">
          <div className="row">
            <div className="contact-info col-lg-5">
              <h4>Send us a message!</h4>
              <form id="contact_form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <div className="row">
                    <div className="col-md-6">
                      <label>Name<span className="required">*</span></label>
<input
  type="text"
  name="name"
  className="form-control input-field"
  value={formData.name}
  onChange={handleChange}
  onKeyPress={(e) => {
    const regex = /^[A-Za-z\s]+$/;
    if (!regex.test(e.key)) {
      e.preventDefault();
    }
  }}
  required
/>

                      <small className="text-danger">{errors.name}</small>
                    </div>
                    <div className="col-md-6">
                      <label>Email Address <span className="required">*</span></label>
                      <input
                        type="email"
                        name="email"
                        className="form-control input-field"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                      <small className="text-danger">{errors.email}</small>
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-md-12">
                      <label>Subject</label>
                      <input
                        type="text"
                        name="subject"
                        className="form-control input-field"
                        value={formData.subject}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="col-md-12">
                      <label>Message<span className="required">*</span></label>
                      <textarea
                        name="message"
                        className="textarea-field form-control"
                        rows={3}
                        value={formData.message}
                        onChange={handleChange}
                        required
                      />
                      <small className="text-danger">{errors.message}</small>
                    </div>
                  </div>
                  <button type="submit" className="btn btn-primary mt-3">Send message</button>
                </div>
              </form>
              {successMsg && (
                <div className="mt-3 alert alert-info">{successMsg}</div>
              )}
            </div>

            <div className="col-lg-6 offset-lg-1 h-50 card bg-secondary res-margin">
              <div className="contact-info text-light">
                <h5>Information</h5>
                <p>
                  Mei te apeirian omittantur reformidans, duo in appetere interesset concludaturque. Est eruditi erroribus liberavisse in.
                </p>
                <ul className="list-unstyled mt-5 list-contact">
                  <li className="h7"><i className="fa fa-envelope margin-icon" /> <a href="mailto:email@yoursite.com">email@yoursite.com</a></li>
                  <li className="h7"><i className="fa fa-phone margin-icon" /> (123) 456-789</li>
                  <li className="h7"><i className="fa fa-map-marker margin-icon" /> Pet Street 123 - Manglore</li>
                </ul>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
