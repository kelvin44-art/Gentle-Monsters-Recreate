import React from 'react'

function HeroButton() {
  return (
    <div className='absolute max-sm:bottom-50  bottom-40  left-1/2 -translate-x-1/2 flex justify-center gap-10 items-center flex-col text-white'>
        <h1 className='text-2xl max-sm:text-xl font-semibold'>2025 Collection</h1>
        <div className='flex justify-between gap-4 text-center items-center '>
            <p className='py-2 px-6 rounded-b-full shadow-lg border-[1px]'>View sunglasses</p>
            <p className='py-2 px-6 rounded-b-full shadow-lg border-[1px]'>View Opticals</p>
        </div>
    </div>
  )
}

export default HeroButton