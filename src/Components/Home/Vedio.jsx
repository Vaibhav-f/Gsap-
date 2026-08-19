import React from 'react'
import vedio from "../../assets/vedio.mp4"

const Vedio = () => {
  return (
    <div className='h-full w-full'>


     <div>
        <video className='h-full w-full object-cover' autoPlay loop muted src={vedio}></video>
    </div>
 


  
      
    </div>
  )
}

export default Vedio
