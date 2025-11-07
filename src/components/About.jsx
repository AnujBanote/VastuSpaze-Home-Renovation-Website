import React from 'react'
import aboutImage from '../assets/about.webp'
const About = () => {
  return (
    <section className='max-w-7xl mx-auto border-b-3 border-slate-200 mt-20' id='about'>
        <h2 className='text-xl lg:text-3xl tracking-tighter text-center uppercase mb-12 mx-4'>About</h2>
        <div className='flex flex-col items-center lg:space-x-8 mx-4 mb-20 '>
            <div className='mb-8 lg:mb-0'>
                <img src={aboutImage} alt="About VastuSpaze" className='w-full h-auto' />
            </div>
            <p className='text-lg lg:text-3xl font-light text-center   max-w-5xl mx-auto mt-8'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Doloribus corrupti est officia cum tenetur aliquam, et obc 
            Facere dolore dolorum doloremque eius veniam, quisquam provident alias ipsa enim magnam aperiam molestias quia quod porro ut nihil totam iusto, beatae velit. Facere esse aspernatur alias tempora impedit! Veritatis.
            Aspernatur possimus dolorum ut consequuntur, fugit placeat dolorem commod nt quae eos id quod quam atque? Veniam cumque quia hic aliquid?</p>
        </div>

    </section>
  )
}

export default About