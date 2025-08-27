import React from 'react'
import logo from "../assets/logo2.png"
import { NavLink } from 'react-router-dom'
import cartImage from "../assets/cart2.webp";
import { Search } from 'lucide-react';
import { useSelector } from 'react-redux';

const Header = ({search, setSearch}) => {
  const cart = useSelector((state) => state.cart.items);
  return (
    <div className='w-full bg-blue-900 md:h-16 fixed'>
      <div className='w-10/12 h-full items-center mx-auto flex justify-between flex-col md:flex-row'>

        <div>
          <NavLink to="/">
            <img className='rounded' width={60} alt='logo' src={logo}/>
          </NavLink>
        </div>

        <div className='mt-2'>
          <div className='flex flex-row border-2 border-zinc-100 w-full items-center rounded-xl text-zinc-100 gap-2'>
            <div className='ml-2'> <Search/> </div>
            <input 
                className='bg-blue-900 w-96 border-none outline-none h-10 rounded-xl' 
                type='text'
                placeholder='Search for products'
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                />
          </div>
        </div>

        <div className='relative'>
          <NavLink to="/cart">
            <img className='rounded-xl' width={60} alt='cart' src={cartImage}/>
            <div className=''>
              {
                cart.length > 0 &&
                      <span
                      className="absolute mt-2 font-bold -top-1 -right-2 bg-green-600 text-xs w-5 h-5 flex 
                      justify-center items-center animate-bounce rounded-full text-white" 
                      >{cart.length}</span>
              }
            </div>
          </NavLink>
        </div>

      </div>


    </div>
  )
}

export default Header