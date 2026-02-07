import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-basket',
  templateUrl: './basket.component.html',
  styleUrls: ['./basket.component.css']
})
export class BasketComponent implements OnInit {
  item: any = null;
  isLoaded = false;
  paymentMethod = '';
  paymentStatus = '';

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadBasket();
  }

  loadBasket(): void {
    const clientId = parseInt(localStorage.getItem('user') || '0', 10);
    this.apiService.getPaymentByIdClient(clientId).subscribe(data => {
      this.item = data;
      this.paymentStatus = data.paymentStatus;
      this.paymentMethod = data.paymentMethod;
      this.isLoaded = true;
    });
  }

  async removeDetailPayment(detailPaymentID: number): Promise<void> {
    try {
      await this.apiService.deleteDetailPayment(detailPaymentID).toPromise();
      this.loadBasket(); // Reload basket
    } catch (error) {
      console.error('Error removing item:', error);
    }
  }

  handleKeyUp(event: KeyboardEvent): void {
    if (event.keyCode === 13) {
      this.enterDiscountCode(event);
    }
  }

  handlePaymentMethodChange(event: Event): void {
    const target = event.target as HTMLSelectElement;
    this.paymentMethod = target.value;
  }

  async enterDiscountCode(event: Event): Promise<void> {
    const target = event.target as HTMLInputElement;
    try {
      await this.apiService.putDiscountCode(target.value, this.item.idPayment).toPromise();
      this.loadBasket(); // Reload to update total
    } catch (error) {
      console.error('Error applying discount code:', error);
    }
  }

  async confirmPayment(): Promise<void> {
    try {
      await this.apiService.confirmPayment(this.item.idPayment, this.paymentMethod).toPromise();
      this.loadBasket(); // Reload to update status
    } catch (error) {
      console.error('Error confirming payment:', error);
    }
  }

  async cancelPayment(): Promise<void> {
    try {
      await this.apiService.deletePayment(this.item.idPayment).toPromise();
      this.item = null;
    } catch (error) {
      console.error('Error canceling payment:', error);
    }
  }
}
