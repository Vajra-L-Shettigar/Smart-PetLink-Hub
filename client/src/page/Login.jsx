import React, { useState } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {

  const  navigator = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

const handleSubmit = async (e) => {
  e.preventDefault();

  if (!email || !password) {
    setError('Please enter both email and password.');
    return;
  }

  try {
    const response = await axios.post('http://localhost:7300/user/login', {
      email,
      password,
      role: "user"
    });

    if (response.data.success) {
      setSuccess('Login successful!');
      setError('');

      // ✅ Save token and user data in localStorage
      localStorage.setItem("usertoken", response.data.userToken);
    //   localStorage.setItem("user", JSON.stringify(response.data.loggedInUser));

      // ✅ Optional: redirect to home/dashboard
      // navigate("/dashboard"); (if using react-router-dom)
      alert('Login successful!');
      navigator('/')

    } else {
      setError(response.data.message || 'Login failed');
      setSuccess('');
    }
  } catch (err) {
    console.error('Login error:', err);
    setError('Server error. Please try again later.');
    setSuccess('');
  }
};


  return (
    <div className="container d-flex align-items-center justify-content-center min-vh-100 bg-light">
      <div className="card shadow p-4" style={{ maxWidth: '400px', width: '100%' }}>
        <h2 className="mb-4 text-center">Login</h2>

        {error && <div className="alert alert-danger">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">Email address</label>
            <input
              type="email"
              className="form-control"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          <button type="submit" className="btn btn-success w-100">Login</button>
        </form>

        <div className="mt-3 text-center">
          Don't have an account?{' '}
          <Link to="/reg" className="text-primary">Register</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
