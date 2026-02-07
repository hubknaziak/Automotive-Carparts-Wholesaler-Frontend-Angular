import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private changeSignButtonSubject = new BehaviorSubject<boolean>(false);
  private userLoggedSubject = new BehaviorSubject<boolean>(false);

  changeSignButton$ = this.changeSignButtonSubject.asObservable();
  userLogged$ = this.userLoggedSubject.asObservable();

  constructor() {
    this.updateAuthState();
  }

  updateAuthState(): void {
    const hasUser = !!localStorage.getItem('user');
    const hasEmployee = !!localStorage.getItem('employee');
    this.changeSignButtonSubject.next(hasUser || hasEmployee);
    this.userLoggedSubject.next(hasUser);
  }

  setChangeSignButton(value: boolean): void {
    this.changeSignButtonSubject.next(value);
  }

  setUserLogged(value: boolean): void {
    this.userLoggedSubject.next(value);
  }

  isUserLogged(): boolean {
    return !!localStorage.getItem('user') || !!localStorage.getItem('employee');
  }

  isEmployee(): boolean {
    return !!localStorage.getItem('employee');
  }

  logout(): void {
    localStorage.removeItem('user');
    localStorage.removeItem('employee');
    this.setChangeSignButton(false);
    this.setUserLogged(false);
  }
}
