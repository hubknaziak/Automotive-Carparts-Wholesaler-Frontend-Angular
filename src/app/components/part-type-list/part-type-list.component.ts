import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-part-type-list',
  templateUrl: './part-type-list.component.html',
  styleUrls: ['./part-type-list.component.css']
})
export class PartTypeListComponent implements OnInit {
  @Input() chosenPartType: string = '';
  @Output() partTypeSelect = new EventEmitter<string>();

  items: any[] = [];
  isLoaded = false;

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.apiService.getPartTypes().subscribe(data => {
      this.items = data;
      this.isLoaded = true;
    });
  }

  selectPartType(idPartType: number): void {
    this.partTypeSelect.emit(idPartType.toString());
  }
}
