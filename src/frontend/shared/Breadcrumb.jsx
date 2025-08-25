import React from 'react'
import { Link, useLocation } from 'react-router-dom'

const Breadcrumb = () => {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  return (
    <div className="breadcrumb-bg">
      <div className="container">
        <div className="row">
          <div className="col-12 col-sm-12 col-md-12 col-lg-12">
            <nav aria-label="breadcrumb">
              <ol className="breadcrumb">
                <li className="breadcrumb-item">
                  <Link to="/">Home</Link>
                </li>
                {pathnames.map((name, index) => {
                  const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
                  const isLast = index === pathnames.length - 1;
                  
                  return isLast ? (
                    <li 
                      className="breadcrumb-item active" 
                      aria-current="page"
                      key={name}
                    >
                      {name.charAt(0).toUpperCase() + name.slice(1)}
                    </li>
                  ) : (
                    <li className="breadcrumb-item" key={name}>
                      <Link to={routeTo}>
                        {name.charAt(0).toUpperCase() + name.slice(1)}
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </nav>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Breadcrumb