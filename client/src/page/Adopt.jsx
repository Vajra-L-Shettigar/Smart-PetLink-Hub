import React , {useState, useEffect} from 'react'
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Adopt() {

  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [pet, setPet] = useState([]);
  const host = 'http://localhost:7300';

  useEffect(() => {
    axios.get(`${host}/pet/get`)
      .then((res) => {
        setPet(res.data || []);
        console.log(res.data, "mnmn..")
      })
      .catch((err) => {
        console.error('Error fetching pets:', err);
      });
  }, []);

 const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState("All");

  useEffect(() => {
  axios.get(`${host}/category/getcat`)
    .then((res) => {
      setCategories(res.data);
    })
    .catch((err) => {
      console.log(err);
    });
}, []);

const filteredPets = category === "All"
  ? pet
  : pet.filter(item => item.category && item.category._id === category);



  return (
    <div>
       <div>
  <div className="jumbotron jumbotron-fluid overlay">
    <div className="jumbo-heading">
      {/* section-heading */}
      <div className="section-heading" data-aos="zoom-in">
        <h1>Adoption</h1>
      </div>
      {/* /section-heading */}
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb">
          <li className="breadcrumb-item"><a href="/">Home</a></li>
          <li className="breadcrumb-item" aria-current="page">/ Adoption</li>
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
        <h3>Find a new furry Friend</h3>
        <p>Find your perfect furry friend among loving pets waiting to join your family. Experience endless joy, companionship, and love by welcoming a new pet into your heart and home today!</p>
      </div>
      {/* First row: Adopt a pet */}
    {/* First row: Adopt a pet */}

{/* Filter Dropdown */}
<div className="text-center mb-4">
  <select
    value={category}
    onChange={(e) => setCategory(e.target.value)}
    className="form-select w-25 mx-auto"
  >
    <option value="All">All</option>

    {categories.map((cat) => (
      <option key={cat._id} value={cat._id}>
        {cat.name}
      </option>
    ))}
  </select>
</div>


<div className="row mt-5">
  {/* Replace all hardcoded cards with this mapped version */}
  {filteredPets.map((item) => (
    
    <div className="adopt-card col-md-6 col-xl-3 res-margin" key={item._id}>
      
      <div className="card bg-light-custom">
        <div className="thumbnail text-center">
          {/* Image */}
          <img
            src={`${host}/upload/${item.image}`}
            className="border-irregular1 img-fluid"
            alt={item.name}
            style={{ width: "100%", height: "250px", objectFit: "cover" }}
          />
          {/* Name */}
          <div className="caption-adoption">
            <h6 className="adoption-header">{item.name}</h6>
            {/* List */}
            <ul className="list-unstyled">
              <li><strong>Gender:</strong> {item.gender}</li>
              <li><strong>Breed:</strong> {item.breed}</li>
              <li><strong>Age:</strong> {item.age} years</li>
            </ul>
            {/* Buttons */}
            <div className="text-center mt-2">
            {item.adoptstatus === "Adopted" ? (
              <button className="btn btn-secondary" disabled>
                Adopted
              </button>
            ) : (
              <Link to={`/adoptionsingle/${item._id}`} className="btn btn-primary">
                More Info
              </Link>
            )}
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

    </div>
  )
}
