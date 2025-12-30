import React from 'react'
// import LandingPage from './LandingPage'
// import Cards from './Cards'
// import Pic from './Pic'
// import Status from './Status'
// import Vission from './Vission'
import { FaFacebook, FaLinkedin, FaTiktok, FaWhatsapp, FaYoutube } from 'react-icons/fa'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
 <>
  <div className="flex justify-around text-[20px] font-bold text-white bg-[#5b7fac] md:w [50%]">
     
      <h2 className='text-center '>FREE CONSULT</h2>
      <h2>Free Site Audit</h2>
      <h2>free demo class</h2>

      <ul className='flex gap-4 items-center'>
        <li><FaFacebook /></li>
        <li><FaWhatsapp /></li>
        <li><FaLinkedin /></li>
        <li><FaTiktok /></li>
        <li><FaYoutube /></li>
      </ul>
  
  </div>
    <div className='navbar flex justify-between items-center w-[85%] mx-auto h-[80px]'>
     <div className='logo'>
      <img src="/logo.png" alt="" className='h-[80px] w-[80px]' />
     </div>
     <div className="nav font-semibold ">
      <ul className='gap-10 justify-around hidden md:flex p-9  '>
        <Link to="/Lp">
      <li className='text-pink-500 corser-pointer'>Home</li>
      </Link>
      <Link to="/service">
       <li className='hover:text-[#ed70ba] hover:underline cursor-pointer'>Services</li>
      </Link>
      <Link to="/Bypass">
      <li className='hover:text-[#ed70ba] hover:underline cursor-pointer'>About</li>
      </Link>
      <Link to="/Pic">
      <li className='hover:text-[#ed70ba] hover:underline cursor-pointer'>portfolio</li>
      </Link>
      <Link to ="/Stauts">
      <li className='hover:text-[#ed70ba] hover:underline cursor-pointer'>Blog</li>
      </Link>
      <Link to =" /Vission">
      <li className='hover:text-[#ed70ba] hover:underline cursor-pointer'>Contact</li>
      </Link>
      <li className='hover:text-[#ed70ba] hover:underline cursor-pointer'> Site Rafrence</li>
      </ul>
     </div>
     <button className=' text-xl bg-gradient-to-r from-[#2e87a0] to-[#475192] text-white h-12 w-40 rounded-md font-bold hover:bg-gradient-to-t hover:from-[#cd16af] hover:to-[#cd16af] hover:text-underline'>Free Cosulet</button>
   </div>
    </>  )
}

export default Navbar