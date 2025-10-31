import { useContext } from "react"
import glass from '../assets/Glasses/flasss.avif'
import { ProductContextProvider } from "../Context/ProductsContext"
import RecurrentTitle from "../Titles/RecurrentTitle"


function BestCollection({}) {
   
  return (
     <section>
        <RecurrentTitle title={'BEST'} details={'THIS WEEK TOP 20'}/>
        <div className="flex max-sm:flex-col justify-center mt-10">
          <Glasses/>
          <Glasses/>
          <Glasses/>
        </div>
     </section>
  )
}

export default BestCollection

const Glasses = () =>{
  return(
    <section className=" relative h-180 w-100">
        <img src={glass} alt=""  className="object-cover h-full w-100% "/>
        <div className="absolute max-sm:bottom-5 lg:bottom-40 left-2">
          <p className="text-xs font-medium">Duns 01</p>
          <p className="text-gray-600 text-xs">KSh. 23,000</p>
        </div>
    </section>
  )
}