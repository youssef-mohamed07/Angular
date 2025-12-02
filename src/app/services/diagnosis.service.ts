import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Diagnosis } from '../models/diagnosis.model';

@Injectable({
  providedIn: 'root'
})
export class DiagnosisService {
  private diagnoses: Diagnosis[] = [
    {
      id: '1',
      imageId: '1',
      patientId: '1',
      patientName: 'John Doe',
      diagnosis: 'Normal chest X-ray',
      timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      source: 'doctor',
      confidence: 0.92
    },
    {
      id: '2',
      imageId: '2',
      patientId: '1',
      patientName: 'John Doe',
      diagnosis: 'Possible abnormality detected',
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
      source: 'ai',
      confidence: 0.78
    }
  ];

  constructor() { }

  getRecentDiagnoses(limit: number = 5): Observable<Diagnosis[]> {
    const recent = [...this.diagnoses]
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
      .slice(0, limit);
    return of(recent).pipe(delay(300));
  }

  addDiagnosis(diagnosis: Diagnosis): void {
    this.diagnoses.unshift(diagnosis);
  }
}
