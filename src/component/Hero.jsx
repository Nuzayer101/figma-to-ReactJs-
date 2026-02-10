import React from 'react'
import video from "../assets/Video (1).png"
import { Link } from 'react-router-dom'
const Hero = () => {
  return (
    <div className=' min-h-screen'>
        <h1 className=' text-2xl mt-2.5  md:text-5xl text-center text-white/65 font-semibold'>AI-driven tools for product teams</h1>
        <p className=' text-white/35 text-center mt-3.5'>Our landing page template works on all devices, so you only have to set it up once, <br/> and get beautiful results forever.</p>
        <div className=' flex justify-center mt-9 gap-5 '>
        
        <button className='bg-[#4F46E5] text-sm rounded-sm text-white capitalize font-semibold px-2.5 py-1'>Schedule Demo</button>
        <Link to="/register" className=' text-blue-50 border border-white/15 p-3 hover:bg-[#4F46E5] duration-150 text-sm'>Start Building  </Link>
      </div>

      <div className="relative w-[80%] h-[80vh] ml-10  md:ml-52 mt-10 rounded-3xl">
  <img className="w-full h-full object-cover" src={video} alt="" />
</div>

    </div>
  )
}

export default Hero