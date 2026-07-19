import React , {useState, useEffect} from 'react'
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Vet from './vett.png'
import { Modal, Box, Typography } from '@mui/material';

export default function Veterinary() {
const [openModal, setOpenModal] = useState(false);
const [selectedAbout, setSelectedAbout] = useState('');
const [filteredVets, setFilteredVets] = useState([]);
const [searchLocation, setSearchLocation] = useState('');



     const navigate = useNavigate();
      const [searchTerm, setSearchTerm] = useState('');
      const [pet, setPet] = useState([]);
      const host = 'http://localhost:7300';
    
      useEffect(() => {
        axios.get(`${host}/user/veterinary`)
          .then((res) => {
            setPet(res.data || []);
            console.log(res.data, "mnmn..")
          })
          .catch((err) => {
            console.error('Error fetching pets:', err);
          });
      }, []);

      const handleOpenModal = (aboutText) => {
  setSelectedAbout(aboutText);
  setOpenModal(true);
};

useEffect(() => {
  if (searchLocation.trim() === '') {
    setFilteredVets(pet);
  } else {
    setFilteredVets(
      pet.filter((v) =>
        v.location.toLowerCase().includes(searchLocation.toLowerCase())
      )
    );
  }
}, [searchLocation, pet]);

const handleNearby = () => {
  if (!navigator.geolocation) {
    alert("Geolocation is not supported by your browser");
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (position) => {
      const userLat = position.coords.latitude;
      const userLng = position.coords.longitude;

      const sorted = [...pet]
        .map(item => ({
          ...item,
          distance: getDistanceFromLatLonInKm(userLat, userLng, item.latitude, item.longitude)
        }))
        .sort((a, b) => a.distance - b.distance);

      setFilteredVets(sorted);
    },
    (error) => {
      alert("Unable to retrieve your location");
      console.log(error);
    }
  );
};



  return (
    <div>
          <div>
  <div className="jumbotron jumbotron-fluid overlay">
    <div className="jumbo-heading">
      {/* section-heading */}
      <div className="section-heading" data-aos="zoom-in">
        <h1>Veterinary</h1>
      </div>
      {/* /section-heading */}
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb">
          <li className="breadcrumb-item"><a href="/">Home</a></li>
          <li className="breadcrumb-item" aria-current="page"> / Veterinary</li>
        </ol>
      </nav>
    </div>
    {/* /jumbo-heading */}
  </div>
  {/* /jumbotron */}
  {/* ==== Page Content ==== */}
  <div className="page">
    <div className="container block-padding pt-0 pb-0">
      <div className="col-lg-8 offset-lg-2 text-center">
     <h3>Quality Veterinary Care for Your Pet</h3>
<p>Ensure your beloved pet receives the best veterinary care. Discover professional and compassionate services to keep your pet healthy and happy. Trust experienced veterinarians to provide top-notch care for your furry family member.</p>

      </div>

<div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '15px', margin: '30px 0' }}>
  {/* Search Input */}
  <input
    type="text"
    placeholder="Search by Location"
    value={searchLocation}
    onChange={(e) => setSearchLocation(e.target.value)}
    style={{
      padding: '10px 15px',
      borderRadius: '8px',
      border: '1px solid #ccc',
      width: '250px',
      fontSize: '16px',
      outline: 'none',
      boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
      transition: '0.3s',
    }}
    onFocus={(e) => e.target.style.boxShadow = '0 4px 12px rgba(0,0,0,0.2)'}
    onBlur={(e) => e.target.style.boxShadow = '0 2px 6px rgba(0,0,0,0.1)'}
  />

  {/* Nearby Button */}
  <button
    onClick={handleNearby}
    style={{
      padding: '10px 20px',
      backgroundColor: '#1976d2',
      color: '#fff',
      fontWeight: 'bold',
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer',
      transition: '0.3s',
      boxShadow: '0 2px 6px rgba(0,0,0,0.1)'
    }}
    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#115293'}
    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#1976d2'}
  >
    Nearby Me
  </button>
</div>


      {/* First row: Adopt a pet */}
    {/* First row: Adopt a pet */}
<div className="row mt-5">
  {/* Replace all hardcoded cards with this mapped version */}
  {filteredVets.map((item) => (
    <div className="adopt-card col-md-6 col-xl-3 res-margin" key={item._id}>
      <div className="card bg-light-custom">
        <div className="thumbnail text-center">
          {/* Image */}
        <img
          src={item.image ? `${host}/upload/${item.image}` : Vet}
          className="border-irregular1 img-fluid"
          alt={item.name}
          style={{ width: "100%", height: "250px", objectFit: "cover" }}
        />

          {/* Name */}
          <div className="caption-adoption">
            <h6 className="adoption-header">{item.name}</h6>
            {/* List */}
            <ul className="list-unstyled">
              <li><strong>Year of Exp:</strong> {item.YoE ? `${item.YoE}` : '0'}</li>
        <li>📍 {item.location} {item.distance && `(${item.distance.toFixed(2)} km away)`}</li>
            </ul>
         <p
                onClick={() => handleOpenModal(item.about)}
                style={{
                  overflow: 'hidden',
                  display: '-webkit-box',
                  WebkitLineClamp: 4,
                  WebkitBoxOrient: 'vertical',
                  cursor: 'pointer',
                  color: '#333',
                }}
              >
                {item.about}
              </p>

            {/* Buttons */}
            <div className="text-center">
              <Link to={`/vetsingle/${item._id}`} className="btn btn-primary">
                Appointment
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  ))}
</div>

      {/* /row */}      {/* Second row: Adopt a pet */}
    
      {/* /row */}
      <div className="col-md-12 mt-5">
        {/* pagination */}
        {/* <nav aria-label="pagination">
          <ul className="pagination float-right">
            <li className="page-item"><a className="page-link active" href="#">1</a></li>
            <li className="page-item"><a className="page-link" href="#">2</a></li>
            <li className="page-item"><a className="page-link" href="#">3</a></li>
            <li className="page-item"><a className="page-link" href="#">Next</a></li>
          </ul>
        </nav> */}
        {/* /nav */}
      </div>
      {/* /col-md */}
    </div>
    {/* /container */}
  </div>
</div>


<Modal
  open={openModal}
  onClose={() => setOpenModal(false)}
  aria-labelledby="about-modal-title"
  aria-describedby="about-modal-description"
>
  <Box
    sx={{
      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      width: 400,
      bgcolor: 'background.paper',
      boxShadow: 24,
      p: 4,
      borderRadius: 2
    }}
  >
    <Typography id="about-modal-title" variant="h6" component="h2">
      About
    </Typography>
    <Typography id="about-modal-description" sx={{ mt: 2 }}>
      {selectedAbout}
    </Typography>
  </Box>
</Modal>

    </div>
  )
}

function getDistanceFromLatLonInKm(lat1, lon1, lat2, lon2) {
  const R = 6371; // Radius of the earth in km
  const dLat = deg2rad(lat2 - lat1);
  const dLon = deg2rad(lon2 - lon1);
  const a =
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}

function deg2rad(deg) {
  return deg * (Math.PI/180);
}

