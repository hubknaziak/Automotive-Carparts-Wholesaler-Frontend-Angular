import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-admin-page',
  templateUrl: './admin-page.component.html',
  styleUrls: ['./admin-page.component.css']
})
export class AdminPageComponent {
  showModifyAccountInput = false;
  data: any = '';

  constructor(
    private router: Router,
    private apiService: ApiService
  ) {}

  handleKeyUp(event: KeyboardEvent): void {
    if (event.keyCode === 13) {
      this.findAccount(event);
    }
  }

  async findAccount(event: Event): Promise<void> {
    const target = event.target as HTMLInputElement;
    try {
      const data = await this.apiService.getClientByEmail(target.value).toPromise();
      if (data && data.length === 0) {
        alert('Nie znaleziono konta lub konto należy do pracownika hurtowni!');
      } else if (data.type === 'individual') {
        this.router.navigate(['/modifyIndividualAccountForm'], { state: { data } });
      } else if (data.type === 'company') {
        this.router.navigate(['/modifyCompanyAccountForm'], { state: { data } });
      }
    } catch (error) {
      console.error('Error finding account:', error);
    }
  }

  toggleModifyAccountInput(): void {
    this.showModifyAccountInput = !this.showModifyAccountInput;
  }
}
