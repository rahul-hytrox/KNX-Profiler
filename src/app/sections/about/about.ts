import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class About {

  openURL() {
    window.open("/media_source/pdf/CV_2024.pdf", "_blank");
  }
}
