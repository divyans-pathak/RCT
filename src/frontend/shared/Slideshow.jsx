import React, { useState, useEffect } from 'react'

const Slideshow = () => {
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBanners = async () => {
      try {
        const response = await fetch('http://164.52.201.69/rct_application/public/api/v1/get-banners/8');
        if (!response.ok) {
          throw new Error('Network not ok');
        }
        const data = await response.json();
        setBanners(data.data || []);
        setLoading(false);
        } catch (err) {
        setError('Error fetching banners: ' + err.message);
        setLoading(false);
      }
    };

    fetchBanners();
  }, []);
console.log(banners)

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div id="demo" className="carousel slide banner" data-ride="carousel">
      {/* The slideshow */}
      <div className="carousel-inner">
        {banners.map((banner, index) => (
          <div className={`carousel-item ${index === 0 ? 'active' : ''}`} key={banner.id}>
            <img
              src={banner.image_url}
              className="banner-img"
              alt={banner.title || 'Home slider'}
            />
            <div className="carousel-content">
                    <h2>
                      The Securitisation & Reconstruction of Financial Assets
                    </h2>
              
                <div className="banner-btn mt-4">
                  <a href={'/AboutUs'} className="btn knowmore">
                    Read More
                    <span>
                      <i className="fas fa-chevron-right"></i>
                    </span>
                  </a>
                </div>
              
            </div>
          </div>
        ))}
      </div>
      <div className="control-navigate">
        <a className="carousel-control-prev" href="#demo" data-slide="prev">
          <span className="carousel-control-prev-icon"></span>
        </a>
        <a className="carousel-control-next" href="#demo" data-slide="next">
          <span className="carousel-control-next-icon"></span>
        </a>
      </div>
    </div>
  )
}

export default Slideshow


