import React from 'react'
import Hero from '../Section/Hero'
import Models from '../Section/Models'
import BestCollection from '../Section/BestCollection'
import Footer from '../Section/Footer'


function Home() {
  return (
    <div >
        <Hero/>
        <Models/>
        <BestCollection/>
        <Footer/>
    </div>
  )
}

export default Home