import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { User, UserRole } from '../models/user.model';
import { SystemLog } from '../models/system-log.model';

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private pendingDoctors: User[] = [
    {
      id: '101',
      name: 'Dr. Emily Johnson',
      email: 'emily.johnson@hospital.com',
      role: UserRole.DOCTOR,
      verificationStatus: 'pending'
    },
    {
      id: '102',
      name: 'Dr. Michael Chen',
      email: 'michael.chen@clinic.com',
      role: UserRole.DOCTOR,
      verificationStatus: 'pending'
    }
  ];

  private systemLogs: SystemLog[] = [
    {
      id: '1',
      timestamp: new Date(Date.now() - 10 * 60 * 1000),
      level: 'info',
      message: 'User login successful',
      userId: '1',
      action: 'LOGIN'
    },
    {
      id: '2',
      timestamp: new Date(Date.now() - 25 * 60 * 1000),
      level: 'info',
      message: 'Image uploaded successfully',
      userId: '1',
      action: 'IMAGE_UPLOAD'
    },
    {
      id: '3',
      timestamp: new Date(Date.now() - 45 * 60 * 1000),
      level: 'warning',
      message: 'Failed AI analysis attempt',
      action: 'AI_ANALYSIS_FAILED'
    },
    {
      id: '4',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      level: 'info',
      message: 'Doctor verification approved',
      userId: '100',
      action: 'DOCTOR_VERIFIED'
    }
  ];

  constructor() { }

  getPendingDoctorVerifications(): Observable<User[]> {
    return of(this.pendingDoctors).pipe(delay(300));
  }

  verifyDoctor(doctorId: string, approve: boolean): Observable<boolean> {
    const index = this.pendingDoctors.findIndex(d => d.id === doctorId);
    if (index !== -1) {
      this.pendingDoctors[index].verificationStatus = approve ? 'verified' : 'rejected';
      if (approve) {
        this.pendingDoctors.splice(index, 1);
      }
    }
    return of(true).pipe(delay(500));
  }

  getSystemLogs(limit: number = 10): Observable<SystemLog[]> {
    const recent = [...this.systemLogs]
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
      .slice(0, limit);
    return of(recent).pipe(delay(300));
  }
}
