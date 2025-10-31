import React, { createContext, useState } from 'react'
import { doctors } from '../assets/assets/assets_frontend/assets'

export const ProductContextProvider = createContext();
console.log(doctors)
function ProductsContext({children}) {
  const [selected, setSelected] = useState(doctors[0].image)
    const value = {
        doctors,
        selected,
        setSelected
    }
    console.log(doctors)
  return (
    <ProductContextProvider.Provider value={value}>
        {children}
    </ProductContextProvider.Provider>
  )
}

export default ProductsContext