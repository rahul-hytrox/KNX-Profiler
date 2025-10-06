import { Component, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-theme-switch',
  imports: [],
  templateUrl: './theme-switch.html',
  styleUrl: './theme-switch.css'
})
export class ThemeSwitch implements AfterViewInit {
  //themeSwitchMode:boolean = true;
  // ngOnInit(): void {
  //   document.body.classList.remove('light-mode');
  // }
  ngAfterViewInit(): void {
   
    const heyMsg = document.querySelector('.hey') as HTMLElement | null;
    if (heyMsg) setTimeout(() => {
      heyMsg.classList.add('popup'); 
    }, 500);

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
  }

  /**
     * Theme Switch Mode
     */
    // themeColorMode(){
    //   this.themeSwitchMode = !this.themeSwitchMode;
    //   if(this.themeSwitchMode){
    //     document.body.classList.remove('light-mode');
    //   }else{
    //     document.body.classList.add('light-mode');
    //   }
    // }
}
