import React , {useState, useEffect} from 'react'
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Home() {
  const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');
    const [pets, setPets] = useState([]);
    const host = 'http://localhost:7300';

    const userToken = localStorage.getItem("usertoken");
    const [recommendedPets, setRecommendedPets] = useState([]);


  useEffect(() => {
  setTimeout(() => {
    if (window.$ && window.$("#slider").layerSlider) {
      window.$("#slider").layerSlider({
        autoStart: true,
        pauseOnHover: false,
        navPrevNext: true,
        skinsPath: '/Assets/vendor/layerslider/skins/'
      });
    }
  }, 100);  // Wait for DOM update
}, []);


const fetchRecommendedPets = async () => {
  const token = localStorage.getItem("usertoken");

  try {
    const userId = localStorage.getItem("userid");
    const res = await axios.get(`http://127.0.0.1:5005/recommend/${userId}`, {
      headers: { "auth-token": userToken }
    });

    console.log("Recommended API Response:", res.data);
    setRecommendedPets(res.data.recommendations || []);
  } catch (err) {
    console.log("Error:", err);
  }
};


useEffect(() => {
  if (userToken) {
    fetchRecommendedPets();
  }
}, [userToken]);



  return (
    <div>
     <div>
<div id="slider" style={{width: 1200, height: 800, margin: '0 auto', marginBottom: 0}}>
  {/* Slide 2 */}
  <div className="ls-slide" data-ls="duration:4000; transition2d:7; kenburnszoom:out; kenburnsrotate:-5; kenburnsscale:1.2;">
    {/* bg image  */}
    <img src="/assets/img/slide1.jpg" className="ls-bg" alt />
    {/* text  */}
    <div className="ls-l header-wrapper" data-ls="offsetyin:150; durationin:700; delayin:200; easingin:easeOutQuint; rotatexin:20; scalexin:1.4; offsetyout:600; durationout:400; parallaxlevel:0;">
      <div className="header-text dog-elements">
        <h1>Adopt a pet today!</h1>
        {/*the div below is hidden on small screens  */}
        <div className="d-none d-sm-block">
          <p className="header-p">Search our list of dogs, cats and other pets available for adoption near you</p>
          <Link className="btn btn-primary " to="/adopt">Adopt Today</Link>
        </div>
        {/*/d-none  */}
      </div>
      {/* header-text  */}
    </div>
    {/* ls-l  */}
  </div>
  {/* ls-slide */}
  {/* Slide 2 */}
  {/* ls-slide */}
  {/* Slide 3 */}
  <div className="ls-slide" data-ls="duration:4000; transition2d:7; kenburnszoom:out; kenburnsrotate:-5; kenburnsscale:1.2;">
    {/* bg image  */}
    <img src="/assets/img/slide3.jpg" className="ls-bg" alt />
    {/* text  */}
    <div className="ls-l header-wrapper" data-ls="offsetyin:150; durationin:700; delayin:200; easingin:easeOutQuint; rotatexin:20; scalexin:1.4; offsetyout:600; durationout:400; parallaxlevel:0;">
      <div className="header-text dog-elements">
        <h1>Find Your Perfect Pet</h1>
        {/*the div below is hidden on small screens  */}
        <div className="d-none d-sm-block">
          <p className="header-p">Browse pets available for adoption and make your furry friend part of your family!</p>
          <Link className="btn btn-primary " to="/adopt">Browse Now</Link>
        </div>
        {/*/d-none  */}
      </div>
      {/* header-text  */}
    </div>
    {/* ls-l  */}
  </div>
  {/* ls-slide */}
  {/* Slide 4 */}
  <div className="ls-slide" data-ls="duration:4000; transition2d:7; kenburnszoom:out; kenburnsrotate:-5; kenburnsscale:1.2;">
    {/* bg image  */}
    <img src="/assets/img/slide4.jpg" className="ls-bg" alt />
    {/* text  */}
    <div className="ls-l header-wrapper" data-ls="offsetyin:150; durationin:700; delayin:200; easingin:easeOutQuint; rotatexin:20; scalexin:1.4; offsetyout:600; durationout:400; parallaxlevel:0;">
      <div className="header-text cat-elements">
        <h1>Book Vet Appointments</h1>
        {/* the div below is hidden on small screens  */}
        <div className="d-none d-sm-block">
          <p className="header-p">Schedule a check-up or consultation with our experienced veterinarians easily online.</p>
          <Link className="btn btn-primary " to="/Veterinary">Book Now</Link>
        </div>
        {/*/d-none  */}
      </div>
      {/* header-text  */}
    </div>
    {/* ls-l  */}
  </div>
  {/* ls-slide */}
</div>


  {/* Section services */}
  <section id="services" className="cat-bg3">
    <div className="container">
      <div className="section-heading text-center">
        <h2>Our Services</h2>
      </div>
      {/* /Section-heading */}
      <div className="container block-padding pt-0">
        <div className="row">
          <div className="col-xl-6 my-auto">
            <h3>The best for your pet!</h3>
            <p>At Pet Luxe Spot, we believe pets aren’t just animals—they’re family. Whether you're looking to adopt a furry friend, shop for premium pet products, or explore our gallery of adorable animals, our platform is designed to provide everything a pet lover needs in one place. We aim to create a loving and engaging space for both pets and their people.</p>
            {/* <p><strong>Etiam rhoncus leo a dolor placerat, nec elementum ipsum convall Maecenas at arcu risus scelerisque laoree.</strong></p> */}
            {/* ul custom*/}
            <ul className="custom ps-0">
              <li>Because Every Pet Deserves Luxury.</li>
              <li>Paws, Play & Pamper – All in One Place.</li>
              <li>Where Pet Love Meets Quality Care.</li>
            </ul>
          </div>
          {/* /col-xl*/}
          <div className="col-xl-6">
            <img src="/Assets/img/services2.jpg" alt data-aos="fade-down" data-aos-duration={1500} className="img-fluid border-irregular1 border-double" />
          </div>
        </div>
        {/* /row */}
      </div>
      {/* /container */}
      {/* services carousel */}
      <div className="bg-light-custom block-padding border-irregular1">
        <div id="owl-services" className="container owl-carousel owl-theme">
          {/* service 1  */}
          <div className="col-md-12 p-3">
            <div className="serviceBox">
              {/* service icon */}
              <div className="service-icon">
                <i className="flaticon-people-1" />
              </div>
              {/* service content */}
              <div className="service-content">
                <h6>Fun Activities</h6>
                <p>
                  Engage your pets with exciting games and interactive play sessions to keep them happy and active.
                </p>
                {/* <a className="btn btn-primary" href="services-single.html">read more</a> */}
              </div>
            </div>
          </div>
          {/* service 2  */}
          <div className="col-md-12 p-3">
            <div className="serviceBox">
              {/* service icon */}
              <div className="service-icon">
                <i className="flaticon-pet-shelter" />
              </div>
              {/* service content */}
              <div className="service-content">
                <h6>Pet Hotel</h6>
                <p>
                  Safe and comfortable boarding facility offering personalized care and cozy spaces.
                </p>
                {/* <a className="btn btn-primary" href="services-single.html">read more</a> */}
              </div>
            </div>
          </div>
          {/* service 3  */}
          <div className="col-md-12 p-3">
            <div className="serviceBox">
              {/* service icon */}
              <div className="service-icon">
                <i className="flaticon-animals-2" />
              </div>
              {/* service content */}
              <div className="service-content">
                <h6>Grooming Services</h6>
                <p>
                  Professional grooming to keep your pets clean, healthy, and looking their best.
                </p>
                {/* <a className="btn btn-primary" href="services-single.html">read more</a> */}
              </div>
            </div>
          </div>
          {/* service 4 */}
          <div className="col-md-12 p-3">
            <div className="serviceBox">
              {/* service icon */}
              <div className="service-icon">
                <i className="flaticon-dog-with-first-aid-kit-bag" />
              </div>
              {/* service content */}
              <div className="service-content">
                <h6>Veterinary 24/7</h6>
                <p>
                  Veterinary support for emergencies and routine health checks ensuring your pet’s wellbeing anytime, anywhere.
                </p>
                {/* <a className="btn btn-primary" href="services-single.html">read more</a> */}
              </div>
            </div>
          </div>
          {/* service 5 */}
          <div className="col-md-12 p-3">
            <div className="serviceBox">
              {/* service icon */}
              <div className="service-icon">
                <i className="flaticon-syringe" />
              </div>
              {/* service content */}
              <div className="service-content">
                <h6>Vaccines</h6>
                <p>
                 Conducting vaccination programs to protect your pets from common diseases and keep them healthy.
                </p>
                {/* <a className="btn btn-primary" href="services-single.html">read more</a> */}
              </div>
            </div>
          </div>
          {/* service 6 */}
          <div className="col-md-12 p-3">
            <div className="serviceBox">
              {/* service icon */}
              <div className="service-icon">
                <i className="flaticon-dog-training-3" />
              </div>
              {/* service content */}
              <div className="service-content">
                <h6>Training</h6>
                <p>
                  Expert training sessions to teach your pets good behavior, obedience.
                </p>
                {/* <a className="btn btn-primary" href="services-single.html">read more</a> */}
              </div>
            </div>
          </div>
          {/*col-md-12  */}
        </div>
        {/* /owl-services */}
      </div>
      {/* /bg-light-custom */} </div>
    {/* /container */}
  </section>
  {/* / Section Ends */}
  {/* Section Blurb */}
  <section id="blurb" className="bg-secondary text-light">
    <div className="container">
      <div className="row">
        <div className="col-xl-8 position-relative">
          {/* image  */}
          <img src="/Assets/img/blurbimg.png" className="img-fluid blurb-img" alt />
        </div>
        <div className="col-xl-4 my-auto" data-aos="fade-down">
          <h2 className="res-margin">Join our club</h2>
          <p className="featured-text">Be part of something exciting! When you join our club, you get exclusive access to special offers, insider news, member-only events, and a community of like-minded individuals. Whether you're here to connect, learn, or just have fun </p>
          {/* button */}
          <a href="/contact" className="btn btn-primary">contact us</a>
        </div>
        {/* /col-lg */}
      </div>
      {/* /row */}
    </div>
    {/* /container */}
  </section>
  {/* SVG effect */}
  <svg id="bigTriangleColor" className="d-none d-sm-block" xmlns="http://www.w3.org/2000/svg" version="1.1" width="100%" height={100} viewBox="0 0 100 102" preserveAspectRatio="none">
    <path d="M0 0 L50 100 L100 0 Z" />
  </svg>
  {/* / Section Ends */}
  {/* Section About Us */}
  <section id="about" className="dog-bg2">
    <div className="container">
      <div className="section-heading text-center">
        <h2>About Us</h2>
      </div>
      {/* /Section-heading */}
    </div>
    {/* /container */}
    <div className="container block-padding pt-0">
      <div className="row">
        <div className="col-lg-6 my-auto">
          <h3>Caring for your pets</h3>
         <p> From proper nutrition and regular vet visits to daily affection and exercise, caring for your pet requires attention, time, and love. Every pet deserves a clean, safe, and nurturing environment to thrive in. </p> <p> Preventive care and early detection of issues can make a huge difference in your pet's health journey. Build a strong bond with your pet through consistent routines and positive reinforcement. </p> <ul className="custom ps-0"> <li>Ensure a balanced diet tailored to your pet’s breed, age, and health needs</li> <li>Maintain regular veterinary checkups and vaccinations</li> <li>Provide daily physical activity and mental stimulation</li> <li>Keep their environment clean, safe, and stress-free</li> <li>Show them love, attention, and gentle discipline</li> </ul>
          {/* /ul */}
        </div>
        {/* image */}
        <div className="col-lg-6">
          <img src="/Assets/img/about2.jpg" alt className="img-fluid border-irregular1" data-aos="zoom-in" />
        </div>
      </div>
      {/* /row */}
    </div>
    {/* /container */}
    <div className="bg-light-custom block-padding">
      <div className="container">
        <div id="counter" className="row">
          {/* Counter */}
          <div className="col-xl-3 col-md-6">
            <div className="counter">
              <i className="counter-icon fa fa-users" />
              {/* insert your final value on data-count= */}
              <div className="counter-value" data-count={1500}>0</div>
              <h3 className="title">Happy Clients</h3>
            </div>
            {/* /counter */}
          </div>
          {/* /col-lg */}
          {/* Counter */}
          <div className="col-xl-3 col-md-6">
            <div className="counter">
              <i className="counter-icon flaticon-dog-in-front-of-a-man" />
              {/* insert your final value on data-count= */}
              <div className="counter-value" data-count={14}>0</div>
              <h3 className="title">Professionals</h3>
            </div>
            {/* /counter */}
          </div>
          {/* /col-lg */}
          {/* Counter */}
          <div className="col-xl-3 col-md-6">
            <div className="counter">
              <i className="counter-icon flaticon-dog-2" />
              {/* insert your final value on data-count= */}
              <div className="counter-value" data-count={900}>0</div>
              <h3 className="title">Adopted Pets</h3>
            </div>
            {/* /counter */}
          </div>
          {/* /col-lg */}
          {/* Counter */}
          <div className="col-xl-3 col-md-6">
            <div className="counter">
              <i className="counter-icon flaticon-prize-badge-with-paw-print" />
              {/* insert your final value on data-count= */}
              <div className="counter-value" data-count={12}>0</div>
              <h3 className="title">Prizes</h3>
            </div>
            {/* /counter */}
          </div>
          {/* /col-lg */}
        </div>
        {/* /row */}
      </div>
      {/* /container */}
    </div>
    {/* /block-padding */}
   
    {/* /container */}</section>
  {/* / Section Ends */}
  {/* Section: Gallery */}
  <section id="gallery" className="dog-bg1 bg-light pb-0">
    <div className="container">
      <div className="section-heading text-center">
        <h2>Our Gallery</h2>
      </div>
      {/* /Section-heading */}
    </div>
    {/* /container */}
    {/* centered Gallery navigation */}
    {/* <ul className="nav nav-pills cat center-nav">
      <li className="nav-item">
        <p className="nav-link active"   data-bs-toggle="tab" data-filter="*">All</p>
      </li>
      <li className="nav-item">
        <p className="nav-link" data-bs-toggle="tab" data-filter=".dogscats">Dogs and Cats</p>
      </li>
      <li className="nav-item">
        <p className="nav-link"  data-bs-toggle="tab" data-filter=".other">Other Pets</p>
      </li>
    </ul> */}
    {/* /ul */}
    {/* Gallery */}
    <div id="gallery-isotope" className="mt-5 row ">
      {/* Image 1 */}
      <div className="dogscats col-lg-3 col-sm-6 col-md-6">
        <div className="isotope-item">
          <div className="gallery-thumb">
            <img className="img-fluid" src="/Assets/img/gallery/gallery1.jpg" alt />
            <p  title="You can add caption to pictures.">
              <span className="overlay-mask" />
            </p>							  							  
          </div>
        </div>
      </div>
      {/* Image 2 */}
      <div className="other col-lg-3 col-sm-6 col-md-6">
        <div className="isotope-item">
          <div className="gallery-thumb">
            <img className="img-fluid" src="/Assets/img/gallery/gallery2.jpg" alt />
            <p title="You can add caption to pictures.">
              <span className="overlay-mask" />
            </p>							  							  
          </div>
        </div>
      </div>
      {/* Image 3 */}
      <div className="other col-lg-3 col-sm-6 col-md-6">
        <div className="isotope-item">
          <div className="gallery-thumb">
            <img className="img-fluid" src="/Assets/img/gallery/gallery3.jpg" alt />
            <p title="You can add caption to pictures.">
              <span className="overlay-mask" />
            </p>							  							  
          </div>
        </div>
      </div>
      {/* Image 4 */}
      <div className="dogscats col-lg-3 col-sm-6 col-md-6">
        <div className="isotope-item">
          <div className="gallery-thumb">
            <img className="img-fluid" src="/Assets/img/gallery/gallery4.jpg" alt />
            <p title="You can add caption to pictures.">
              <span className="overlay-mask" />
            </p>							  							  
          </div>
        </div>
      </div>
      {/* Image 5 */}
      <div className="dogscats col-lg-3 col-sm-6 col-md-6">
        <div className="isotope-item">
          <div className="gallery-thumb">
            <img className="img-fluid" src="/Assets/img/gallery/gallery5.jpg" alt />
            <p title="You can add caption to pictures.">
              <span className="overlay-mask" />
            </p>							  							  
          </div>
        </div>
      </div>
      {/* Image 6 */}
      <div className="dogscats col-lg-3 col-sm-6 col-md-6">
        <div className="isotope-item">
          <div className="gallery-thumb">
            <img className="img-fluid" src="/Assets/img/gallery/gallery6.jpg" alt />
            <p title="You can add caption to pictures.">
              <span className="overlay-mask" />
            </p>							  							  
          </div>
        </div>
      </div>
      {/* Image 7 */}
      <div className="dogscats col-lg-3 col-sm-6 col-md-6">
        <div className="isotope-item">
          <div className="gallery-thumb">
            <img className="img-fluid" src="/Assets/img/gallery/gallery7.jpg" alt />
            <p title="You can add caption to pictures.">
              <span className="overlay-mask" />
            </p>							  							  
          </div>
        </div>
      </div>
      {/* Image 8 */}
      <div className="other col-lg-3 col-sm-6 col-md-6">
        <div className="isotope-item">
          <div className="gallery-thumb">
            <img className="img-fluid" src="/Assets/img/gallery/gallery8.jpg" alt />
            <p title="You can add caption to pictures.">
              <span className="overlay-mask" />
            </p>							  							  
          </div>
        </div>
      </div>
      {/* Image 9 */}
      <div className="other col-lg-3 col-sm-6 col-md-6">
        <div className="isotope-item">
          <div className="gallery-thumb">
            <img className="img-fluid" src="/Assets/img/gallery/gallery9.jpg" alt />
            <p title="You can add caption to pictures.">
              <span className="overlay-mask" />
            </p>							  							  
          </div>
        </div>
      </div>
      {/* Image 10 */}
      <div className="dogscats col-lg-3 col-sm-6 col-md-6">
        <div className="isotope-item">
          <div className="gallery-thumb">
            <img className="img-fluid" src="/Assets/img/gallery/gallery10.jpg" alt />
            <p title="You can add caption to pictures.">
              <span className="overlay-mask" />
            </p>							  							  
          </div>
        </div>
      </div>
      {/* Image 11 */}
      <div className="other col-lg-3 col-sm-6 col-md-6">
        <div className="isotope-item">
          <div className="gallery-thumb">
            <img className="img-fluid" src="/Assets/img/gallery/gallery11.jpg" alt />
            <p title="You can add caption to pictures.">
              <span className="overlay-mask" />
            </p>							  							  
          </div>
        </div>
      </div>
      {/* Image 12 */}
      <div className="dogscats col-lg-3 col-sm-6 col-md-6">
        <div className="isotope-item">
          <div className="gallery-thumb">
            <img className="img-fluid" src="/Assets/img/gallery/gallery12.jpg" alt />
            <p title="You can add caption to pictures.">
              <span className="overlay-mask" />
            </p>							  							  
          </div>
        </div>
      </div>
    </div>
    {/* /gallery-isotope*/}  
  </section>


  {/*/call-to-action */}{/* Section Adopt */}
<section className="bg-light py-5">
  <div className="container">

    <div className="text-center mb-4">
      <h2>Recommended Pets</h2>
      <p>Based on your interest</p>
    </div>

    <div className="row">
      {recommendedPets.map((pet) => (
        <div key={pet._id} className="col-lg-3 col-md-6 mb-4">
          <div className="card shadow-sm">

            <img
              src={`http://localhost:7300/upload/${pet.image}`}
              className="card-img-top"
              alt={pet.name ? pet.name.toString() : "Pet Image"}
              style={{ height: "180px", objectFit: "cover" }}
            />

            <div className="card-body text-center">
              <h5 className="card-title">{pet.name}</h5>

              <p className="text-muted m-0"><strong>Gender:</strong> {pet.gender}</p>
              <p className="text-muted m-0"><strong>Breed:</strong> {pet.breed}</p>
              <p className="text-muted m-0"><strong>Age:</strong> {pet.age}</p>
              <Link to={'/adopt'}><button className="btn btn-primary w-100">
                View Details
              </button></Link>
            </div>

          </div>
        </div>
      ))}
{/* 
      {(!userId) && (
        <p className="text-center text-danger">Please login to see recommended pets.</p>
      )}

      {(userId && pets.length === 0) && (
        <p className="text-center">No recommendations available.</p>
      )} */}



    </div>

  </div>
</section>

 

</div>

    </div>
  )
}
