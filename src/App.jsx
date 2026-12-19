import './App.css'
import Navbar from './components/Navbar';
import Hero from "./components/Hero";
import BusinessCategories from "./components/BusinessCategories";
import About from './components/About';
import OurBusinesses from './components/OurBusinesses';
import OurValues from './components/OurValues';
import OurVision from './components/OurVision';
import Contact from './components/Contact';


function App() {
  return (<>
      <Navbar />
      <Hero/>
      <BusinessCategories/>
      <About/>
      <OurBusinesses/>
      <OurValues/>
      <OurVision/>
      <Contact/>        
 </> );
}

export default App;
