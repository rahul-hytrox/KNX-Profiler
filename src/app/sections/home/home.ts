import { Component, AfterViewInit, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements AfterViewInit {
  audioBtnEle = document.getElementById('switchforsound');
  audioPlayer = document.getElementById('audioPlayer');
  
  @Input() text: string = 'Full-Stack Developer & E-Commerce Specialist';
  processedWords: string[][] = [];

  ngAfterViewInit(): void {
    this.processText();
  }

  ngOnChanges() {
    // If the input 'text' can change after initialization
    this.processText();
  }

  processText() {
    if (this.text) {
      // Split the entire text by spaces to get individual words
      const wordsArray = this.text.split(' ');
      // For each word, split it into an array of characters
      this.processedWords = wordsArray.map(word => word.split(''));
    } else {
      this.processedWords = []; // Clear if text is empty
    }
  }
    
}
