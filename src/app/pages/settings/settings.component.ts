import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.css']
})
export class SettingsComponent implements OnInit {
  typeOfAccount = '';
  isLoaded = false;

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    const idClient = localStorage.getItem('user');
    if (idClient) {
      this.apiService.getClientType(parseInt(idClient, 10)).subscribe(data => {
        this.typeOfAccount = data;
        this.isLoaded = true;
      });
    }
  }
}
