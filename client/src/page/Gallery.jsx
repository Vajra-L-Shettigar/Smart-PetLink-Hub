import React from 'react'

export default function Gallery() {
  return (
    <div>
      <div>
  <div className="jumbotron jumbotron-fluid overlay">
    <div className="jumbo-heading">
      {/* section-heading */}
      <div className="section-heading" data-aos="zoom-in">
        <h1>Gallery  </h1>
      </div>
      {/* /section-heading */}
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb">
          <li className="breadcrumb-item"><a href="/">Home</a></li>
          <li className="breadcrumb-item active" aria-current="page">Gallery  </li>
        </ol>
      </nav>
    </div>
    {/* /jumbo-heading */}
  </div>
  {/* /jumbotron */}
  {/* ==== Page Content ==== */}
  <div className="page pb-0">
    {/* centered Gallery navigation */}
    <ul className="nav nav-pills cat center-nav">
      <li className="nav-item">
        <a className="nav-link active" href="#" data-bs-toggle="tab" data-filter="*">All</a>
      </li>
      <li className="nav-item">
        <a className="nav-link" href="#" data-bs-toggle="tab" data-filter=".dogscats">Dogs and Cats</a>
      </li>
      <li className="nav-item">
        <a className="nav-link" href="#" data-bs-toggle="tab" data-filter=".other">Other Pets</a>
      </li>
    </ul>
    {/* /ul */}
    {/* Gallery */}
    <div id="gallery-isotope" className="mt-5 row">
      {/* Image 1 */}
      <div className="dogscats col-lg-3 col-sm-6 col-md-6">
        <div className="isotope-item">
          <div className="gallery-thumb">
            <img className="img-fluid" src="/Assets/img/gallery/gallery1.jpg" alt />
            <a href="img/gallery/gallery1.jpg" title="You can add caption to pictures.">
              <span className="overlay-mask" />
            </a>							  							  
          </div>
        </div>
      </div>
      {/* Image 2 */}
      <div className="other col-lg-3 col-sm-6 col-md-6">
        <div className="isotope-item">
          <div className="gallery-thumb">
            <img className="img-fluid" src="/Assets/img/gallery/gallery2.jpg" alt />
            <a href="img/gallery/gallery2.jpg" title="You can add caption to pictures.">
              <span className="overlay-mask" />
            </a>							  							  
          </div>
        </div>
      </div>
      {/* Image 3 */}
      <div className="other col-lg-3 col-sm-6 col-md-6">
        <div className="isotope-item">
          <div className="gallery-thumb">
            <img className="img-fluid" src="/Assets/img/gallery/gallery3.jpg" alt />
            <a href="img/gallery/gallery3.jpg" title="You can add caption to pictures.">
              <span className="overlay-mask" />
            </a>							  							  
          </div>
        </div>
      </div>
      {/* Image 4 */}
      <div className="dogscats col-lg-3 col-sm-6 col-md-6">
        <div className="isotope-item">
          <div className="gallery-thumb">
            <img className="img-fluid" src="img/gallery/gallery4.jpg" alt />
            <a href="img/gallery/gallery4.jpg" title="You can add caption to pictures.">
              <span className="overlay-mask" />
            </a>							  							  
          </div>
        </div>
      </div>
      {/* Image 5 */}
      <div className="dogscats col-lg-3 col-sm-6 col-md-6">
        <div className="isotope-item">
          <div className="gallery-thumb">
            <img className="img-fluid" src="img/gallery/gallery5.jpg" alt />
            <a href="img/gallery/gallery5.jpg" title="You can add caption to pictures.">
              <span className="overlay-mask" />
            </a>							  							  
          </div>
        </div>
      </div>
      {/* Image 6 */}
      <div className="dogscats col-lg-3 col-sm-6 col-md-6">
        <div className="isotope-item">
          <div className="gallery-thumb">
            <img className="img-fluid" src="img/gallery/gallery6.jpg" alt />
            <a href="img/gallery/gallery6.jpg" title="You can add caption to pictures.">
              <span className="overlay-mask" />
            </a>							  							  
          </div>
        </div>
      </div>
      {/* Image 7 */}
      <div className="dogscats col-lg-3 col-sm-6 col-md-6">
        <div className="isotope-item">
          <div className="gallery-thumb">
            <img className="img-fluid" src="img/gallery/gallery7.jpg" alt />
            <a href="img/gallery/gallery7.jpg" title="You can add caption to pictures.">
              <span className="overlay-mask" />
            </a>							  							  
          </div>
        </div>
      </div>
      {/* Image 8 */}
      <div className="other col-lg-3 col-sm-6 col-md-6">
        <div className="isotope-item">
          <div className="gallery-thumb">
            <img className="img-fluid" src="img/gallery/gallery8.jpg" alt />
            <a href="img/gallery/gallery8.jpg" title="You can add caption to pictures.">
              <span className="overlay-mask" />
            </a>							  							  
          </div>
        </div>
      </div>
      {/* Image 9 */}
      <div className="other col-lg-3 col-sm-6 col-md-6">
        <div className="isotope-item">
          <div className="gallery-thumb">
            <img className="img-fluid" src="img/gallery/gallery9.jpg" alt />
            <a href="img/gallery/gallery9.jpg" title="You can add caption to pictures.">
              <span className="overlay-mask" />
            </a>							  							  
          </div>
        </div>
      </div>
      {/* Image 10 */}
      <div className="dogscats col-lg-3 col-sm-6 col-md-6">
        <div className="isotope-item">
          <div className="gallery-thumb">
            <img className="img-fluid" src="img/gallery/gallery10.jpg" alt />
            <a href="img/gallery/gallery10.jpg" title="You can add caption to pictures.">
              <span className="overlay-mask" />
            </a>							  							  
          </div>
        </div>
      </div>
      {/* Image 11 */}
      <div className="other col-lg-3 col-sm-6 col-md-6">
        <div className="isotope-item">
          <div className="gallery-thumb">
            <img className="img-fluid" src="img/gallery/gallery11.jpg" alt />
            <a href="img/gallery/gallery11.jpg" title="You can add caption to pictures.">
              <span className="overlay-mask" />
            </a>							  							  
          </div>
        </div>
      </div>
      {/* Image 12 */}
      <div className="dogscats col-lg-3 col-sm-6 col-md-6">
        <div className="isotope-item">
          <div className="gallery-thumb">
            <img className="img-fluid" src="img/gallery/gallery12.jpg" alt />
            <a href="img/gallery/gallery12.jpg" title="You can add caption to pictures.">
              <span className="overlay-mask" />
            </a>							  							  
          </div>
        </div>
      </div>
    </div>
    {/* /gallery-isotope*/}  
  </div>
</div>

    </div>
  )
}
