import React from 'react'
import Vedio from '../Components/Home/Vedio'
import HeroBottomText from '../Components/Home/HeroBottomText'
import HeroText from '../Components/Home/HeroText'




const Home = () => {
  return (
    <div className='text-white'>
      <div className='h-screen w-screen fixed'>
        <Vedio />
      </div>
      <div className='h-screen w-screen relative pb-5 overflow-hidden flex flex-col justify-between'>
       <HeroText/>
       <HeroBottomText/>
      </div>
    </div>
  )
}

export default Home
