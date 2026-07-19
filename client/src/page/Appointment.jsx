import React from 'react'

export default function Appointment() {
  return (
    <div>
         <div>
  <div className="jumbotron jumbotron-fluid overlay">
    <div className="jumbo-heading">
      {/* section-heading */}
      <div className="section-heading" data-aos="zoom-in">
        <h1>Contact Us</h1>
      </div>
      {/* /section-heading */}
      {/* Breadcrumbs */}
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb">
          <li className="breadcrumb-item"><a href="/">Home</a></li>
          <li className="breadcrumb-item active" aria-current="page">Contact Us</li>
        </ol>
      </nav>
    </div>
    {/* /jumbo-heading */}
  </div>
  {/* /jumbotron */}
  {/* ==== Page Content ==== */}
  <div className="page pb-0">
    <div className="container">
      <div className="row">
        {/* contact-info*/}
        <div className="contact-info col-lg-5">
          <h4>Send us a message!</h4>
          {/* Form Starts */}
          <div id="contact_form">
            <div className="form-group">
              <div className="row">
                <div className="col-md-6">
                  <label>Name<span className="required">*</span></label>
                  <input type="text" name="name" className="form-control input-field" required /> 
                </div>
                <div className="col-md-6">
                  <label>Email Address <span className="required">*</span></label>
                  <input type="email" name="email" className="form-control input-field" required /> 
                </div>
              </div>
              <div className="row">
                <div className="col-md-12">
                  <label>Subject</label>
                  <input type="text" name="subject" className="form-control input-field" /> 
                </div>
                <div className="col-md-12">
                  <label>Message<span className="required">*</span></label>
                  <textarea name="message" id="message" className="textarea-field form-control" rows={3} required defaultValue={""} />
                </div>
              </div>
              <button type="submit" id="submit_btn" value="Submit" className="btn btn-primary">Send message</button>
            </div>
            {/* /form-group*/}
            {/* Contact results */}
            <div id="contact_results" />
          </div>
          {/* /contact)form*/}
        </div>
        {/* /contact-info*/}
        <div className="col-lg-6 offset-lg-1 h-50 card bg-secondary res-margin ">
          <div className="contact-info text-light ">
            {/* contact-info*/}
            <div className="text-light">
              <h5>Information </h5>
              <p>Mei te apeirian omittantur reformidans, duo in appetere interesset concludaturque. Est eruditi erroribus liberavisse in.
              </p>
              {/* contact icons*/}
              <ul className="list-unstyled mt-5 list-contact">
                <li className="h7"><i className="fa fa-envelope margin-icon" /><a href="mailto:email@yoursite.com">email@yoursite.com</a></li>
                <li className="h7"><i className="fa fa-phone margin-icon" />(123) 456-789</li>
                <li className="h7"><i className="fa fa-map-marker margin-icon" />Pet Street 123 - New York</li>
              </ul>
              {/* /list*/}
            </div>
            {/* /text-light */}
          </div>
          {/* /contact-info*/}
        </div>
        {/* /col-lg*/}
      </div>
      {/* /row*/}
    </div>
    {/* /container */}
    {/* map*/}
    <div id="map-canvas" className="mt-5" data-aos="fade-down" />
  </div>
</div>
    </div>
  )
}
