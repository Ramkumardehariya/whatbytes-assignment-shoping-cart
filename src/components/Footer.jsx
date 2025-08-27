import React from 'react'
import insta from "../assets/insta.webp"
import facebook from "../assets/facebook.png";
import twitter from "../assets/twitter.png";

const Footer = () => {
  return (
    <div className=' bg-blue-900 text-white'>
       <div className='w-10/12 mx-auto flex flex-col md:flex-row gap-10 md:gap-0 justify-between py-8'>

          <div className='flex flex-col gap-4'>
              <p className='font-bold text-lg'>Filters</p>
              <div>All</div>
              <div>2024 American</div>
          </div>

          <div className='flex flex-col gap-4'>
            <p className='font-bold text-lg'>About Us</p>
            <div>About Us</div>
            <div>Contact</div>
          </div>

          <div className='flex flex-col gap-4'>
             <p className='font-bold text-lg'>Follow Us</p>
             <div className='flex gap-4'>
                    <a href='https://www.instagram.com/' target='_blank'>
                      <img className='rounded-full' width={60} src={insta} />
                    </a>
                    <a href='https://www.facebook.com/' target='_blank'>
                      <img className='rounded-full mt-2' width={50} src={facebook} />
                    </a>
                    <a href='https://www.x.com/' target='_blank'>
                      <img className=' mt-4' width={50} src={twitter} />
                    </a>
              </div>
          </div>
          
       </div>
    </div>
  )
}

export default Footer