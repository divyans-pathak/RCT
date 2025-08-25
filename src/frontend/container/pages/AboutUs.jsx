import React, { useState, useEffect } from "react";
import Breadcrumb from "../../shared/Breadcrumb";
import AboutusText from "../../shared/AboutusText";

const AboutUs = () => {
  const [pageContent, setPageContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const response = await fetch(
          "http://164.52.201.69/rct_application/public/api/v1/get-pagemanagement/20"
        );
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const result = await response.json();
        console.log("API Response:", result); // For debugging
        if (result.status === 200 && result.data) {
          setPageContent(result.data);
        } else {
          throw new Error("Invalid data format");
        }
        setLoading(false);
      } catch (err) {
        console.error("Error:", err); // For debugging
        setError("Error fetching content: " + err.message);
        setLoading(false);
      }
    };

    fetchContent();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;
  if (!pageContent) return <div>No content available</div>;

  return (
    <>
      <div className="inner-bg">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="b-title">
                <h5>About US</h5>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Breadcrumb />

      {/* main content */}
      <div className="about-bg inner-page-section">
        <div className="container">
          <div className="row">
            <div className="col-12 col-sm-12 col-md-12 col-lg-3 p-static">
              <div className="bg-shade"></div>
              <div className="right-menu">
                <h3>Related Links</h3>
                <ul>
                  <li>
                    <a className="active" href="#">
                      Act &amp; Rules
                    </a>
                  </li>
                  <li>
                    <a href="#">Notices/Circulars</a>
                  </li>
                  <li>
                    <a href="#">Services</a>
                  </li>
                  <li>
                    <a href="#">Case Management System</a>
                  </li>
                  <li>
                    <a href="#">Order</a>
                  </li>
                  <li>
                    <a href="#">Uploads</a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-12 col-sm-12 col-md-12 col-lg-9">
              <div className="about-content">
                <h6>Welcome to</h6>
                <h2>Railway Claims Tribunal (RCT)</h2>
                <div className="underline"></div>

                {/* Main content and its sub-pages */}
                <AboutusText showFullContent={true} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AboutUs;
