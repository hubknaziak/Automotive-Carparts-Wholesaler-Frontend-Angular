import { Component, Input, Output, EventEmitter, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-select-vehicle',
  templateUrl: './select-vehicle.component.html',
  styleUrls: ['./select-vehicle.component.css']
})
export class SelectVehicleComponent implements OnInit, OnChanges {
  @Input() type: 'make' | 'model' | 'generation' = 'make';
  @Input() makeId?: string;
  @Input() modelId?: string;
  @Input() chosenMake?: string;
  @Input() chosenModel?: string;
  @Input() chosenGeneration?: string;
  
  @Output() carMakeChange = new EventEmitter<string>();
  @Output() carModelChange = new EventEmitter<string>();
  @Output() generationChange = new EventEmitter<string>();

  items: any[] = [];
  isLoaded = false;
  options: any[] = [];
  placeholder = '';

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadData();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['makeId'] && !changes['makeId'].firstChange && this.type === 'model') {
      this.loadData();
    }
    if (changes['modelId'] && !changes['modelId'].firstChange && this.type === 'generation') {
      this.loadData();
    }
  }

  loadData(): void {
    if (this.type === 'make') {
      this.apiService.getAllCarMakes().subscribe(data => {
        this.items = data;
        this.options = data.map((item: any) => ({ value: item.idMake, label: item.name }));
        this.placeholder = 'Select the make of vehicle';
        this.isLoaded = true;
      });
    } else if (this.type === 'model' && this.makeId) {
      this.apiService.getAllCarModels(parseInt(this.makeId, 10)).subscribe(data => {
        this.items = data;
        this.options = data.map((item: any) => ({ value: item.idModel, label: item.name }));
        this.placeholder = 'Select the model of vehicle';
        this.isLoaded = true;
      });
    } else if (this.type === 'generation' && this.modelId) {
      this.apiService.getAllGenerations(parseInt(this.modelId, 10)).subscribe(data => {
        this.items = data;
        this.options = data.map((item: any) => {
          const endDate = item.endDate != null ? item.endDate : '';
          return {
            value: item.idGeneration,
            label: 'Generation: ' + item.name + '  Years of production: ' + item.beginDate + '\t' + endDate
          };
        });
        this.placeholder = 'Select the generation of vehicle';
        this.isLoaded = true;
      });
    }
  }

  handleChange(event: Event): void {
    const target = event.target as HTMLSelectElement;
    const selectedOption = this.options.find(opt => opt.value.toString() === target.value);
    
    if (selectedOption) {
      if (this.type === 'make') {
        this.carMakeChange.emit(selectedOption.value.toString());
      } else if (this.type === 'model') {
        this.carModelChange.emit(selectedOption.value.toString());
      } else if (this.type === 'generation') {
        this.generationChange.emit(selectedOption.value.toString());
      }
    }
  }
}
