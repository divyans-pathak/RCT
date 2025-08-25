import React from 'react'
import { Link, NavLink } from 'react-router-dom'

const Header = () => {
  return (
    <>
      <div class="top-header">
        <div class="container container-fluid-2">
          <div class="row align-items-center justify-content-end">
            <div class="col-12 col-sm-12 col-md-8 col-lg-5 top-right-nav d-flex">
              <ul>
                <li>
                  <a href="#" class="hide">
                    <img src="images/skip.png" alt="skip to main content" />
                  </a>
                </li>
                <li class="text-size">
                  <a class="pt-1" href="#">A -</a>
                  <a class="pt-1" href="#">A</a>
                  <a class="pt-1" href="#">A+</a>
                  <a href="#" class="blackbg p-1">A</a>
                  <a href="#" class="whitebg p-1">A</a>
                </li>
                <li class="nobdr lang">
                  <select>
                    <option>English</option>
                    <option>Eng</option>
                    <option>Hin</option>
                  </select>
                </li>
                <li class="nobdr search">
                  <a href="#">
                    <i class="fas fa-search"></i>
                  </a>
                </li>
              </ul>
              <div class="loginbtn">
                <a href="#" class="btn loginbtn-top">
                  <span>
                    <img
                      src="images/login.png"
                      class="img-fluid bg-gluid"
                    /> </span
                  >Login
                </a>
              </div>
            </div>
          </div>
        </div>
        </div>
        <div class="logo-sec-wraper">
        <div class="container">
            <div
            class="d-flex justify-content-between flex-wrap align-items-center"
            >
            <div class="col-12 col-sm-12 col-md-12 col-lg-4 logo-sec">
                <a href="#" class="logo-align">
                <img src="images/emblem-dark.png" alt="emblem" />
                <div class="brand-text">
                    <h4>
                    Railway Claims Tribunal
                    <span>Online Court services of RCT</span>
                    </h4>
                </div>
                </a>
            </div>
            <div
                class="col-12 col-sm-12 col-md-12 col-lg-8 d-flex justify-content-end navbar-section"
            >
                <nav class="navbar navbar-expand-lg navbar-light custom-nav w-100">
                <button
                    class="navbar-toggler"
                    type="button"
                    data-toggle="collapse"
                    data-target="#navbarSupportedContent"
                    aria-controls="navbarSupportedContent"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul class="navbar-nav mr-auto">
                    <li class="nav-item active">
                        <a class="nav-link" href="/">
                        <i class="fas fa-home"></i>
                        </a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="/AboutUs">About Us</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="/Notices"
                        >Notices/Circulars</a
                        >
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="/Services">Services</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="/CaseManagementSystem">Case Management System</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="/Uploads">Uploads</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="/Contact"> Contact</a>
                    </li>
                    </ul>
                </div>
                </nav>
            </div>
            </div>
        </div>
        </div>
    </>
  )
}

export default Header