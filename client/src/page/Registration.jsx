import React, { useState } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useNavigate } from 'react-router-dom';

export default function Registration() {
  const navigator = useNavigate();

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    password: '',
    role: 'user',
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' }); // clear error on input
  };

  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = 'Name is required';
    }
    //  else if (!/^[A-Za-z\s]+$/.test(form.name)) {
    //   newErrors.name = 'Name must contain only letters';
    // }

    if (!form.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(form.phone)) {
      newErrors.phone = 'Phone number must be exactly 10 digits';
    }

    if (!form.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = 'Invalid email format';
    }

    // if (!form.password.trim()) {
    //   newErrors.password = 'Password is required';
    // } else if (form.password.length < 8) {
    //   newErrors.password = 'Password must be at least 8 characters long';
    // }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSuccess('');
      return;
    }

    try {
      const res = await axios.post('http://localhost:7300/user/role', form);
      if (res.data.success) {
        setSuccess(res.data.message);
        setErrors({});
        setForm({ name: '', phone: '', email: '', password: '', role: 'user' });
        alert('Registration successful! Please login.');
        navigator('/login');
      } else {
        setErrors({ general: res.data.message || 'Registration failed.' });
        setSuccess('');
      }
    } catch (err) {
      console.error(err);
      setErrors({ general: 'An error occurred during registration.' });
      setSuccess('');
    }
  };

  return (
    <div className="container d-flex align-items-center justify-content-center min-vh-100 bg-light" style={{ marginTop: "20px", marginBottom: "20px" }}>
      <div className="card shadow p-4" style={{ maxWidth: '450px', width: '100%' }}>
        <h2 className="mb-4 text-center">User Registration</h2>
        {errors.general && <div className="alert alert-danger">{errors.general}</div>}
        {success && <div className="alert alert-success">{success}</div>}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Name</label>
           <input
              type="text"
              name="name"
              className="form-control"
              value={form.name}
              onChange={handleChange}
              // onKeyPress={(e) => {
              //   const regex = /^[A-Za-z\s]+$/;
              //   if (!regex.test(e.key)) {
              //     e.preventDefault();
              //   }
              // }}
              placeholder="Enter your name"
              required
            />

            {errors.name && <small className="text-danger">{errors.name}</small>}
          </div>
          <div className="mb-3">
            <label className="form-label">Phone</label>
          <input
            type="tel"
            name="phone"
            className="form-control"
            value={form.phone}
            onChange={handleChange}
            onKeyPress={(e) => {
              if (!/[0-9]/.test(e.key)) {
                e.preventDefault();
              }
            }}
            maxLength={10}
            placeholder="Enter your phone number"
            required
          />

            {errors.phone && <small className="text-danger">{errors.phone}</small>}
          </div>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              name="email"
              className="form-control"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />
            {errors.email && <small className="text-danger">{errors.email}</small>}
          </div>
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              name="password"
              className="form-control"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
            />
            {errors.password && <small className="text-danger">{errors.password}</small>}
          </div>
          <button type="submit" className="btn btn-success w-100">Register</button>
        </form>
        <div className="mt-3 text-center">
          Already have an account? <a href="/login" className="text-primary">Login</a>
        </div>
      </div>
    </div>
  );
}
