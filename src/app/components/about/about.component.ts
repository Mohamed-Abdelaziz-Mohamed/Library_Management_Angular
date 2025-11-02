import { NavComponent } from './../../nav/nav.component';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FooterComponent } from '../footer/footer.component';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule,RouterModule,FooterComponent,NavComponent],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent {
  team = [
    {
      name: 'John Carter',
      role: 'Founder & CEO',
      image: 'assets/team/1.jpg',
      description: 'Passionate about digital libraries and innovative learning.'
    },
    {
      name: 'Emily Smith',
      role: 'UI/UX Designer',
      image: 'assets/team/2.jpg',
      description: 'Designs user-friendly interfaces for better reading experience.'
    },
    {
      name: 'Michael Johnson',
      role: 'Backend Developer',
      image: 'assets/team/3.jpg',
      description: 'Focuses on scalability and performance of the platform.'
    }
  ];
}
