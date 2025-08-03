import React, { useRef } from 'react'
import { FaYoutube } from "react-icons/fa";
import "./nav.css"
import {Link} from "react-scroll"
import {useGSAP} from "@gsap/react"
import gsap from "gsap"


function Nav() {
    let menu=useRef()
    let mobile=useRef()
    const closeMobileMenu = () => {
    mobile.current.classList.remove("activeMobile");
    menu.current.classList.remove("activeHam");
  };

    useGSAP(()=>{
      let tl=gsap.timeline()
      tl.from("#anch",{
        y:-100,
        opacity:0,
        duration:1
      })
      tl.from("nav ul li",{
        y:-100,
        opacity:0,
        duration:0.5,
        stagger:1
      })

    })
  return (
    <nav>
        {/* <h1>Brijesh Portfolio</h1> */}
       <a id='anch'
  href="https://www.youtube.com/@BrijeshYadav-887" 
  target="_blank" 
  rel="noopener noreferrer"
  style={{
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    color: 'red',
    fontSize: '26px',
    fontWeight: 'bold',
    textDecoration: 'none'
  }}
>
  <FaYoutube style={{ fontSize: '32px' }} />
  My YouTube
</a>


        <ul className='desktopmenu'>
           <Link to='home' spy={true} smooth={true} duration={500} activeClass='active' > <li>Home</li></Link>
            <Link to='about' spy={true} smooth={true} duration={500} activeClass='active'><li>About</li></Link>
             <Link to='projects' spy={true} smooth={true} duration={500} activeClass='active'> <li>Projects</li></Link>
            <Link to='contacts' spy={true} smooth={true} duration={500} activeClass='active'><li>Contacts</li></Link>
            
        </ul>
        <div className="hamburger" ref={menu}
        onClick={()=>{
            mobile.current.classList.toggle("activeMobile")
             menu.current.classList.toggle("activeHam")
        }}>
            <div className="ham"></div>
            <div className="ham"></div>
            <div className="ham"></div>
        </div>
        <ul className='mobilemenu' ref={mobile}>
           <Link to='home' spy={true} smooth={true} duration={500} activeClass='active' ref={mobile} onClick={closeMobileMenu} > <li>Home</li></Link>
            <Link to='about' spy={true} smooth={true} duration={500} activeClass='active' onClick={closeMobileMenu}><li>About</li></Link>
             <Link to='projects' spy={true} smooth={true} duration={500} activeClass='active' onClick={closeMobileMenu}> <li>Projects</li></Link>
            <Link to='contacts' spy={true} smooth={true} duration={500} activeClass='active' onClick={closeMobileMenu}><li>Contacts</li></Link>
            
        </ul>
    </nav>
  )
}

export default Nav