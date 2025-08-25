import React from 'react'
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes,Route } from 'react-router-dom'
import Home from './container/home/Home';
import AboutUs from './container/pages/AboutUs'
import Notices from './container/pages/Notices'
import Services from './container/pages/Services'
import CaseManagementSystem from './container/pages/CaseManagementSystem'
import Uploads from './container/pages/Uploads'
import Contact from './container/pages/Contact'

const Approuting = () => {
  return ( 
  <>
  <BrowserRouter>
  <Routes>
    <Route path='/' element = {<Home/>}/>
    <Route path='/AboutUs' element = {<AboutUs/>}>  
    </Route>
    <Route path='/Notices' element = {<Notices/>}/>
    <Route path='/Services' element = {<Services/>}/>
    <Route path='/CaseManagementSystem' element = {<CaseManagementSystem/>}/>
    <Route path='/Uploads' element = {<Uploads/>}/>
    <Route path='/Contact' element = {<Contact/>}/>
  </Routes>
  </BrowserRouter>
  </>    
  )
}

export default Approuting