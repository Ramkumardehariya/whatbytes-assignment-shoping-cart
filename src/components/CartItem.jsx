import React from 'react'
import { Trash2, Plus, Minus } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { removeFromCart, updateQuantity } from '../redux/slices/CartSlice';
import { toast } from 'react-toastify';

const CartItem = ({post}) => {
    let desc = post.description.length > 100 ? `${post.description.substring(0,80)}....` : post.description;
    const dispatch = useDispatch();

    function increaseQuantity(){
        dispatch(updateQuantity({id:post.id, quantity: post.quantity+1}));
    }

    function descreaseQuantity(){
        if(post.quantity === 1){
            dispatch(removeFromCart(post));
            toast.error("Remove from cart successfully");
        }
        else{
            dispatch(updateQuantity({id:post.id, quantity:post.quantity-1}))
        }
    }

    function removeCart(){
        dispatch(removeFromCart(post));
        toast.error("Remove from cart Successfully");
    }

  return (
    <div className='flex flex-row mt-4 mb-4 gap-4 w-[450px] bg-slate-200 py-2 px-2 rounded-lg'>
       <div>
          <img width={250} src={post.image}/>
       </div>
       <div className='flex flex-col gap-2 w-96'>
          <div className='font-bold text-lg'>{post.title}</div>
          <div >{desc}</div>
          <div className='flex flex-row justify-between'>
             <div className=' text-blue-900 font-bold'>{`$${post.price}`}</div>
             <button className=' text-red-500' onClick={removeCart}><Trash2/></button>
          </div>
          <div className='flex justify-between'>
              <span>Product quantity:</span>
              <span className=' cursor-pointer' onClick={descreaseQuantity}> <Minus/> </span> 
                 <span className='text-blue-900 font-bold'>{post.quantity} </span>
              <span className=' cursor-pointer' onClick={increaseQuantity}> <Plus/> </span>
          </div>
       </div>
    </div>
  )
}

export default CartItem