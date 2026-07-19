import React from 'react'

export default function Service() {
  return (
    <div>
     <div>
  <div className="jumbotron jumbotron-fluid overlay">
    <div className="jumbo-heading">
      {/* section-heading */}
      <div className="section-heading" data-aos="zoom-in">
        <h1>Our Services</h1>
      </div>
      {/* /section-heading */}
      {/* Breadcrumbs */}
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb">
          <li className="breadcrumb-item"><a href="/">Home</a></li>
          <li className="breadcrumb-item active" aria-current="page">Services</li>
        </ol>
      </nav>
      {/* /nav */}
    </div>
    {/* /jumbo-heading */}
  </div>
  {/* /jumbotron */}
  {/* ==== Page Content ==== */}
  <div className="page">
    <div className="container">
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
                <a className="btn btn-primary" href="services-single.html">read more</a>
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
                <a className="btn btn-primary" href="services-single.html">read more</a>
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
                <a className="btn btn-primary" href="services-single.html">read more</a>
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
                <a className="btn btn-primary" href="services-single.html">read more</a>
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
                <a className="btn btn-primary" href="services-single.html">read more</a>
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
                <a className="btn btn-primary" href="services-single.html">read more</a>
              </div>
            </div>
          </div>
          {/*col-md-12  */}
        </div>
        {/* /owl-services */}
      </div>
      {/* /bg-light-custom */} </div>
    {/*/ container */}
    <div className="container bottom-block-padding">
      <div className="row">
        <div className="col-lg-5">
          {/* Image */}
          <img src="/Assets/img/services3.png" alt data-aos="fade-down" className="img-fluid" />
        </div>
        {/*/ col-lg */}
        <div className="col-lg-7 my-auto p-3">
          <h4>Contact us today!</h4>
          <p> Have questions, need assistance, or want to learn more about our services? We're here to help! Reach out to our friendly team through phone, email, or our online contact form. Whether you're ready to get started or just exploring your options, we'd love to hear from you.</p>
          <p><strong> Let's connect and bring your ideas to life!.</strong></p>
          <a className="btn btn-primary" href="/contact"> Contact us</a>
        </div>
        {/*/col-lg  */}
      </div>
      {/*/row */}
    </div>
    {/* /container */}
  </div>
</div>


      
    </div>
  )
}
