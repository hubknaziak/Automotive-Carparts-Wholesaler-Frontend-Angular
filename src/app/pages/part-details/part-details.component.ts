import { Component, OnInit } from '@angular/core';
import { Router, NavigationExtras } from '@angular/router';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-part-details',
  templateUrl: './part-details.component.html',
  styleUrls: ['./part-details.component.css']
})
export class PartDetailsComponent implements OnInit {
  specimenParts: any[] = [];
  quantity = '0';

  constructor(
    private router: Router,
    private apiService: ApiService
  ) {
    const navigation = this.router.getCurrentNavigation();
    if (navigation?.extras?.state) {
      this.specimenParts = navigation.extras.state['data'] || [];
    }
  }

  ngOnInit(): void {
    // If no data from navigation, try to get from history
    if (this.specimenParts.length === 0) {
      const state = history.state;
      if (state && state.data) {
        this.specimenParts = state.data;
      }
    }
  }

  handleChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.quantity = target.value;
  }

  async addToBasket(): Promise<void> {
    if (this.specimenParts.length === 0) return;
    
    const idClient = parseInt(localStorage.getItem('user') || '0', 10);
    const idSpecimenPart = this.specimenParts[0].idSpecimenPart;
    const quantity = parseInt(this.quantity, 10);
    
    try {
      await this.apiService.addDetailPayment(idClient, idSpecimenPart, quantity).toPromise();
      console.log('Added to basket');
    } catch (error) {
      console.error('Error adding to basket:', error);
    }
  }
}
