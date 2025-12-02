import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ImageService } from '../../services/image.service';
import { DiagnosisService } from '../../services/diagnosis.service';
import { AdminService } from '../../services/admin.service';
import { User, UserRole } from '../../models/user.model';
import { MedicalImage } from '../../models/image.model';
import { Diagnosis } from '../../models/diagnosis.model';
import { SystemLog } from '../../models/system-log.model';

@Component({
  selector: 'app-main',
  imports: [CommonModule, RouterModule],
  templateUrl: './main.html',
  styleUrl: './main.css',
})
export class Main implements OnInit {
  currentUser: User | null = null;
  UserRole = UserRole;

  // Patient data
  recentImages: MedicalImage[] = [];
  recentDiagnoses: Diagnosis[] = [];

  // Doctor data
  pendingReviews: MedicalImage[] = [];
  verificationStatus: string = '';

  // Admin data
  pendingDoctors: User[] = [];
  systemLogs: SystemLog[] = [];

  constructor(
    private authService: AuthService,
    private imageService: ImageService,
    private diagnosisService: DiagnosisService,
    private adminService: AdminService
  ) {}

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
      this.loadRoleSpecificData();
    });
  }

  private loadRoleSpecificData(): void {
    if (!this.currentUser) return;

    switch (this.currentUser.role) {
      case UserRole.PATIENT:
        this.loadPatientData();
        break;
      case UserRole.DOCTOR:
        this.loadDoctorData();
        break;
      case UserRole.ADMIN:
        this.loadAdminData();
        break;
    }
  }

  private loadPatientData(): void {
    this.imageService.getRecentImages(5).subscribe(images => {
      this.recentImages = images;
    });

    this.diagnosisService.getRecentDiagnoses(5).subscribe(diagnoses => {
      this.recentDiagnoses = diagnoses;
    });
  }

  private loadDoctorData(): void {
    this.imageService.getPendingReviews().subscribe(reviews => {
      this.pendingReviews = reviews;
    });

    if (this.currentUser?.verificationStatus) {
      this.verificationStatus = this.currentUser.verificationStatus;
    }
  }

  private loadAdminData(): void {
    this.adminService.getPendingDoctorVerifications().subscribe(doctors => {
      this.pendingDoctors = doctors;
    });

    this.adminService.getSystemLogs(10).subscribe(logs => {
      this.systemLogs = logs;
    });
  }

  // For testing: switch between roles
  switchRole(role: UserRole): void {
    this.authService.switchRole(role);
  }
}
