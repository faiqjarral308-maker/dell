import React from 'react'

const Cards = () => {
  return (
    <>
    <div className="cards bg-[#0e9d9d] mt-10  h-[700px] min-w-40 ">
     <div className="class text-white ">
        <h1 className='text-4xl  font-bold text-center'>OUR SERVICES</h1>
     </div>
     
     <div className="grid grid-cols-4 gap-10 w-[80%] mx-auto mt-12">

     
     <div className="bg-white rounded-3xl p-3 py-12 text-center   hover:bg-gradient-to-r from-[#2e87a0] to-[#475192] hover:text-white">
        <img src="/card1.png" alt="" className='h-20 rounded-full mx-auto '/>
        <h1 className='py-4  text-[#cc17d2] font-bold text-lg hover:text-white'>Web Devalopment</h1>
        <h2 className=' '>view Detail</h2>

     </div> 
     <div className="bg-white rounded-3xl p-3 py-10 text-center hover:bg-gradient-to-r from-[#2e87a0] to-[#475192] hover:text-white ">
        <img src="/card2.png" alt="" className='h-20 rounded-full mx-auto '/>
        <h1 className='py-4  text-[#cc17d2] font-bold text-lg '>App devalopment</h1>
        <h2 className=' '>view Detail</h2>

     </div>
     <div className="bg-white rounded-3xl p-3 py-10 text-center   hover:bg-gradient-to-r from-[#2e87a0] to-[#475192] hover:text-white ">
        <img src="/card3.png" alt="" className='h-20 rounded-full mx-auto '/>
        <h1 className='py-4  text-[#cc17d2] font-bold text-lg '>Software devalopment</h1>
        <h2 className=' '>view Detail</h2>

     </div>
     <div className="bg-white rounded-3xl p-3 py-10 text-center   hover:bg-gradient-to-r from-[#2e87a0] to-[#475192] hover:text-white ">
        <img src="/card4.png" alt="" className='h-20 rounded-full mx-auto '/>
        <h1 className='py-4  text-[#cc17d2] font-bold text-lg '>Data Science</h1>
        <h2 className=' '>view Detail</h2>

     </div>
    
     <div className="bg-white rounded-3xl p-3 py-10 text-center   hover:bg-gradient-to-r from-[#2e87a0] to-[#475192] hover:text-white ">
        <img src="/card3.png" alt="" className='h-20 rounded-full mx-auto '/>
        <h1 className='py-4  text-[#cc17d2] font-bold text-lg '>Graphic Design</h1>
        <h2 className=' '>view Detail</h2>

     </div>
      <div className="bg-white rounded-3xl p-3 py-10 text-center   hover:bg-gradient-to-r from-[#2e87a0] to-[#475192] hover:text-white ">
        <img src="/card1.png" alt="" className='h-20 rounded-full mx-auto '/>
        <h1 className='py-4  text-[#cc17d2] font-bold text-lg '>S E O</h1>
        <h2><a href="">view Detail</a></h2>

     </div>
      <div className="bg-white rounded-3xl p-3 py-10 text-center   hover:bg-gradient-to-r from-[#2e87a0] to-[#475192] hover:text-white ">
        <img src="/card1.png" alt="" className='h-20 rounded-full mx-auto '/>
        <h1 className='py-4  text-[#cc17d2] font-bold text-lg '>UX/UI Design</h1>
        <h2 className=' '>view Detail</h2>

     </div>
      <div className="bg-white rounded-3xl p-3 py-10 text-center   hover:bg-gradient-to-r from-[#2e87a0] to-[#475192] hover:text-white ">
        <img src="/card1.png" alt="" className='h-20 rounded-full mx-auto '/>
        <h1 className='py-4  text-[#cc17d2] font-bold text-lg '>Machine Language</h1>
        <h2 className=' '>view Detail</h2>

     </div>
   
     </div>
     </div>
     </>
  )
}

export default Cards