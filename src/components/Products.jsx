import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart, removeFromCart } from '../redux/slices/CartSlice';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';

const Products = ({product}) => {
    const cart = useSelector((state) => state.cart.items);

    console.log("cart is: ", cart.length);
    const dispatch = useDispatch();

    function removeCart(){
        dispatch(removeFromCart(product));
        toast.error("Remove from cart successfully ")
    }

    function addCart() {
        dispatch(addToCart({...product, quantity:1}));
        toast.success("Add to cart successfully ");
    }

  return (
    <div className='bg-white w-64 rounded-xl flex flex-col gap-4 items-center justify-center p-6'>
      <Link to={`/product/${product.id}`}>
         <div>
            <img width={96} src={product.image}/>
         </div>
         <div className='font-bold '>{product.title}</div>
         <div className='text-blue-900 font-bold'>${product.price}</div>
      </Link>

       <div className='w-full bg-blue-900 text-center text-white rounded-lg py-2'>
          {
             cart.some((p) => p.id === product.id) ? 
             <button onClick={removeCart}>Remove from cart</button>:
             <button onClick={addCart}>Add to Cart</button>
          }
       </div>
    </div>
  )
}

export default Products