import { Component, OnInit, Input } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-select-parts',
  templateUrl: './select-parts.component.html',
  styleUrls: ['./select-parts.component.css']
})
export class SelectPartsComponent implements OnInit {
  @Input() chosenModel: string = '';
  @Input() chosenEngine: string = '';
  @Input() chosenPartType: string = '';

  items: any[] = [];
  isLoaded = false;
  quantity = '1';

  constructor(
    private apiService: ApiService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadParts();
  }

  loadParts(): void {
    this.apiService.getPartsByParams(
      parseInt(this.chosenModel, 10),
      parseInt(this.chosenEngine, 10),
      parseInt(this.chosenPartType, 10)
    ).subscribe(data => {
      this.items = data;
      this.isLoaded = true;
    });
  }

  handleChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.quantity = target.value;
  }

  async addToBasket(idSpecimenPart: number): Promise<void> {
    const idClient = parseInt(localStorage.getItem('user') || '0', 10);
    const quantity = parseInt(this.quantity, 10);
    try {
      await this.apiService.addDetailPayment(idClient, idSpecimenPart, quantity).toPromise();
      console.log('Added to basket');
    } catch (error) {
      console.error('Error adding to basket:', error);
    }
  }

  navigateToDetails(specimenParts: any[]): void {
    this.router.navigate(['/partDetails'], { state: { data: specimenParts } });
  }
}
