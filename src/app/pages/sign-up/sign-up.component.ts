import { Component } from '@angular/core';

@Component({
  selector: 'app-sign-up',
  templateUrl: './sign-up.component.html',
  styleUrls: ['./sign-up.component.css']
})
export class SignUpComponent {
  chosenForm: 'individual' | 'company' = 'individual';
  isChecked = true;

  onFormTypeChange(type: 'individual' | 'company'): void {
    this.chosenForm = type;
    this.isChecked = type === 'individual';
  }
}
