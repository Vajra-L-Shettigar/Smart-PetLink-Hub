import React from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <div>
     <footer className="text-light">
  <div className="container">
    <div className="row">
      <div className="col-lg-6">
        <Link className="navbar-brand" to="/"><i className="flaticon-dog-20" /><span>PET LINKHUB</span></Link>
        <p className="mt-3">Explore a variety of adorable<br /> pets looking for their forever homes.<br />
         Start your journey to friendship and<br /> happiness with a new furry companion!</p>
      </div>
      {/*/ col-lg */}
      <div className="col-lg-3">
        <h6><i className="fas fa-envelope margin-icon" />Contact Us</h6>
        <ul className="list-unstyled">
          <li>(+91) 9456732112</li>
          <li>email@yoursite.com</li>
          <li>Pet Street 123 - Manglore </li>
        </ul>
        {/*/ul */}
      </div>
      {/*/ col-lg */}
      <div className="col-lg-3">
        <h6><i className="far fa-clock margin-icon" />Working Hours</h6>
        <ul className="list-unstyled">
          <li>Open 9am - 10pm</li>
          <li>Holidays - Closed</li>
          <li>Weekends - Closed</li>
        </ul>
        {/*/ul */}
      </div>
      {/*/ col-lg */}
    </div>
    {/*/ row*/}
    <div className="row">
      <div className="credits col-sm-12">
        <p>Designed by : PET LINKHUB </p>
      </div>
    </div>
    {/*/ row */}
  </div>
  {/*/ container */}
  {/* Go To Top Link */}
  <div className="d-none d-md-block">
    <a href="#top" className="back-to-top"><i className="fa fa-angle-up" /></a>
  </div>
  {/*/page-scroll*/}
</footer>

    </div>
  )
}
