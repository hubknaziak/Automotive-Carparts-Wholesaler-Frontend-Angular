import { Component } from '@angular/core';
import { ApiService } from '../../services/api.service';

const emailRegex = RegExp(/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/);

@Component({
  selector: 'app-company-form',
  templateUrl: './company-form.component.html',
  styleUrls: ['./company-form.component.css']
})
export class CompanyFormComponent {
  renderAlert = false;
  renderConfirm = false;
  companyName: string | null = null;
  NIP: string | null = null;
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
    companyName: '',
    NIP: '',
    email: '',
    phoneNumber: '',
    street: '',
    houseNumber: '',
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
    if (this.companyName === null || this.NIP === null || this.email === null ||
        this.phoneNumber === null || this.street === null || this.houseNumber === null ||
        this.postcode === null || this.city === null || this.country === null ||
        this.password === null || this.repeatPassword === null) {
      valid = false;
    }
    return valid;
  }

  async postData(): Promise<void> {
    const nip = this.NIP;
    if (this.formValid()) {
      this.renderAlert = false;
      try {
        await this.apiService.addAccount(this.email!, this.password!, parseInt(nip!, 10).toString()).toPromise();
        await this.apiService.addPersonalData({
          phoneNumber: this.phoneNumber,
          street: this.street,
          houseNumber: this.houseNumber,
          apartmentNumber: this.apartmentNumber,
          postcode: this.postcode,
          city: this.city,
          country: this.country
        }).toPromise();
        await this.apiService.addClient(this.companyName!, parseInt(nip!, 10).toString()).toPromise();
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
      case 'companyName':
        this.companyName = value;
        this.formErrors.companyName = value.length === 0 ? 'This field is required' : '';
        break;
      case 'NIP':
        this.NIP = value;
         if (value.length === 0) {
          this.formErrors.NIP = 'This field is required';
        } else if (value.length !== 10) {
          this.formErrors.NIP = 'Incorrect NIP number';
        } else {
          this.formErrors.NIP = '';
        }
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
