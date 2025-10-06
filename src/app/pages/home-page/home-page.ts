import { Component, AfterViewInit } from '@angular/core';
import { Header } from '../../shared/header/header';
import { Hamburger } from '../../shared/hamburger/hamburger';
import { Footer } from '../../shared/footer/footer';
import { Home } from '../../sections/home/home';
import { About } from '../../sections/about/about';
import { Skills } from '../../sections/skills/skills';
import { Projects } from '../../sections/projects/projects';
import { FlotingBar } from '../../shared/floting-bar/floting-bar';
import { OdometerCounter } from '../../shared/odometer-counter/odometer-counter';
import AOS from 'aos';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [Header,Hamburger, Footer, Home, About, Skills, Projects,FlotingBar,OdometerCounter],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css'
})
export class HomePage implements AfterViewInit {
  ngAfterViewInit(): void {
      // AOS
      AOS.init({ duration: 1000, once: true });
  
      // Simple preloader hide (replace with your real logic later)
      const preloader = document.getElementById('preloader');
      const heyMsg = document.querySelector('.hey') as HTMLElement | null;
  
      if (preloader && heyMsg) setTimeout(() => {
        preloader.style.display = 'none'
        heyMsg.classList.add('popup'); 
      }, 500);
  
      // Custom cursor (ports your inline logic)
      const cursorInner = document.getElementById('cursor-inner') as HTMLElement | null;
      const cursorOuter = document.getElementById('cursor-outer') as HTMLElement | null;
      const links = document.querySelectorAll('a,label,button');
  
      if (cursorInner && cursorOuter) {
        document.addEventListener('mousemove', (e) => {
          const posX = e.clientX, posY = e.clientY;
          cursorInner.style.left = `${posX}px`;
          cursorInner.style.top = `${posY}px`;
          cursorOuter.animate({ left: `${posX}px`, top: `${posY}px` }, { duration: 500, fill: 'forwards' });
        });
        links.forEach(link => {
          link.addEventListener('mouseenter', () => { cursorInner.classList.add('hover'); cursorOuter.classList.add('hover'); });
          link.addEventListener('mouseleave', () => { cursorInner.classList.remove('hover'); cursorOuter.classList.remove('hover'); });
        });
      }
  
     /**
      * Mouse Cursor Effect
      */
  
      let Pupils = document.getElementsByClassName('footer-pupil');
      let pupilsArr = Array.from(Pupils);
      let pupilStartPoint = -10;
      let pupilRangeX = 20;
      let pupilRangeY = 15;
  
      // mouse X 
      let mouseXStartPoint = 0;
      let mouseXEndPoint = window.innerWidth;
      let currentXPosition = 0;
      let fracXValue = 0;
  
      // mouse Y position 
      let mouseYEndPoint = window.innerHeight;
      let currentYPosition = 0;
      let fracYValue = 0;
      let mouseXRange = mouseXEndPoint - mouseXStartPoint;
  
      const mouseMove = (event:any) => {
        currentXPosition = event.clientX - mouseXStartPoint;
        fracXValue = currentXPosition / mouseXRange;
  
        currentYPosition = event.clientY;
        fracYValue = currentYPosition / mouseYEndPoint;
    
        // footer
        let pupilXCurrrentPosition = pupilStartPoint + (fracXValue * pupilRangeX);
        let pupilYCurrrentPosition = pupilStartPoint + (fracYValue * pupilRangeY);
  
        //console.clear();
        //console.log(pupilXCurrrentPosition, pupilYCurrrentPosition);
        // footer
        pupilsArr.forEach((curPupil) => {
          curPupil.animate({ transform: `translate(${pupilXCurrrentPosition}px, ${pupilYCurrrentPosition}px)` }, { duration: 800, fill: 'forwards' });
        });
      }
  
      const windowResize = (event:any) => {
        mouseXEndPoint = window.innerWidth;
        mouseYEndPoint = window.innerHeight;
        mouseXRange = mouseXEndPoint - mouseXStartPoint;
      }
      window.addEventListener('mousemove', mouseMove);
      window.addEventListener('resize', windowResize);
    }
}
