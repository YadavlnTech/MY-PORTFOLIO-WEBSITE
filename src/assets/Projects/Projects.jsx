import React from 'react'
import "./Projects.css"
import Card from '../Card/Card'
import food from '../../Asset/food.png'
import weather from '../../Asset/weather.jpg'
import port from '../../Asset/port.png'
import home from '../../Asset/home.png'
import fruit from '../../Asset/fruit.png'
import tic from '../../Asset/image.png'
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';

gsap.registerPlugin(ScrollTrigger);



function Projects() {
   useGSAP(() => {
   
    gsap.from('#para', {
      y:100,
      opacity: 0,
      duration: 1,
      stagger: 1,
      scrollTrigger: {
        trigger: '#para',
        scrub: 2,
        start: 'top 80%',
        end: 'top 30%',
      },
    });
     gsap.from('.slider', {
      y:100,
      opacity: 0,
      duration: 1,
      stagger: 1,
      scrollTrigger: {
        trigger: '.slider',
        scrub: 2,
        start: 'top 80%',
        end: 'top 30%',
      },
    });
    });
  return (
    <div id='projects'>
      <h1 id='para'>1+ YEARS EXPERIENCED IN PROJECTS</h1>
      <div className="slider">
        <Card title='FOOD DELIVERY APP' image={food}/>
         <Card title='BOOKING APP' image={home}/>
          <Card title='Fruit App' image={fruit}/>
           <Card title='Weather App' image={weather}/>
           <Card title='Tic Tac Toe' image={tic}/>
           <Card title='PORTFOLIO' image={port}/>

      </div>
    </div>
  )
}

export default Projects