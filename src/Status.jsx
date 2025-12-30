import React from 'react'

const Status = () => {
  return (
    <>
    <div className="check bg-no-repeat bg-cover bg-center mt-4 h-[30vh] flex items-center gap-10 justify-center  "style={{backgroundImage:"url(/bgimg.png)"}}> 
        <div className="cardse rounded-2xl border-2 border-[#cf17d2] w-[50vh] py-4 text-center">
            <h1 className='text-7xl font-bold text-white font-sans'>15+</h1>
            <h1 className='text-4xl font-bold text-white font-sans mt-4'>Year ExPerice</h1>

        </div>
        <div className="cardse rounded-2xl border-2 border-[#cf17d2] w-[50vh] py-4 text-center">
            <h1 className='text-7xl font-bold text-white font-sans'>3K</h1>
            <h1 className='text-4xl font-bold text-white font-sans mt-4'>HaPPy Client</h1>

        </div>
        <div className="cardse rounded-2xl border-2 border-[#cf17d2] w-[50vh] py-4 text-center">
            <h1 className='text-7xl font-bold text-white font-sans'>100%</h1>
            <h1 className='text-4xl font-bold text-white font-sans mt-4'>Satisfiction</h1>

        </div>
    </div>
    </>
  )
}

export default Status