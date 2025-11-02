import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { FooterComponent } from '../footer/footer.component';
import { RouterModule } from '@angular/router';
import { NavComponent } from '../../nav/nav.component';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule,FooterComponent,RouterModule,NavComponent],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  name = '';
  email = '';
  message = '';
  successMessage = '';

  sendMessage(form?: NgForm) {
    if (form && form.invalid) {
      alert('Please fill all required fields correctly.');
      return;
    }

    // basic guard
    if (!this.name.trim() || !this.email.trim() || !this.message.trim()) {
      alert('Please fill in all fields before sending.');
      return;
    }

    this.successMessage = 'Your message has been sent successfully!';

    this.name = '';
    this.email = '';
    this.message = '';
    if (form) form.resetForm();

    setTimeout(() => (this.successMessage = ''), 4000);
  }
}
