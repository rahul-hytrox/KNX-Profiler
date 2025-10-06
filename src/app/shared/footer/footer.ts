import { Component, HostListener, OnInit  } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-footer',
  imports: [CommonModule],
  standalone: true,
  templateUrl: './footer.html',
  styleUrl: './footer.css'
})
export class Footer implements OnInit{
  showBackToTopButton: boolean = false;
  constructor(private router: Router) {}
  ngOnInit() {
    this.onWindowScroll();
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    const scrollPosition = document.documentElement.scrollTop || document.body.scrollTop;
    this.showBackToTopButton = scrollPosition > 400;
  }

  scrollToTop() {
    window.scroll({
      top: 0,
      left: 0,
      behavior: 'smooth'
    });
    this.showBackToTopButton = false;
  }

  pageNav(getPageUrl: string) {
    this.router.navigate([getPageUrl]);
  }
}
