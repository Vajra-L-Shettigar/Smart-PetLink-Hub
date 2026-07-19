import React from 'react'

export default function About() {
  return (
    <div>
      <div>
  <div className="jumbotron jumbotron-fluid overlay">
    <div className="jumbo-heading">
      {/* section-heading */}
      <div className="section-heading" data-aos="zoom-in">
        <h1>About Us</h1>
      </div>
      {/* /section-heading */}
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb">
          <li className="breadcrumb-item"><a href="/">Home</a></li>
          <li className="breadcrumb-item" aria-current="page">/ About us</li>
        </ol>
      </nav>
    </div>
    {/* /jumbo-heading */}
  </div>
  {/* /jumbotron */}
  {/* ==== Page Content ==== */}
  <div className="page">
    <div className="container block-padding pt-0">
      <div className="row">
        <div className="col-lg-6 my-auto">
          <h3>Caring for your pets</h3>
          <p>We are passionate about pets and committed to making pet care easier, more joyful, and accessible for everyone. Our mission is to connect pet lovers with the best selection of pets and high-quality products, all in one convenient platform. Whether you're looking to bring home a new companion or pamper your current one, we offer reliable services, trusted sellers, and an engaging experience.</p>
          {/* <p>Etiam rhoncus leo a dolor placerat, nec elementum ipsum convall Maecenas at arcu risus scelerisque laoree.</p> */}
          <ul className="custom ps-0">
            <li>Trusted platform offering quality pets and products.</li>
            <li>Easy ordering with customized product options.</li>
            <li>Focused on customer satisfaction and pet care.</li>
          </ul>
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
   
    {/* /container */}</div>
</div>

    </div>
  )
}
