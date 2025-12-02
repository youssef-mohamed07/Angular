import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { User, UserRole } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor() {
    // Initialize with mock user - in real app, check localStorage/session
    this.setMockUser();
  }

  private setMockUser(): void {
    // Mock patient user - change this to test different roles
    const mockUser: User = {
      id: '1',
      name: 'John Doe',
      email: 'patient@example.com',
      role: UserRole.PATIENT
    };
    this.currentUserSubject.next(mockUser);
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  isPatient(): boolean {
    return this.currentUserSubject.value?.role === UserRole.PATIENT;
  }

  isDoctor(): boolean {
    return this.currentUserSubject.value?.role === UserRole.DOCTOR;
  }

  isAdmin(): boolean {
    return this.currentUserSubject.value?.role === UserRole.ADMIN;
  }

  getUserRole(): UserRole | null {
    return this.currentUserSubject.value?.role || null;
  }

  // Switch user role for testing
  switchRole(role: UserRole): void {
    const currentUser = this.currentUserSubject.value;
    if (currentUser) {
      const updatedUser: User = {
        ...currentUser,
        role: role,
        verificationStatus: role === UserRole.DOCTOR ? 'verified' : undefined
      };
      this.currentUserSubject.next(updatedUser);
    }
  }
}
