import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { AIAnalysis } from '../models/image.model';

@Injectable({
  providedIn: 'root'
})
export class AiService {

  constructor() { }

  analyzeImage(imageFile: File): Observable<AIAnalysis> {
    // Simulate AI analysis with mock data
    const mockAnalysis: AIAnalysis = {
      diagnosis: this.getRandomDiagnosis(),
      confidence: Math.random() * 0.3 + 0.7, // 70-100% confidence
      timestamp: new Date()
    };

    // Simulate API delay
    return of(mockAnalysis).pipe(delay(2000));
  }

  private getRandomDiagnosis(): string {
    const diagnoses = [
      'Normal chest X-ray, no abnormalities detected',
      'Possible pneumonia in lower right lobe',
      'Mild cardiomegaly observed',
      'Fracture detected in distal radius',
      'No significant findings',
      'Possible nodule in upper left lobe - requires further evaluation'
    ];
    return diagnoses[Math.floor(Math.random() * diagnoses.length)];
  }
}
