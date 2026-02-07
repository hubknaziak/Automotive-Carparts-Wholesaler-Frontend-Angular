import { Component } from '@angular/core';
import { ApiService } from '../../services/api.service';

const emailRegex = RegExp(/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/);

@Component({
  selector: 'app-individual-form',
  templateUrl: './individual-form.component.html',
  styleUrls: ['./individual-form.component.css']
})
export class IndividualFormComponent {
  renderAlert = false;
  renderConfirm = false;
  firstName: string | null = null;
  lastName: string | null = null;
  email: string | null = null;
  phoneNumber: string | null = null;
  street: string | null = null;
  houseNumber: string | null = null;
  apartmentNumber = '';
  postcode: string | null = null;
  city: string | null = null;
  country: string | null = null;
  password: string | null = null;
  repeatPassword: string | null = null;
  formErrors: any = {
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    street: '',
    houseNumber: '',
    apartmentNumber: '',
    postcode: '',
    city: '',
    country: '',
    password: '',
    repeatPassword: ''
  };

  constructor(private apiService: ApiService) {}

  formValid(): boolean {
    let valid = true;
    Object.values(this.formErrors).forEach((val: any) => {
      if (val.length > 0) {
        valid = false;
      }
    });
    if (this.firstName === null || this.lastName === null || this.email === null ||
        this.phoneNumber === null || this.street === null || this.houseNumber === null ||
        this.postcode === null || this.city === null || this.country === null ||
        this.password === null || this.repeatPassword === null) {
      valid = false;
    }
    return valid;
  }

  async postData(): Promise<void> {
    if (this.formValid()) {
      this.renderAlert = false;
      try {
        await this.apiService.addAccount(this.email!, this.password!, '0').toPromise();
        await this.apiService.addPersonalData({
          firstName: this.firstName,
          lastName: this.lastName,
          phoneNumber: this.phoneNumber,
          street: this.street,
          houseNumber: this.houseNumber,
          apartmentNumber: this.apartmentNumber,
          postcode: this.postcode,
          city: this.city,
          country: this.country
        }).toPromise();
        await this.apiService.addClient('', '0').toPromise();
        this.renderConfirm = true;
      } catch (e) {
        console.log(e);
      }
    } else {
      this.renderAlert = true;
    }
  }

  handleChange(event: Event, field: string): void {
    const target = event.target as HTMLInputElement;
    const value = target.value;

    switch (field) {
      case 'firstName':
        this.firstName = value;
        this.formErrors.firstName = value.length === 0 ? 'This field is required' : '';
        break;
      case 'lastName':
        this.lastName = value;
        this.formErrors.lastName = value.length === 0 ? 'This field is required' : '';
        break;
      case 'email':
        this.email = value;
        if (value.length === 0) {
          this.formErrors.email = 'This field is required';
        } else if (!emailRegex.test(value)) {
          this.formErrors.email = 'Incorrect email address';
        } else {
          this.formErrors.email = '';
        }
        break;
      case 'phoneNumber':
        this.phoneNumber = value;
        if (value.length < 9) {
          this.formErrors.phoneNumber = 'Incorrect phone number';
        } else if (value.length === 0) {
          this.formErrors.phoneNumber = 'This field is required';
        } else {
          this.formErrors.phoneNumber = '';
        }
        break;
      case 'street':
        this.street = value;
        this.formErrors.street = value.length === 0 ? 'This field is required' : '';
        break;
      case 'houseNumber':
        this.houseNumber = value;
        this.formErrors.houseNumber = value.length === 0 ? 'This field is required' : '';
        break;
      case 'apartmentNumber':
        this.apartmentNumber = value;
        break;
      case 'postcode':
        this.postcode = value;
        if (value.length === 0) {
          this.formErrors.postcode = 'This field is required';
        } else if (value.length !== 6) {
          this.formErrors.postcode = 'Incorrect postcode';
        } else {
          this.formErrors.postcode = '';
        }
        break;
      case 'city':
        this.city = value;
        this.formErrors.city = value.length === 0 ? 'This field is required' : '';
        break;
      case 'country':
        this.country = value;
        this.formErrors.country = value.length === 0 ? 'This field is required' : '';
        break;
      case 'password':
        this.password = value;
        this.formErrors.password = value.length === 0 ? 'This field is required' : '';
        break;
      case 'repeatPassword':
        this.repeatPassword = value;
        if (value.length === 0) {
          this.formErrors.repeatPassword = 'This field is required';
        } else if (this.password !== value) {
          this.formErrors.repeatPassword = 'Passwords are different';
        } else {
          this.formErrors.repeatPassword = '';
        }
        break;
    }
  }

  handleSubmit(event: Event): void {
    event.preventDefault();
  }
}
