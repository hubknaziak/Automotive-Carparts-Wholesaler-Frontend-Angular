import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-sign-in',
  templateUrl: './sign-in.component.html',
  styleUrls: ['./sign-in.component.css']
})
export class SignInComponent {
  login: string | null = null;
  password: string | null = null;
  messageEnable = true;
  renderAlert = false;
  formErrors = {
    login: '',
    password: ''
  };

  constructor(
    private router: Router,
    private authService: AuthService,
    private apiService: ApiService
  ) {}

  formValid(): boolean {
    let valid = true;
    Object.values(this.formErrors).forEach(val => {
      if (val.length > 0) {
        valid = false;
      }
    });
    if (this.login === null || this.password === null) {
      valid = false;
    }
    return valid;
  }

  postData(): void {
    if (this.formValid()) {
      this.renderAlert = false;
      this.apiService.login(this.login!, this.password!).subscribe({
        next: (data) => {
          this.messageEnable = true;
          this.handleLoginSuccess();
        },
        error: (error) => {
          if (error.status === 401) {
            this.messageEnable = false;
          } else if (error.status === 205) {
            this.messageEnable = true;
            this.handleAdminLogin();
          } else if (error.status === 200) {
            this.messageEnable = true;
            this.handleLoginSuccess();
          }
        }
      });
    } else {
      this.renderAlert = true;
    }
  }

  async handleLoginSuccess(): Promise<void> {
    try {
      const data = await this.apiService.getAccountByEmail(this.login!).toPromise();
      localStorage.setItem('user', data.toString());
      this.authService.setChangeSignButton(true);
      this.authService.setUserLogged(true);
      this.router.navigate(['/']);
    } catch (error) {
      console.error('Error getting account:', error);
    }
  }

  async handleAdminLogin(): Promise<void> {
    try {
      const data = await this.apiService.getAccountByEmail(this.login!).toPromise();
      localStorage.setItem('employee', data.toString());
      this.authService.setChangeSignButton(true);
      this.router.navigate(['/adminPage']);
    } catch (error) {
      console.error('Error getting employee account:', error);
    }
  }

  handleChange(event: Event, field: string): void {
    const target = event.target as HTMLInputElement;
    const value = target.value;

    if (field === 'login') {
      this.login = value;
      this.formErrors.login = value.length === 0 ? 'This field is required' : '';
    } else if (field === 'password') {
      this.password = value;
      this.formErrors.password = value.length === 0 ? 'This field is required' : '';
    }
  }

  handleSubmit(event: Event): void {
    event.preventDefault();
  }
}
