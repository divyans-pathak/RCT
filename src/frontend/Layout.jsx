import React from 'react'
import Header from './shared/Header'
import Home from './container/home/Home'
import Footer from './shared/Footer'
import Slider from './shared/Slider'
import Approuting from './Approuting'
import { BrowserRouter } from 'react-router-dom'



const Layout = () => {
  return (
   <>
    <Header />
    <Approuting />
    <Footer />
   </>
  )
}

export default Layout