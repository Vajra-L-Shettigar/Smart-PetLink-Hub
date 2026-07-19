import React , {useState, useEffect} from 'react'
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';


export default function Blog() {
     const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [pet, setPet] = useState([]);
  const host = 'http://localhost:7300';

  useEffect(() => {
    axios.get(`${host}/blog/get`)
      .then((res) => {
        setPet(res.data || []);
        console.log(res.data, "mnmn..")
      })
      .catch((err) => {
        console.error('Error fetching pets:', err);
      });
  }, []);
  return (
    <div>
      
             <div>
        <div className="jumbotron jumbotron-fluid overlay">
          <div className="jumbo-heading">
            {/* section-heading */}
            <div className="section-heading" data-aos="zoom-in">
              <h1>Blog</h1>
            </div>
            {/* /section-heading */}
            <nav aria-label="breadcrumb">
              <ol className="breadcrumb">
                <li className="breadcrumb-item"><a href="/">Home</a></li>
                <li className="breadcrumb-item" aria-current="page"> / Blog</li>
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
              <p>Discover the joy of adoption — find your perfect furry friend and give them a loving forever home. Experience unconditional love, loyalty, and companionship like never before!</p>
            </div>
            {/* First row: Adopt a pet */}
          {/* First row: Adopt a pet */}
      <div className="row mt-5">
        {/* Replace all hardcoded cards with this mapped version */}
        {pet.map((item) => (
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
                  <h4 className="adoption-header"><b>{item.title}</b></h4>
                  {/* List */}
                  <p className="list-unstyled">
                   {item.content}
                  </p>
                  {/* Buttons */}
                  {/* <div className="text-center">
                    <Link to={`/adoptionsingle/${item._id}`} className="btn btn-primary">
                      More Info
                    </Link>
                  </div> */}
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
