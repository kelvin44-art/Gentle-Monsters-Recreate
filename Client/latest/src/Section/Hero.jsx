import menu from '../assets/main.mp4'
import alita from '../assets/alita.mp4'
import tinker from '../assets/tinker.mp4'
import image1 from '../assets/mm-pc.avif'
import image2 from '../assets/pc.avif'
import booo from '../assets/booo.mp4'
import { useState } from 'react'

import Navbar from '../Components/Navbar'
import HeroButton from '../Components/HeroButton'
import { FaArrowsAltH } from "react-icons/fa";

function Hero() {

    const [isLoading, setIsLoading] = useState(false)
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [progress, setProgress] = useState(0);

    const heroComponents = [
        {type: 'video', src: booo, alt: 'booo'},
        {type: 'video', src: menu , alt: 'trinity'},
        {type: 'video', src: alita , alt: 'Alitas'},
        {type: 'video', src: tinker , alt: 'tikker bell'},
    ]
    
    const [currentIndex, setCurrentIndex] = useState(0)
    
    const incrementImage = () => {
      const isLastIndex = currentIndex === heroComponents.length -1
      const newIndex = isLastIndex ? 0 : currentIndex + 1
      setCurrentIndex(newIndex)
      setProgress(0)
    }

    const handleLoadedMetadata = (e) => {
      setDuration(e.target.duration);
    };

    const handleTimeUpdate = (e) => {
      const video = e.target;
      setCurrentTime(video.currentTime);
      setProgress((video.currentTime / video.duration) * 100);
    };

    const handleVideoEnd = () => {
      incrementImage();
    };

  return (
        <div className='relative w-full h-screen'>
             <div className='relative w-full h-5/6'>
               <video
                 key={currentIndex}
                 className='w-full h-full object-cover' 
                 muted playsInline autoPlay 
                 onClick={incrementImage}
                 onLoadedMetadata={handleLoadedMetadata}
                 onTimeUpdate={handleTimeUpdate}
                 onEnded={handleVideoEnd}
                 src={heroComponents[currentIndex].src}
                 style={{
                  cursor: `<FaArrowsAltH />, pointer`
                 }}
               />
               
               {/* Progress bars - centered at bottom inside video */}
               <div className="absolute bottom-4 left-1/2 overflow-hidden -translate-x-1/2 flex gap-2 z-10">
                 {heroComponents.map((_, index) => (
                   <div key={index} className="w-60 h-[1px] bg-white/30 rounded-full overflow-hidden">
                     {index === currentIndex && (
                       <div 
                         className="h-full bg-[#fafafa] transition-all duration-100"
                         style={{ width: `${progress}%` }}
                       />
                     )}
                     {index < currentIndex && (
                       <div className="h-full w-full bg-white" />
                     )}
                   </div>
                 ))}
               </div>
             </div>
             <Navbar/>
             <HeroButton/>
        </div>
  )
}

export default Hero