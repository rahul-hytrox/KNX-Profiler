import { Component, ElementRef, ViewChild, Renderer2 } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hamburger',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hamburger.html',
  styleUrl: './hamburger.css'
})
export class Hamburger {
  @ViewChild('burgerBar1') burgerBar1!: ElementRef;
  @ViewChild('burgerBar2') burgerBar2!: ElementRef;
  @ViewChild('burgerBar3') burgerBar3!: ElementRef;
  @ViewChild('mobiletogglemenu') mobileToggleMenu!: ElementRef;

  // Track the state of the menu
  isMenuOpen: boolean = false;

  constructor(private renderer: Renderer2) { }

  hamburgerMenu(): void {
    this.isMenuOpen = !this.isMenuOpen; // Toggle the menu state

    // 1. Toggle 'stopscrolling' class on <body>
    if (this.isMenuOpen) {
      this.renderer.addClass(document.body, 'stopscrolling');
    } else {
      this.renderer.removeClass(document.body, 'stopscrolling');
    }

    // 2. Toggle 'hamburger-animationX' classes on burger bars
    this.toggleClasses(this.burgerBar1, 'hamburger-animation1');
    this.toggleClasses(this.burgerBar2, 'hamburger-animation2');
    this.toggleClasses(this.burgerBar3, 'hamburger-animation3');

    // 3. Toggle 'show-toggle-menu' class on mobiletogglemenu
    this.toggleClasses(this.mobileToggleMenu, 'show-toggle-menu');
  }

  // Helper function to toggle a class on an element
  private toggleClasses(element: ElementRef, className: string): void {
    if (this.isMenuOpen) {
      this.renderer.addClass(element.nativeElement, className);
    } else {
      this.renderer.removeClass(element.nativeElement, className);
    }
  }

  // Optional: Function to hide the menu when a menu item is clicked
  hidemenubyli(): void {
    if (this.isMenuOpen) { // Only hide if it's currently open
      this.hamburgerMenu(); // Call the main toggle function to close it
    }
  }
  
}
