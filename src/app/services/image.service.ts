import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { MedicalImage, AIAnalysis, DoctorReview } from '../models/image.model';
import { delay } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class ImageService {
  private images: MedicalImage[] = [];
  private imagesSubject = new BehaviorSubject<MedicalImage[]>([]);
  public images$ = this.imagesSubject.asObservable();

  constructor() {
    this.loadMockImages();
  }

  private loadMockImages(): void {
    // Create mock images for testing
    this.images = [
      {
        id: '1',
        patientId: '1',
        patientName: 'John Doe',
        imageUrl: 'https://via.placeholder.com/800x600/4CAF50/white?text=Chest+X-Ray',
        thumbnailUrl: 'https://via.placeholder.com/200x150/4CAF50/white?text=Chest+X-Ray',
        uploadDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        aiStatus: 'analyzed',
        reviewStatus: 'reviewed',
        aiAnalysis: {
          diagnosis: 'Normal chest X-ray',
          confidence: 0.92,
          timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
        },
        doctorReview: {
          doctorId: '2',
          doctorName: 'Dr. Smith',
          diagnosis: 'Confirmed - Normal',
          notes: 'No abnormalities detected',
          timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
        }
      },
      {
        id: '2',
        patientId: '1',
        patientName: 'John Doe',
        imageUrl: 'https://via.placeholder.com/800x600/2196F3/white?text=MRI+Scan',
        thumbnailUrl: 'https://via.placeholder.com/200x150/2196F3/white?text=MRI+Scan',
        uploadDate: new Date(Date.now() - 5 * 60 * 60 * 1000),
        aiStatus: 'analyzed',
        reviewStatus: 'pending',
        aiAnalysis: {
          diagnosis: 'Possible abnormality detected',
          confidence: 0.78,
          timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000)
        }
      },
      {
        id: '3',
        patientId: '3',
        patientName: 'Jane Smith',
        imageUrl: 'https://via.placeholder.com/800x600/FF9800/white?text=CT+Scan',
        thumbnailUrl: 'https://via.placeholder.com/200x150/FF9800/white?text=CT+Scan',
        uploadDate: new Date(Date.now() - 1 * 60 * 60 * 1000),
        aiStatus: 'pending',
        reviewStatus: 'pending'
      }
    ];
    this.imagesSubject.next(this.images);
  }

  getImages(): Observable<MedicalImage[]> {
    return this.images$;
  }

  getImageById(id: string): Observable<MedicalImage | undefined> {
    return of(this.images.find(img => img.id === id));
  }

  uploadImage(file: File, patientId: string, patientName: string): Observable<MedicalImage> {
    const reader = new FileReader();
    
    return new Observable(observer => {
      reader.onload = () => {
        const imageUrl = reader.result as string;
        const newImage: MedicalImage = {
          id: Date.now().toString(),
          patientId,
          patientName,
          imageUrl,
          thumbnailUrl: imageUrl,
          uploadDate: new Date(),
          aiStatus: 'pending',
          reviewStatus: 'pending'
        };
        
        this.images.unshift(newImage);
        this.imagesSubject.next(this.images);
        observer.next(newImage);
        observer.complete();
      };
      
      reader.readAsDataURL(file);
    });
  }

  updateImageWithAIAnalysis(imageId: string, analysis: AIAnalysis): void {
    const image = this.images.find(img => img.id === imageId);
    if (image) {
      image.aiAnalysis = analysis;
      image.aiStatus = 'analyzed';
      this.imagesSubject.next(this.images);
    }
  }

  addDoctorReview(imageId: string, review: DoctorReview): void {
    const image = this.images.find(img => img.id === imageId);
    if (image) {
      image.doctorReview = review;
      image.reviewStatus = 'reviewed';
      this.imagesSubject.next(this.images);
    }
  }

  getRecentImages(limit: number = 5): Observable<MedicalImage[]> {
    const recent = [...this.images]
      .sort((a, b) => b.uploadDate.getTime() - a.uploadDate.getTime())
      .slice(0, limit);
    return of(recent).pipe(delay(300));
  }

  getPendingReviews(): Observable<MedicalImage[]> {
    const pending = this.images.filter(img => 
      img.aiStatus === 'analyzed' && img.reviewStatus === 'pending'
    );
    return of(pending).pipe(delay(300));
  }
}
