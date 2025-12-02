export interface AIAnalysis {
  diagnosis: string;
  confidence: number;
  timestamp: Date;
}

export interface DoctorReview {
  doctorId: string;
  doctorName: string;
  diagnosis: string;
  notes: string;
  timestamp: Date;
}

export interface MedicalImage {
  id: string;
  patientId: string;
  patientName: string;
  imageUrl: string;
  thumbnailUrl: string;
  uploadDate: Date;
  aiAnalysis?: AIAnalysis;
  doctorReview?: DoctorReview;
  aiStatus: 'pending' | 'analyzed' | 'failed';
  reviewStatus: 'pending' | 'reviewed' | 'not-required';
}
