import React ,{useState}from 'react'
import Sound from './Assets/Sound.jpg'
import Sound1 from './Assets/Sound1.webp'
import './css/Home.css'
const Home = () => {
  const [pic,setPic]=useState(Sound);
  function changePic(){
    setPic(Sound1)
  }
  function back(){
    setPic(Sound)
  }

  return (
    <div className ='design'>
      <h1>
        Welcome to my world
      </h1>
      <div>
        <img src={pic} alt='' onMouseEnter={changePic} onMouseLeave={back}/>
      </div>
    </div>
  )
}

export default Home