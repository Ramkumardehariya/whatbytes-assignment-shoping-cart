import React from 'react'

const SideBar = ({onCategoryChange, categoryFilter, priceRange, setPriceRange}) => {

  const categories = ["All", "electronics", "men's clothing", "women's clothing"];

  return (
    <div className='h-screen pt-20 md:pt-0 text-white w-full max-w-sm'>
      <aside className='p-6  bg-blue-900 rounded-lg'>
         <h2 className='font-bold text-3xl'>Filters</h2>
         <div className='flex flex-col gap-10'>

          <div className='mt-2'>
              <h3 className='font-bold text-xl'>Category</h3>
              <div className='mt-2 flex flex-col gap-2'>
                {
                    categories.map((cat, index) => {
                      return (
                        <div key={index}>
                          <label className='flex gap-2'>
                              <input
                                type='checkbox'
                                checked={
                                  cat === 'All' ? 
                                    categoryFilter.length === 0 :
                                    categoryFilter.includes(cat)
                                }
                                onChange={() => onCategoryChange(cat)}
                              />
                              {cat}
                          </label>
                        </div>
                      )
                    })
                }
              </div>
          </div>

            <div className='flex flex-col gap-4'>
                <h3 className='font-bold text-xl'>Price Range</h3>
                <input
                  type='range'
                  min="0"
                  max="1000"
                  step="100"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                  className='w-full'
                />
                <p>Up to ${priceRange[1]}</p>
            </div>
         </div>

      </aside>
    </div>
  )
}

export default SideBar