import React, { useContext } from 'react'
import { ProductContextProvider } from '../Context/ProductsContext'
import ProductCard from '../Cards/ProductCard'

function AllModels() {
    
    const {selected, setSelected, doctors} = useContext(ProductContextProvider)
  return (
    <div className='flex overflow-x-scroll max-sm:overflow-x-clip mb-15'>
        {
        doctors.map((doc, index) => <div key={index}><ProductCard img={doc.image}/></div>)
    }</div>
  )
}

export default AllModels