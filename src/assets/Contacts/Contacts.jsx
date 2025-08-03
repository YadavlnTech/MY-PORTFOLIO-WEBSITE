import React from 'react'
import "./Contact.css"
import contact from "../../Asset/contact.png"
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';

gsap.registerPlugin(ScrollTrigger);



function Contacts() {
    useGSAP(() => {
   
    gsap.from('.leftcontact img', {
      y:100,
      opacity: 0,
      duration: 1,
      stagger: 1,
      scrollTrigger: {
        trigger: '.leftcontact img',
        scrub: 2,
        start: 'top 80%',
        end: 'top 30%',
      },
    });
      gsap.from('form', {
      x:-100,
      opacity: 0,
      duration: 1,
      stagger: 1,
      scrollTrigger: {
        trigger: 'form',
        scroll:"body",
        scrub: 2,
        start: 'top 80%',
        end: 'top 30%',
      },
    });
    });
  return (
    <div id='contacts'>
      <div className="leftcontact">
        <img src={contact} alt=''/>


      </div>
      <div className="rightcontact">
        <form action="https://formspree.io/f/xblkaoby" method='POST'>
          <input type='text ' name='username ' placeholder='name'/>
           <input type='email ' name='email ' placeholder='email'/>
           <textarea name='message ' id='textarea ' placeholder='message me'></textarea>
       <input type='submit' id='btn' value="submit"/>
        </form>
      </div>
    </div>
  )
}

export default Contacts