import { Routes, Route } from "react-router-dom";
import './App.css'
import ScrollToTop from "./components/ScrollToTop";
import BharatSellers from "./pages/BharatSellers";
import Home from "./components/Home";
import CretonoIndustries from "./pages/CretonoIndustries";
import MakhavaFoods from "./pages/MakhavaFoods";
import GluonceLighting from "./pages/GluonceLighting";
import EntoricEnergy from "./pages/EntoricEnergy";
import QuarkoDigital from "./pages/QuarkoDigital";
import UpquakroTechnologies from "./pages/UpquakroTechnologies";


function App() {
  return (<>
      <ScrollToTop/>
      <Routes>
      <Route path='/' element={ <Home/> }  />
      <Route path='/BharatSellers' element={ <BharatSellers/>} /> 
      <Route path='/CretonoIndustries' element={ <CretonoIndustries/>} />
      <Route path='/GluonceLighting' element={ <GluonceLighting/>} />
      <Route path='/EntoricEnergy' element={ <EntoricEnergy/>} />
      <Route path='/MakhavaFoods' element={ <MakhavaFoods />} />
      <Route path='/QuarkoDigital' element={ <QuarkoDigital/>} />
      <Route path='/UpquarkoTechnology' element={ <UpquakroTechnologies/> } />
      </Routes>
 </> );
}

export default App;
