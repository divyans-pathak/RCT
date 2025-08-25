import React from "react";
import Slideshow from "../../shared/Slideshow";
import AboutusText from "../../shared/AboutusText";

const Home = () => {
  return (
    <>
      <div class="main-slider">
        <div class="container-fluid">
          <div class="row">
            <div class="col-12 col-sm-12 col-md-10 p-0">
              <Slideshow />
            </div>
            <div class="col-12 col-sm-12 col-md-2 blue-bg">
              <ul>
                <li>
                  <a href="#">Cause List</a>
                </li>
                <li>
                  <a href="#">Case Search</a>
                </li>
                <li>
                  <a href="#">Case Status</a>
                </li>
                <li>
                  <a href="#">Daily Orders</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div class="whats-new">
        <div class="container">
          <div class="whats-new-cont">
            <div class="news-control">
              <h2>What’s New</h2>
              <div class="pause-btn">
                <i class="fas fa-pause"></i>
              </div>
            </div>
            <div class="whhats-new-slider">
              <div id="whtnew" class="carousel slide" data-ride="carousel">
                <div class="carousel-inner">
                  <div class="carousel-item">
                    <a href="#">
                      Amendment to Rule-8 of RCT(Procedure) Rules 1989 regarding
                      places for filing claim application
                    </a>
                  </div>
                  <div class="carousel-item active">
                    <a href="#">
                      Rules 1989 regarding places for filing claim application
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div class="archiev-btn">
              <a href="" class="btn readmore">
                View All
              </a>
            </div>
          </div>
        </div>
      </div>
      {/* main Content */}
      <div class="about-bg">
        <div class="container">
          <div class="row">
            <div class="col-12 col-sm-12 col-md-12 col-lg-12">
              <div class="about-content">
                <h6>Welcome to</h6>
                <h2>Railway Claims Tribunal (RCT)</h2>
                <div class="underline"></div>
                <div className="home-about-preview">
                  <AboutusText showFullContent={false} />
                </div>
                <a href="/AboutUs" className="btn readmore2 mt-2">
                  Read More
                  <span>
                    <i className="fas fa-long-arrow-alt-right"></i>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="tender-bg">
        <div class="container">
          <div class="row">
            <div class="col-12 col-sm-12 col-md-12 col-lg-12 p-0">
              <ul
                class="nav d-flex justify-content-center"
                id="pills-tab-btm"
                role="tablist"
              >
                <li class="nav-item">
                  <a
                    class="nav-link active show"
                    id=""
                    data-toggle="pill"
                    href="#pills-auction"
                    role="tab"
                    aria-controls="pills-home"
                    aria-selected="true"
                  >
                    Tender Notice
                  </a>
                </li>
                <li class="nav-item">
                  <a
                    class="nav-link show"
                    id=""
                    data-toggle="pill"
                    href="#pills-pn"
                    role="tab"
                    aria-controls="pills-profile"
                    aria-selected="false"
                  >
                    Policy Circulars
                  </a>
                </li>
                <li class="nav-item">
                  <a
                    class="nav-link show"
                    id=""
                    data-toggle="pill"
                    href="#pills-tender"
                    role="tab"
                    aria-controls="pills-contact"
                    aria-selected="false"
                  >
                    MISCELLANEOUS DOCUMENTS
                  </a>
                </li>
              </ul>
              <div class="tab-content" id="pills-tabContent">
                <div
                  class="tab-pane fade active show"
                  id="pills-auction"
                  role="tabpanel"
                  aria-labelledby="pills-home-tab"
                >
                  <div class="row">
                    <div class="col-12 col-sm-12 col-md-12 col-lg-12 mb-4 d-flex justify-content-between align-items-center">
                      <div class="w-75 mw-50">
                        <h2>Auction Tender</h2>
                      </div>
                      <div class="w-25 mw-50">
                        <select class="form-control">
                          <option>Select DRT Location</option>
                        </select>
                      </div>
                    </div>
                    <div class="col-12 col-sm-12 col-md-12 col-lg-12">
                      <div class="table-responsive">
                        <table class="table table-striped common-table tender">
                          <thead>
                            <tr>
                              <th>Sl. No.</th>
                              <th>DRT/DRAT Name</th>
                              <th>Notice Title</th>
                              <th>Notice Issue Date</th>
                              <th>Document</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td>1</td>
                              <td>RCT CHANDIGARH</td>
                              <td>
                                SEALED QUOTATION FOR OUTSOURCING OF ONE WORKER
                                FOR HOUSEKEEPING/SANITATION
                              </td>
                              <td>06/06/2022</td>
                              <td>
                                <a href="javascript:script(0)">
                                  <i class="fas fa-file-pdf"></i>
                                </a>
                              </td>
                            </tr>
                            <tr>
                              <td>2</td>
                              <td>RCT BHUBNESHWAR</td>
                              <td>
                                Contractual Engagement for one post of
                                Stenographer in RCT, Bhubaneswar Bench
                              </td>
                              <td>26/05/2022</td>
                              <td>
                                <a href="javascript:script(0)">
                                  <i class="fas fa-file-pdf"></i>
                                </a>
                              </td>
                            </tr>
                            <tr>
                              <td>3</td>
                              <td>RCT ALLAHABAD</td>
                              <td>
                                Outsourcing of 04 Nos. PEON in RCT Allahabad
                                Bench
                              </td>
                              <td>02/06/2022</td>
                              <td>
                                <a href="javascript:script(0)">
                                  <i class="fas fa-file-pdf"></i>
                                </a>
                              </td>
                            </tr>
                            <tr>
                              <td>4</td>
                              <td>RCT ALLAHABAD</td>
                              <td>
                                Outsourcing of 02 Nos. DATA ENTRY OPERATOR (DEO)
                                in RCT Allahabad Bench
                              </td>
                              <td>02/06/2022</td>
                              <td>
                                <a href="javascript:script(0)">
                                  <i class="fas fa-file-pdf"></i>
                                </a>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  class="tab-pane fade"
                  id="pills-pn"
                  role="tabpanel"
                  aria-labelledby="pills-profile-tab"
                >
                  ...
                </div>
                <div
                  class="tab-pane fade"
                  id="pills-tender"
                  role="tabpanel"
                  aria-labelledby="pills-contact-tab"
                >
                  ...
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="media-section">
        <div class="container">
          <div class="row">
            <div class="col-12 col-sm-12 col-md-12 col-lg-4 media-bg">
              <div class="media-heading">
                <h6>
                  In <span class="underline-in"></span>
                </h6>
                <h2>MEDIA</h2>
              </div>
              <ul class="parent">
                <li>
                  <a href="#">Press Release/Briefings</a>
                </li>
                <li>
                  <a href="#">FAQ</a>
                </li>
                <li>
                  <a href="#">Publication</a>
                </li>
                <li>
                  <a href="#">Events</a>
                </li>
                <li>
                  <a href="#">Photo Gallery</a>
                </li>
                <li>
                  <a href="#">Video Gallery</a>
                </li>
              </ul>
            </div>
            <div class="col-12 col-sm-12 col-md-12 col-lg-8 gallery">
              <div class="media-heading">
                <h6>
                  In <span class="underline-in"></span>
                </h6>
                <h2>MEDIA</h2>
              </div>
              <div class="row w-100">
                <div class="col-12 col-sm-12 col-md-12 col-lg-6">
                  <div class="card">
                    <img
                      class="card-img-top"
                      src="images/photo1.jpg"
                      alt="Card image cap"
                    />
                    <div class="card-body">
                      <p class="card-text">
                        Hyderabad: Railway Tribunal resolves 400 cases, mostly
                        virtually
                      </p>
                    </div>
                  </div>
                </div>
                <div class="col-12 col-sm-12 col-md-12 col-lg-6">
                  <div class="card">
                    <img
                      class="card-img-top"
                      src="images/photo2.jpg"
                      alt="Card image cap"
                    />
                    <div class="card-body">
                      <p class="card-text">
                        Hyderabad: Railway Tribunal resolves 400 cases, mostly
                        virtually
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="gray-bg">
        <div class="container">
          <div class="row mt-3">
            <div class="col-12">
              <div id="footer-gov" class="owl-carousel owl-theme">
                <a href="#">
                  <img src="images/f1.png" class="" />
                </a>
                <a href="#">
                  <img src="images/f2.png" class="" />
                </a>
                <a href="#">
                  <img src="images/f3.png" class="" />
                </a>
                <a href="#">
                  <img src="images/f4.png" class="" />
                </a>
                <a href="#">
                  <img src="images/f5.png" class="" />
                </a>
                <a href="#">
                  <img src="images/f6.png" class="" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
