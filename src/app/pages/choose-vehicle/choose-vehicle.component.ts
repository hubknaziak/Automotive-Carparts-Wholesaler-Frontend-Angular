import { Component } from '@angular/core';

@Component({
  selector: 'app-choose-vehicle',
  templateUrl: './choose-vehicle.component.html',
  styleUrls: ['./choose-vehicle.component.css']
})
export class ChooseVehicleComponent {
  chosenMake = '';
  chosenModel = '';
  chosenGeneration = '';
  renderModel = false;
  renderGeneration = false;
  renderButton = false;

  handleCarMakeChange(chosenMake: string): void {
    this.chosenMake = chosenMake;
    this.chosenModel = '';
    this.chosenGeneration = '';
    this.renderModel = true;
    this.renderGeneration = false;
    this.renderButton = false;
  }

  handleCarModelChange(chosenModel: string): void {
    this.chosenModel = chosenModel;
    this.chosenGeneration = '';
    this.renderGeneration = true;
    this.renderButton = false;
  }

  handleGenerationChange(chosenGeneration: string): void {
    this.chosenGeneration = chosenGeneration;
    this.renderButton = true;
  }
}
