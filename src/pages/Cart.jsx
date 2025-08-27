import React from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom';
import CartItem from '../components/CartItem';

const Cart = () => {
  const cart = useSelector((state) => state.cart.items);

  return (
    <div className='h-auto '>
       {
          cart.length === 0 ? (
            <div className='w-full h-screen bg-slate-300 flex flex-col gap-2 items-center justify-center'>
              <div className='text-2xl font-bold'>Cart is Empty</div>
              <Link to="/">
                 <button className=' bg-blue-900 text-white px-16 py-4 text-xl font-bold rounded-xl'>Shop Now</button>
              </Link>
            </div>
          ) : (
            <div className='w-full bg-slate-300 pt-20'>

              <div className='w-10/12 mx-auto h-auto flex pt-24 lg:pt-0 flex-col md:flex-row justify-between'>

                <div className=''>
                  {
                    cart.map((post) => {
                      return <CartItem key={post.id} post={post}/>
                    })
                  }
                </div>

                <div className='flex flex-col gap-6 md:justify-between h-screen'>
                  <div className='flex flex-col mt-6'>
                    <div className=' text-blue-900 font-bold uppercase '>Your Cart</div>
                    <div className='text-blue-900 font-bold text-4xl uppercase'>Summary</div>
                    <div className='font-bold text-lg'>Total Items: {cart.length}</div>
                  </div>

                  <div className='md:mb-20'>
                    <div className='font-bold text-lg'>Total Amount: {cart.reduce((total, item) => total+item.price*item.quantity, 0)}</div>
                    <button className='text-white bg-blue-900 rounded-lg px-12 py-4 w-56'>Check out Now</button>
                  </div>
                </div>

              </div>
            </div>
          )
       }
    </div>
  )
}

export default Cart