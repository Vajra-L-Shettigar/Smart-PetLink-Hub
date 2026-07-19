import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './l.css';

export default function LostFound() {
  const [formData, setFormData] = useState({
    subject: '',
    contact: '',
    address: '',
    description: '',
    image: null,
  });

  const [errors, setErrors] = useState({});
  const host = 'http://localhost:7300';
  const navigate = useNavigate();
  const [pet, setPet] = useState([]);

  useEffect(() => {
    window.scrollTo(0, 0);
    axios.get(`${host}/lost/getA`)
      .then((res) => setPet(res.data || []))
      .catch((err) => console.error('Error fetching pets:', err));
  }, []);

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'file' ? files[0] : value,
    }));
    setErrors((prev) => ({ ...prev, [name]: '' })); // clear error on change
  };

const validate = () => {
  const tempErrors = {};
  const phoneRegex = /^[0-9]{10}$/;
  const nameRegex = /^[A-Za-z\s]+$/;
  const imageTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];

  if (!formData.subject.trim()) tempErrors.subject = "Subject is required";
  else if (!nameRegex.test(formData.subject)) tempErrors.subject = "Subject must contain only letters";

  if (!phoneRegex.test(formData.contact)) tempErrors.contact = "Enter 10 digit phone number";

  if (!formData.address.trim()) tempErrors.address = "Address is required";

  if (!formData.description.trim()) tempErrors.description = "Description is required";
  else if (formData.description.trim().length < 10)
    tempErrors.description = "Description must be at least 10 characters";

  if (!formData.image) tempErrors.image = "Image is required";
  else if (!imageTypes.includes(formData.image.type))
    tempErrors.image = "Only image files are allowed";

  setErrors(tempErrors);
  return Object.keys(tempErrors).length === 0;
};


  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const data = new FormData();
    data.append('subject', formData.subject);
    data.append('contact', formData.contact);
    data.append('address', formData.address);
    data.append('description', formData.description);
    data.append('image', formData.image);

    try {
      await axios.post(`${host}/lost/insert`, data);
      alert('Submitted Successfully!');
      setFormData({
        subject: '',
        contact: '',
        address: '',
        description: '',
        image: null,
      });
    } catch (error) {
      console.error(error);
      alert('Submission failed');
    }
  };

  return (
    <>
      <div className="jumbotron jumbotron-fluid overlay">
        <div className="jumbo-heading">
          <div className="section-heading" data-aos="zoom-in">
            <h1>Lost & Found</h1>
          </div>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item"><Link to="/">Home</Link></li>
            </ol>
          </nav>
        </div>
      </div>

      <div className="container my-5">
        <div className="row justify-content-center" data-aos="zoom-in">
          <div className="col-md-8">
            <div className="card shadow-lg border-0 rounded-4">
              <div className="card-body p-5">
                <h2 className="mb-4 text-center text-primary">🐾 Lost & Found Pet Form</h2>
                <form onSubmit={handleSubmit} encType="multipart/form-data">
                  <div className="form-floating mb-3">
                    <input type="text" className={`form-control ${errors.subject ? 'is-invalid' : ''}`} id="subject" name="subject" placeholder="Subject" value={formData.subject} onChange={handleChange} />
                    <label htmlFor="subject">Subject</label>
                    <div className="invalid-feedback">{errors.subject}</div>
                  </div>

                <div className="form-floating mb-3">
  <input
    type="text"
    className={`form-control ${errors.contact ? 'is-invalid' : ''}`}
    id="contact"
    name="contact"
    placeholder="Contact"
    value={formData.contact}
    onChange={handleChange}
    onKeyPress={(e) => {
      if (!/[0-9]/.test(e.key)) {
        e.preventDefault();
      }
    }}
  />
  <label htmlFor="contact">Contact Number</label>
  <div className="invalid-feedback">{errors.contact}</div>
</div>


                  <div className="form-floating mb-3">
                    <input type="text" className={`form-control ${errors.address ? 'is-invalid' : ''}`} id="address" name="address" placeholder="Address" value={formData.address} onChange={handleChange} />
                    <label htmlFor="address">Address</label>
                    <div className="invalid-feedback">{errors.address}</div>
                  </div>

                  <div className="form-floating mb-3">
                    <textarea className={`form-control ${errors.description ? 'is-invalid' : ''}`} id="description" name="description" placeholder="Description" style={{ height: "100px" }} value={formData.description} onChange={handleChange}></textarea>
                    <label htmlFor="description">Description</label>
                    <div className="invalid-feedback">{errors.description}</div>
                  </div>

                  <div className="mb-4">
                    <label className="form-label">Upload Pet Image</label>
                    <input type="file" className={`form-control ${errors.image ? 'is-invalid' : ''}`} name="image" accept="image/*" onChange={handleChange} />
                    <div className="invalid-feedback">{errors.image}</div>
                  </div>

                  <button type="submit" className="btn btn-primary w-100 fw-bold">
                    Submit Pet Report
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section id="adopt" className="paws-house-bg1 bg-light">
        <div className="container">
          <div className="section-heading text-center">
            <h2>Adopt a Pet</h2>
          </div>
          <div className="col-lg-10 offset-lg-1 text-center">
            <h3>Find a new furry Friend</h3>
            <p>Discover loving and playful pets ready to become your new best companion.</p>
          </div>
          <div className="row mt-5">
            {pet.length > 0 ? (
              pet.filter((p) => p.status === 'Approved').map((p) => (
                <div className="adopt-card col-md-6 col-xl-3 res-margin" key={p._id}>
                  <div className="card bg-light-custom">
                    <div className="thumbnail text-center">
                      <img
                        src={`http://localhost:7300/upload/${p.image}`}
                        className="border-irregular1 img-fluid"
                        alt={p.subject}
                        style={{ height: '200px', objectFit: 'cover' }}
                      />
                      <div className="caption-adoption">
                        <h6 className="adoption-header">{p.subject}</h6>
                        <ul className="list-unstyled">
                          <li><strong>Contact:</strong> 7902661228</li>
                          <li><strong>Address:</strong> {p.address}</li>
                          <li><strong>Description:</strong> {p.description}</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-12 text-center">
                <p>No approved pets available for adoption at the moment.</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
