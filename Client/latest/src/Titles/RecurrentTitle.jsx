import React from 'react'

function RecurrentTitle({title, details}) {
  return (
    <div className="lg:mx-10 my-10  max-sm:flex max-sm:text-xs justify-between max-sm:mx-6">
        <p className="font-medium md:text-xl">{title}:<span className="max-sm:hidden">{details}</span></p>
        <p className="text-gray-700 md:text-xs py-1 underline underline-offset-3">MORE</p>
       </div>
  )
}

export default RecurrentTitle