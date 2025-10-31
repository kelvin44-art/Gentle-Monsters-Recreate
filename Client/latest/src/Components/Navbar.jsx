import React from 'react'
import { LiaShoppingBagSolid } from "react-icons/lia";
import { CiSearch } from "react-icons/ci";
import { IoPersonOutline } from "react-icons/io5";
import { IoIosMenu } from "react-icons/io";


function Navbar() {
  return (
    <div className='absolute top-7 right-10 left-10 justify-between text-white flex'>
        <section className=' justify-center items-center flex gap-4' >
            <h1 className='max-sm:hidden'>Sunglasses</h1>
            <h1 className='md:hidden'><IoIosMenu /></h1>
            <h1 className='max-sm:hidden'>Glasses</h1>
            <h1 className='max-sm:hidden'>Collections</h1>
        </section>
        <h1 className='tracking-tight text-5xl max-sm:text-2xl font-semibold'>GENTLE MONSTER</h1>
        <section className=' flex justify-center items-center gap-4'>
            <h1><CiSearch  size={23}/></h1>
            <h1 className='max-sm:hidden'><IoPersonOutline size={23} /></h1>
            <div className=''>
                <LiaShoppingBagSolid size={23}/>
            </div>
        </section>
    </div>
  )
}

export default Navbar