
import React from 'react';
import Hero from './Hero.jsx';
import About from './About';
import BusinessCategories from './BusinessCategories';
import OurBusinesses from './OurBusinesses';
import OurVision from './OurVision';
import Contact from './Contact';
import Navbar from './Navbar';

function Home() {
  return (
    <>   
         <Navbar/>
        <Hero/> 
        <BusinessCategories/>
        <About/> 
        <OurBusinesses/>
        <OurVision/> 
        <Contact/>
    </>
  )
}

export default Home
