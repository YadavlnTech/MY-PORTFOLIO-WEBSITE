import React from 'react'
import "./Home.css"
import man from "../../Asset/Adobe Express - file.png"
import { Typewriter } from 'react-simple-typewriter'

import {useGSAP} from "@gsap/react"
import gsap from "gsap"

function Home() {
   useGSAP(()=>{
      let tl1=gsap.timeline()
      tl1.from(".line1",{
        y:100,
        opacity:0,
        duration:1
      })
       tl1.from(".line2",{
        y:100,
        opacity:0,
        duration:1
      })
       tl1.from(".line3",{
        y:100,
        opacity:0,
        duration:1
      })
      gsap.from(".rightSection img",{
         x:200,
        opacity:0,
        duration:1
      }

      )
      
    })
  return (
    <div id='home'>

      <div className="leftSection">
        <div className="homeDetails">
          <div className="line1">I am</div>
          <div className="line2">Brijesh Yadav</div>
          <div className="line3">
             <Typewriter
          words={["Web Developer", "React Native Developer", "Software Developer"]}
          loop={true}
          cursor
          cursorStyle='|'
          typeSpeed={100}
          deleteSpeed={50}
          delaySpeed={1500}
        />
         
          </div>
          <button>Hire Me</button>
        
        </div>
       


      </div>
       <div className="rightSection">
        <img src={man} alt='man'></img>

       </div>

    
    
    
    </div>
  )
}

export default Home