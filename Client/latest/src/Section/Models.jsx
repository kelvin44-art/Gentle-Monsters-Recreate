import { FaPlus } from "react-icons/fa6";
import { GoSearch } from "react-icons/go";
import gentle from '../assets/Gentle1.avif'
import gentle1 from '../assets/gentle.avif'

import ProductCard from "../Cards/ProductCard";
import Carousel from "../Cards/Carousel";
import AllModels from "../Components/AllModels";
import RecurrentTitle from "../Titles/RecurrentTitle";


function Models() {
  return (

        <section>
                <div>
                    <RecurrentTitle title={'LATEST'} details={"GENTLE MONSTER'S NEW ARRIVAL"}/>  
                </div>
                <div>
                    <AllModels/>
                    <Carousel/>
                </div>
               
        </section>
         

  )
}

export default Models