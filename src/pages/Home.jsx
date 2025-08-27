import React,{useState, useEffect} from 'react'
import SideBar from "../components/SideBar";
import Spinner from '../components/Spinner';
import Products from '../components/Products';


const Home = ({search, setSearch, products, setProducts, loading}) => {

  const [categoryFilter, setCategoryFilter] = useState([]);
  const [priceRange, setPriceRange] = useState([0, 1000]);

  const handleCategoryChange = (cat) => {
     if(cat === "All"){
      setCategoryFilter([]);
     }
     else{
       setCategoryFilter((prev) => {
        let updated;
        if(prev.includes(cat)){
          updated = prev.filter((c) => c !== cat);
        }
        else{
          updated = [...prev, cat];
        }
        return updated.length === 0 ? [] : updated;
       })
     }
  }

  if(loading){
    return <Spinner/>
  }

  const filterProducts =  products.filter((p) => {
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase());

    const matchesCategory = categoryFilter.length === 0 || categoryFilter.includes(p.category);

    const matchesPrice = p.price >= priceRange[0] && p.price <= priceRange[1];

    return matchesSearch && matchesCategory && matchesPrice;
  })

  return (
    <div className='w-full bg-slate-200 pt-28 pb-8'>
      <div className='w-10/12 mx-auto flex flex-col md:flex-row md:gap-10'>
        <SideBar
          categoryFilter={categoryFilter}
          onCategoryChange={handleCategoryChange}
          priceRange={priceRange}
          setPriceRange={setPriceRange}
        />
        <div>
          {
            loading ? (<Spinner/>) 
            : 
            (
              <div className='flex -mt-[700px] md:-mt-0 flex-wrap gap-8'>
                {
                   filterProducts.length === 0 ? 
                   (<div className='w-[900px] text-center'>
                      No products
                   </div>) :
                   (filterProducts.map((product) => {
                      return <Products key={product.id} product={product}/>
                   }))
                }
              </div>
            )
          }
        </div>
      </div>
    </div>
  )
}

export default Home;