export interface Diagnosis {
  id: string;
  imageId: string;
  patientId: string;
  patientName: string;
  diagnosis: string;
  timestamp: Date;
  source: 'ai' | 'doctor';
  confidence?: number;
}
