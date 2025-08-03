import React from 'react'
import "./card.css"
import mern from "../../Asset/mern.png"

function Card({title,image}) {
  return (
    <div className='card'>
      <h1>{title}</h1>
      <div className="hovercard">
        <img src={image} alt=''></img>
      </div>
    
    
    
    
    </div>
  )
}

export default Card