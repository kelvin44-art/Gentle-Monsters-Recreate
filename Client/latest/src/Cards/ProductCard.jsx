
import { useContext } from 'react'
import { FiBookmark } from 'react-icons/fi'
import { ProductContextProvider } from '../Context/ProductsContext'


function ProductCard({img}) {
  const {selected} = useContext(ProductContextProvider)
  return (
    <section className='relative h-200  w-full max-sm:h-120'>
    <div className='h-200 w-140 flex justify-center item-center max-sm:h-120'>
      <img src={img} alt="" />
    </div>
    <div className='md:absolute bottom-30 pt-3 max-sm:flex justify-between items-center pl-3 text-sm font-serif'>
      <div>
        <p>Mosh 02</p>
        <p>KSh. 48,200</p>
      </div>
      <p className='text-xs flex items-center gap-1 md:hidden'>PRODUCT VIEW <span><FiBookmark/></span> </p>
      <p className='max-sm:hidden'>ADD TO WISHLIST</p> 
    </div>
    </section>
    
  )
}

export default ProductCard