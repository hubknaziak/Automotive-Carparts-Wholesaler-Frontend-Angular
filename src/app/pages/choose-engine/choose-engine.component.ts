import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-choose-engine',
  templateUrl: './choose-engine.component.html',
  styleUrls: ['./choose-engine.component.css']
})
export class ChooseEngineComponent implements OnInit {
  items: any[] = [];
  modelId: string = '';
  generationId: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private apiService: ApiService
  ) {}

  ngOnInit(): void {
    this.modelId = this.route.snapshot.paramMap.get('modelId') || '';
    this.generationId = this.route.snapshot.paramMap.get('generationId') || '';
    this.loadEngines();
  }

  loadEngines(): void {
    this.apiService.getEnginesFitsToModel(
      parseInt(this.modelId, 10),
      parseInt(this.generationId, 10)
    ).subscribe(data => {
      this.items = data;
    });
  }

  selectEngine(idEngine: number): void {
    this.router.navigate(['/parts', this.modelId, idEngine]);
  }
}
