import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Header() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("usertoken");
    setIsLoggedIn(!!token);
  }, [])

  const handleLogout = () => {
    localStorage.removeItem("usertoken");
    // localStorage.removeItem("user");
    setIsLoggedIn(false);
    alert("Logged out successfully");
    navigate("/login"); // optional redirection
  };

  return (
    <div>
      <nav id="main-nav" className="navbar-expand-xl">
        <div className="container-fluid top-bar">
          <div className="container">
            <div className="row">
              <div className="col-md-9">
                <ul className="contact-details float-left">
                  <li><i className="fa fa-map-marker" />Pet Street 123 - Manglore</li>
                  <li><i className="fa fa-envelope" /><a href="mailto:email@site.com">email@yoursite.com</a></li>
                  <li><i className="fa fa-phone" />(+91) 9456732112</li>
                </ul>
              </div>
              <div className="col-md-3">
                <ul className="social-list float-right list-inline">
                  {/* <li className="list-inline-item"><a href="#"><i className="fab fa-facebook-f" /></a></li> */}
                  {/* <li className="list-inline-item"><a href="#"><i className="fab fa-twitter" /></a></li> */}
                  {/* <li className="list-inline-item"><a href="#"><i className="fab fa-instagram" /></a></li> */}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="navbar container-fluid">
          <div className="container">
            <Link className="navbar-brand" to="/">
              <i className="flaticon-dog-20" /><span>PET LINKHUB</span>
            </Link>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarResponsive">
              <span className="navbar-toggle-icon">
                <i className="fas fa-bars" />
              </span>
            </button>
            <div className="collapse navbar-collapse" id="navbarResponsive">
              <ul className="navbar-nav ms-auto">
                <li className="nav-item"><Link className="nav-link" to="/">Home</Link></li>
                {/* <li className="nav-item"><Link className="nav-link" to="/service">Services</Link></li> */}
                <li className="nav-item"><Link className="nav-link" to="/about">About</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/adopt">Adopt</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/Veterinary">Veterinary</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/status">Status</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/blog">Blog</Link></li>
                {/* <li className="nav-item"><Link className="nav-link" to="/LF">Lost/Found Pets</Link></li> */}

                <li className="nav-item"><Link className="nav-link" to="/contact">Contact</Link></li>
                
                {isLoggedIn ? (
                  <li className="nav-item">
                    <button onClick={handleLogout} className="nav-link" style={{ color: "#ffffffff", textDecoration: "none" }}>
                      Logout
                    </button>
                  </li>
                ) : (
                  <li className="nav-item">
                    <Link  style={{textDecoration: "none"}} to="/login">  <button className="nav-link" style={{ color: "#ffffffff", textDecoration: "none" }}>Login  </button></Link>
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
}
