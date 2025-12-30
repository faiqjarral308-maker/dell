import {BrowserRouter, Route,Routes} from "react-router-dom"
import React from 'react'
import Navbar from './Navbar'
// import LandingPage from './LandingPage'
// import Pic from './Pic'
// import Status from './Status'
// import Vission from './Vission'
// import Cards from './Cards'
import Service from "./component/Service"
import Lp from "./Lp"
import Bypass from "./component/bypass"
import Pic from "./Pic"
import Status from "./Status"
import Vission from "./Vission"


const App = () => {
  return (
    <>
   <BrowserRouter>
   <Routes>
    <Route path="/" element={<Navbar/>}/>
    <Route path="/service" element={<Service/>}/>
    <Route path="/Lp" element={<Lp/>}/>
    <Route path="/Bypass" element={<Bypass/>}/>
    <Route path="/Pic" element={<Pic/>}/>
    <Route path="/Stauts" element={<Status/>}/>
    <Route path="/Vission" element={<Vission/>}/>
   </Routes>
   </BrowserRouter>
       {/* <Navbar/>  */}
{/*       
      <Cards/>
      <Pic/>
      <Status/>
      <Vission/> */} 
      
    </>
    

    
  )
}

export default App