import { Component, ViewChild, ElementRef, AfterViewInit, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-floting-bar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './floting-bar.html',
  styleUrl: './floting-bar.css'
})
export class FlotingBar implements AfterViewInit, OnInit {
  @ViewChild('audioPlayer') audioPlayerRef!: ElementRef<HTMLAudioElement>;
  isQuickMenuOpen = false;
  lightMode = false;
  isSoundOn = true;

  ngOnInit() {
    // Load theme from localStorage (if exists)
    const storedTheme = localStorage.getItem('theme');
    if (storedTheme === 'light') {
      this.lightMode = true;
      document.body.classList.add('light-mode');
    } else {
      this.lightMode = false;
      document.body.classList.remove('light-mode');
    }
  }

  ngAfterViewInit() {
    if (this.isSoundOn && this.audioPlayerRef) {
      const audio = this.audioPlayerRef.nativeElement;
      audio.play().catch(err => {
        console.warn('Autoplay prevented:', err);
      });
    }
  }

  toggleTheme() {
    this.lightMode = !this.lightMode;
    document.body.classList.toggle('light-mode', this.lightMode);

    // Save to localStorage
    localStorage.setItem('theme', this.lightMode ? 'light' : 'dark');
  }

  toggleSound() {
    if (!this.audioPlayerRef) return;

    this.isSoundOn = !this.isSoundOn;
    const audio = this.audioPlayerRef.nativeElement;

    if (this.isSoundOn) {
      audio.play().catch(err => {
        console.warn('Play error:', err);
      });
    } else {
      audio.pause();
    }
  }

  openQuickMenu() {
    this.isQuickMenuOpen = !this.isQuickMenuOpen;
  }
}
