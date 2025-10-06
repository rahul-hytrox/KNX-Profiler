import { Component, AfterViewInit } from '@angular/core';
import { ThemeSwitch } from '../../shared/theme-switch/theme-switch';
import { SlimFooter } from '../../shared/slim-footer/slim-footer';
import { FlotingBar } from '../../shared/floting-bar/floting-bar';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [ThemeSwitch,SlimFooter,FlotingBar],
  templateUrl: './services.html',
  styleUrl: './services.css'
})
export class ServicesPage implements AfterViewInit {
  ngAfterViewInit(): void {
      const preloader = document.getElementById('preloader');
      if (preloader) setTimeout(() => {
        preloader.style.display = 'none' 
      }, 500);
  }
  
  bookNowBtn() {
    window.open('https://wa.me/7489899468', '_blank');
  }
}
