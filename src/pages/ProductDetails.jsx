import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { addToCart,removeFromCart } from "../redux/slices/CartSlice";
import { toast } from "react-toastify";

export default function ProductDetails({products}) {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));
  const cart = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

    function removeCart(){
        dispatch(removeFromCart(product));
        toast.error("Remove from cart successfully ")
    }

    function addCart() {
        dispatch(addToCart({...product, quantity:1}));
        toast.success("Add to cart successfully ");
    }

  if (!product) return <h2 className="p-4">Product not found</h2>;

  return (
    <div className=" bg-slate-200 pt-28 w-full h-[570px] ">
      <div className="p-6 flex flex-col md:flex-row gap-6">
        <img src={product.image} alt={product.title} className="w-80 h-80 object-cover" />
        <div className="flex flex-col justify-evenly">
          <h1 className="text-2xl font-bold">{product.title}</h1>
          <p className="text-lg font-semibold">₹{product.price}</p>
          <p className="mt-2">{product.description}</p>
          <div className='w-60 bg-blue-900 text-center text-white rounded-lg py-2'>
            {
              cart.some((p) => p.id === product.id) ? 
              <button onClick={removeCart}>Remove from cart</button>:
              <button onClick={addCart}>Add to Cart</button>
            }
          </div>
        </div>
      </div>
    </div>
  );
}
