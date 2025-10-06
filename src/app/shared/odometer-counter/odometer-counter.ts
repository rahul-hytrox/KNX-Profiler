import { Component, AfterViewInit, ElementRef, ViewChildren, QueryList } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-odometer-counter',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './odometer-counter.html',
  styleUrl: './odometer-counter.css'
})
export class OdometerCounter implements AfterViewInit {
  @ViewChildren('counterRef') counterEls!: QueryList<ElementRef<HTMLDivElement>>;
  private observer!: IntersectionObserver;
  private hasAnimated = false; // prevent re-trigger

  ngAfterViewInit() {
    this.observer = new IntersectionObserver((entries) => {
      if (entries.some(entry => entry.isIntersecting) && !this.hasAnimated) {
        this.hasAnimated = true;
        this.startCounters();
        this.observer.disconnect(); // stop observing once done
      }
    }, { threshold: 0.3 }); // 30% visible

    // Observe the first counter element (or the whole list)
    if (this.counterEls.first) {
      this.observer.observe(this.counterEls.first.nativeElement);
    }
  }

  private startCounters() {
    this.counterEls.forEach((el) => {
      const target = Number(el.nativeElement.getAttribute('data-target')) || 0;
      const duration = Number(el.nativeElement.getAttribute('data-duration')) || 2000;
      this.animateCounter(el.nativeElement, 0, target, duration);
    });
  }

  private animateCounter(el: HTMLElement, start: number, end: number, duration: number) {
    const range = end - start;
    const startTime = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const value = Math.floor(start + range * progress);
      el.textContent = value.toLocaleString();

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  }
  
}
