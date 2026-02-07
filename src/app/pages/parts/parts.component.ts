import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-parts',
  templateUrl: './parts.component.html',
  styleUrls: ['./parts.component.css']
})
export class PartsComponent implements OnInit {
  chosenPartType = '';
  renderParts = false;
  modelId: string = '';
  idEngine: string = '';

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.modelId = this.route.snapshot.paramMap.get('modelId') || '';
    this.idEngine = this.route.snapshot.paramMap.get('idEngine') || '';
  }

  handlePartTypeSelect(chosenPartType: string): void {
    this.chosenPartType = chosenPartType;
    this.renderParts = true;
  }
}
