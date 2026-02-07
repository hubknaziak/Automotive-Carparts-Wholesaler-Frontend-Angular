import { Component } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-discount-codes',
  templateUrl: './discount-codes.component.html',
  styleUrls: ['./discount-codes.component.css']
})
export class DiscountCodesComponent {
  discountCode = '';
  discountValue = '';

  constructor(private apiService: ApiService) {}

  handleChange(event: Event, field: string): void {
    const target = event.target as HTMLInputElement;
    if (field === 'code') {
      this.discountCode = target.value;
    } else if (field === 'value') {
      this.discountValue = target.value;
    }
  }

  async postCode(): Promise<void> {
    // Implement API call to add discount code
    console.log('Add discount code:', this.discountCode, this.discountValue);
  }

  async deleteCode(): Promise<void> {
    // Implement API call to delete discount code
    console.log('Delete discount code:', this.discountCode);
  }
}
