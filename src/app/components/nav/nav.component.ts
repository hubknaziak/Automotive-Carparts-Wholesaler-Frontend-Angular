import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { AuthService } from '../../services/auth.service';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-nav',
  templateUrl: './nav.component.html',
  styleUrls: ['./nav.component.css']
})
export class NavComponent implements OnInit, OnDestroy {
  showFindParts = false;
  changeSignButton = false;
  userLogged = false;
  private subscriptions: Subscription[] = [];

  constructor(
    private router: Router,
    private authService: AuthService,
    private apiService: ApiService
  ) {}

  ngOnInit(): void {
    this.subscriptions.push(
      this.authService.changeSignButton$.subscribe(value => {
        this.changeSignButton = value;
      })
    );
    this.subscriptions.push(
      this.authService.userLogged$.subscribe(value => {
        this.userLogged = value;
      })
    );
    this.authService.updateAuthState();
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }

  toggleFindParts(): void {
    this.showFindParts = !this.showFindParts;
  }

  async findParts(event: KeyboardEvent): Promise<void> {
    if (event.keyCode === 13) {
      const target = event.target as HTMLInputElement;
      const searchTerm = target.value;
      try {
        const data = await this.apiService.getSpecimenPart(searchTerm).toPromise();
        if (data && data.length === 0) {
          alert('Nie znaleziono czesci!');
        } else {
          this.router.navigate(['/partDetails'], { state: { data } });
        }
      } catch (error) {
        console.error('Error finding parts:', error);
      }
    }
  }

  async logout(): Promise<void> {
    try {
      await this.apiService.logout().toPromise();
      this.authService.logout();
      this.router.navigate(['/']);
    } catch (error) {
      console.error('Error logging out:', error);
    }
  }

  showBasket(): boolean {
    return (this.userLogged && this.changeSignButton && !!localStorage.getItem('user')) ||
           (!this.userLogged && !this.changeSignButton && !localStorage.getItem('employee'));
  }

  showSettings(): boolean {
    return !!localStorage.getItem('user') || !!localStorage.getItem('employee');
  }
}
