import React from 'react'
import Navbar from './Navbar'

const LandingPage = () => {
  return (
<div>
  <Navbar/>
        <div className="text-center bg-no-repeat font-aril bg-cover bg-center p-60  w-[85%] mx-auto h-[80px]" style={{backgroundImage:"url(/landing-page.png)"}}>
            <h1 className='text-white text-7xl font-thinbold'>welcome   to   <span className='text-[#cd16af]'>code</span><span className='text-[#08c5c8]'>vista</span></h1>
            <h2 className='text-[#cd16af] text-4xl font-bold font-serif mt-10'>Your Vision Our Innovation </h2>
            <p className='text-blue-400 font-bold mt-8'>When vision meets code: Experience it with CodesVista</p>
            <button className='bg-gray-500 text-white w-36 h-12 text-2xl font-bold mt-6 rounded-3xl text-center uppercase font-mono hover:bg-[#cd16af] hover:underline'>join us</button>
        </div>
        
          
    
    </div>
      )
}

export default LandingPage