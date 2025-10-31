import { useContext, useEffect } from 'react'

import { ProductContextProvider } from '../Context/ProductsContext'

function Carousel() {
    const {doctors, setSelected} = useContext(ProductContextProvider)
   
        const allDoctors = doctors.slice();
        
  return (
    <section className='flex justify-center'>
        <div className=' flex justify-center items-center gap-2 overflow-x-scroll scrollb lg:w-100'>
        {
            allDoctors.map((doctor, index) => (
            <div key={index} onClick={()=> setSelected(doctor.image)}>
                <ImageCard key={index} gentle={doctor.image}/>
            </div>))
        }
    </div>
    </section>

  )
}

export default Carousel

const ImageCard = ({gentle}) =>{
    return(
        <div className='h-20 w-15'>
            <img src={gentle} alt="" className='h-full object-cover w-100% bg-transparent origin-top-right scale-' />
        </div>
    )
}