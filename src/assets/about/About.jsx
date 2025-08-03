
import React from 'react';
import './about.css';
import mern from '../../Asset/mern.png';
import java from '../../Asset/java.png';
import dsa from '../../Asset/dsa.png';
import Card from '../Card/Card';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';

gsap.registerPlugin(ScrollTrigger);

function About() {
  useGSAP(() => {
    // Animate circles
    gsap.from('.circle', {
      x: -100,
      opacity: 0,
      duration: 1,
      stagger: 0.3,
      scrollTrigger: {
        trigger: '.circle',
        scrub: 2,
        start: 'top 70%',
        end: 'top 20%',
      },
    });

    // Animate lines
    gsap.from('.line', {
      x: -100,
      opacity: 0,
      duration: 1,
      stagger: 0.3,
      scrollTrigger: {
        trigger: '.line',
        scrub: 2,
        start: 'top 70%',
        end: 'top 20%',
      },
    });

    // Animate headings
    gsap.from('.aboutdetails h1', {
      x: -100,
      opacity: 0,
      duration: 1,
      stagger: 0.3,
      scrollTrigger: {
        trigger: '.aboutdetails h1',
        scrub: 2,
        start: 'top 80%',
        end: 'top 20%',
      },
    });

    // Animate list items
    gsap.from('.aboutdetails li', {
      x: -50,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      scrollTrigger: {
        trigger: '.aboutdetails li',
        scrub: 2,
        start: 'top 80%',
        end: 'top 20%',
      },
    });

  });

  return (
    <div id='about'>
      <div className='leftabout'>
        <div className='circle-line'>
          <div className='circle'></div>
          <div className='line'></div>
          <div className='circle'></div>
          <div className='line'></div>
          <div className='circle'></div>
        </div>

        <div className='aboutdetails'>
          <div className='personalinfo'>
            <h1>Personal Info</h1>
            <ul>
              <li><span>NAME</span>: BRIJESH YADAV</li>
              <li><span>GENDER</span>: MALE</li>
              <li><span>AGE</span>: 21</li>
              <li><span>LANGUAGE KNOWN</span>: ENGLISH, HINDI</li>
            </ul>
          </div>

          <div className='personalinfo'>
            <h1>Education</h1>
            <ul>
              <li><span>Degree</span>: B.Tech</li>
              <li><span>Branch</span>: Electronics Engineering</li>
              <li><span>CGPA</span>: 7.03</li>
            </ul>
          </div>

          <div className='personalinfo'>
            <h1>Skills</h1>
            <ul>
              <li><span>Skills</span>: MERN & React Native App Development</li>
              <li>DSA</li>
              <li>JAVA</li>
            </ul>
          </div>
        </div>
      </div>

      <div className='rightabout'>
        <Card title='WEB DEVELOPER' image={mern} />
        <Card title='REACT NATIVE APP DEV' image={dsa} />
        <Card title='JAVA & DSA' image={java} />
      </div>
    </div>
  );
}

export default About;
