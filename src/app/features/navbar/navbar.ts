import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  templateUrl: './navbar/navbar.html',
  styleUrls: ['./navbar/navbar.scss'],
  imports: [
    CommonModule,
    RouterModule
  ]
})
export class NavbarComponent {
  selectedAPI: string = 'rick';

  selectAPI(api: string) {
    this.selectedAPI = api;
  }
}
