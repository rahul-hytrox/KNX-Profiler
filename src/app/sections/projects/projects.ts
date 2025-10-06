import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-projects',
  imports: [],
  templateUrl: './projects.html',
  styleUrl: './projects.css'
})
export class Projects {
  constructor(private router: Router) {}
  viewmoreprojects() {
    this.router.navigate(['client-projects']);
  }
}
